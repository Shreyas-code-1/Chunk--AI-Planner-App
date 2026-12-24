/* global __dirname */
// node marketing/landing/build.js            preview: saves nothing, says so
// node marketing/landing/build.js --live     needs the two variables below
//
// Writes one self-contained file, out/index.html, that any static host can serve.
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const here = (...p) => path.join(__dirname, ...p);
const live = process.argv.includes('--live');
const setting = (name) => {
  if (!live) return '';
  if (!process.env[name]) throw new Error(`--live needs ${name}`);
  return process.env[name];
};
// All of these are public: they end up in the page. Never put a secret key here.
const config = {
  url: setting('EXPO_PUBLIC_SUPABASE_URL').replace(/\/$/, ''),
  key: setting('EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY'),
  contact: 'rajkondeti@gmail.com',
};
if (live && !config.key.startsWith('sb_publishable_')) throw new Error('EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY must be the publishable key (sb_publishable_...)');

const data = (type, buffer) => `data:${type};base64,${buffer.toString('base64')}`;
const font = (family, weight, file) =>
  `@font-face{font-family:"${family}";font-weight:${weight};font-display:swap;src:url(${data('font/ttf', fs.readFileSync(here('../video/fonts', file)))})}`;
const fonts = [font('Paytone One', 400, 'PaytoneOne_400Regular.ttf'), font('Onest', 500, 'Onest_500Medium.ttf'), font('Onest', 700, 'Onest_700Bold.ttf')].join('\n');

const script = execFileSync('npx', ['--yes', 'esbuild@0.25.12', here('src/page.ts'), '--bundle', '--format=iife', '--target=es2022', '--charset=utf8',
  '--tsconfig-raw={}', `--define:CONFIG=${JSON.stringify(config)}`], { encoding: 'utf8' });

const html = fs.readFileSync(here('index.html'), 'utf8')
  .replace('/*FONTS*/', () => fonts)
  .replace('/*SCRIPT*/', () => script.replace(/<\/script/gi, '<\\/script'))
  .replace(/@@(\w+)@@/g, (_, pose) => data('image/svg+xml', fs.readFileSync(here('../../design/mascot-v2', `${pose}.svg`))))
  .replace(/@@([\w-]+):(\d+)@@/g, (_, name, width) =>
    data('image/webp', execFileSync('convert', [here('../../design/mascot', `${name}.png`), '-resize', `${width}x`, '-quality', '86', 'webp:-'])));

fs.mkdirSync(here('out'), { recursive: true });
fs.writeFileSync(here('out/index.html'), html);
console.log(`${live ? 'LIVE' : 'Preview'} page: ${here('out/index.html')} (${Math.round(html.length / 1024)} KB)`);
