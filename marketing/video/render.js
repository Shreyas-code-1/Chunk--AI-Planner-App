/* global __dirname, Buffer */
// node marketing/video/render.js [script] [out.mp4]      full video
// node marketing/video/render.js [script] --stills DIR 1 4.5 9   single frames
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const { once } = require('events');
const fs = require('fs');
const os = require('os');
const path = require('path');

const FPS = 30, RATE = 44100;
const [script = 'essay', ...rest] = process.argv.slice(2);

// Sound effects are synthesised, so there is nothing to license.
function soundtrack(cues, seconds) {
  const mix = new Float32Array(Math.ceil(seconds * RATE));
  const add = (at, len, fn) => {
    const start = Math.round(at * RATE);
    for (let i = 0; i < len * RATE && start + i < mix.length; i++) mix[start + i] += fn(i / RATE);
  };
  let low = 0;
  const noise = (k) => (low += k * (Math.random() * 2 - 1 - low));
  const tone = (from, to, len) => (s) => Math.sin(2 * Math.PI * (from * s + ((to - from) * s * s) / (2 * len)));
  for (const at of cues.thud) {
    const boom = tone(130, 45, 0.45);
    add(at, 0.45, (s) => 0.8 * boom(s) * Math.exp(-s * 9) + 0.5 * noise(0.2) * Math.exp(-s * 30));
  }
  for (const at of cues.crunch) for (let j = 0; j < 4; j++)
    add(at + j * 0.035, 0.05, (s) => 0.55 * noise(0.45) * Math.exp(-s * 70));
  for (const at of cues.crack) for (let j = 0; j < 3; j++)
    add(at + j * 0.05, 0.14, (s) => 0.8 * noise(0.7) * Math.exp(-s * 38));
  for (const at of cues.pop) { const f = tone(420, 900, 0.09); add(at, 0.09, (s) => 0.35 * f(s) * Math.exp(-s * 28)); }
  for (const at of cues.key) add(at, 0.03, (s) => 0.4 * noise(0.8) * Math.exp(-s * 160));

  const wav = Buffer.alloc(44 + mix.length * 2);
  wav.write('RIFF', 0); wav.writeUInt32LE(36 + mix.length * 2, 4); wav.write('WAVEfmt ', 8);
  wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(RATE, 24); wav.writeUInt32LE(RATE * 2, 28); wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34);
  wav.write('data', 36); wav.writeUInt32LE(mix.length * 2, 40);
  mix.forEach((v, i) => wav.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v)) * 32000), 44 + i * 2));
  return wav;
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('pageerror', (e) => { throw e; });
  await page.goto(`file://${path.join(__dirname, 'index.html')}?script=${script}`);
  await page.evaluate(() => Promise.all([document.fonts.load('40px P'), document.fonts.load('700 40px O'), ...[...document.images].map((i) => i.decode())]));
  const frame = async (t) => { await page.evaluate((s) => window.render(s), t); return page.screenshot({ type: 'jpeg', quality: 95 }); };

  if (rest[0] === '--stills') {
    for (const t of rest.slice(2)) fs.writeFileSync(path.join(rest[1], `${t}.jpg`), await frame(Number(t)));
    return browser.close();
  }

  const out = rest[0] || path.join(__dirname, 'out', `${script}.mp4`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const { seconds, cues } = await page.evaluate(() => ({ seconds: window.DURATION, cues: window.CUES }));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'chunk-video-'));
  const wav = path.join(dir, 'fx.wav');
  fs.writeFileSync(wav, soundtrack(cues, seconds));
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-i', wav, '-c:v', 'libx264', '-crf', '18', '-vf', 'scale=out_range=tv,format=yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', out],
    { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = once(ff, 'close');
  for (let i = 0; i < seconds * FPS; i++) if (!ff.stdin.write(await frame(i / FPS))) await once(ff.stdin, 'drain');
  ff.stdin.end();
  const [code] = await done;
  fs.rmSync(dir, { recursive: true });
  await browser.close();
  if (code) throw new Error(`ffmpeg exited with ${code}`);
  console.log(out);
})().catch((e) => { console.error(e); process.exit(1); });
