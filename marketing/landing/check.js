/* global __dirname */
// node marketing/landing/check.js   runs the built page against a fake server.
// Builds a live page with made-up settings, tests it, then restores the preview.
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const assert = require('assert');
const path = require('path');

const url = `file://${path.join(__dirname, 'out/index.html')}`;
const build = (args, env = {}) => execFileSync('node', [path.join(__dirname, 'build.js'), ...args], { env: { ...process.env, ...env }, stdio: 'inherit' });

(async () => {
  build(['--live'], { EXPO_PUBLIC_SUPABASE_URL: 'https://waitlist.test', EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test', WAITLIST_CONTACT: 'hello@waitlist.test' });
  const browser = await chromium.launch();
  const open = async (query = '', status = 200) => {
    const context = await browser.newContext({ viewport: { width: 360, height: 740 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    const calls = [];
    page.on('pageerror', (e) => { throw e; });
    const state = { status };
    await context.route('https://waitlist.test/**', (route) => {
      const name = route.request().url().split('/').pop();
      calls.push([name, route.request().postDataJSON()]);
      const headers = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' };
      if (state.status !== 200) return route.fulfill({ status: state.status, headers, body: '{}' });
      return name === 'join_waitlist' ? route.fulfill({ json: '7b0c2c52-0000-4000-8000-000000000001', headers }) : route.fulfill({ status: 204, headers });
    });
    await page.goto(url + query);
    return { page, calls, state, named: (n) => calls.filter((c) => c[0] === n) };
  };
  const born = async (page, month, year) => { await page.selectOption('#bmonth', String(month)); await page.selectOption('#byear', String(year)); await page.click('#age button'); };
  const year = new Date().getFullYear();
  try {
    // A visitor cuts, picks, joins, then leaves.
    const a = await open('?h=b&from=tiktok');
    assert.equal(await a.page.textContent('#headline'), 'Stop starting at 11 pm.');
    await a.page.fill('#title', '<img src=x onerror=alert(1)> bio lab');
    await a.page.click('#cutter button'); await a.page.click('#cutter button');
    assert.equal(await a.page.locator('#result img').count(), 0, 'typed text became markup');
    assert.match(await a.page.textContent('#rows'), /Write the method/);
    assert(!JSON.stringify(a.calls).includes('bio lab'), 'the assignment left the device');
    await a.page.check('#p2', { force: true });
    await born(a.page, 1, year - 16);
    await a.page.fill('#email', 'nope'); await a.page.click('#joinBtn');
    assert.match(await a.page.textContent('#err'), /Check your email/);
    await a.page.fill('#email', 'kid@example.com'); await a.page.selectOption('#grade', '10');
    a.state.status = 500; await a.page.click('#joinBtn');
    await a.page.waitForFunction(() => document.getElementById('err').textContent.includes('didn’t save'));
    a.state.status = 200; await a.page.click('#joinBtn');
    await a.page.waitForSelector('#leave:visible');
    assert.deepEqual(a.named('join_waitlist')[1][1], { p_email: 'kid@example.com', p_grade: '10', p_plan: 'pro', p_headline: 'b', p_source: 'tiktok', p_is_13: true });
    assert.deepEqual(a.named('count_page_event').map((c) => c[1].p_event), ['visit', 'cut', 'plan_pro']);
    await a.page.reload(); await a.page.click('#leave');
    await a.page.waitForFunction(() => document.getElementById('doneTitle').textContent.includes('off the list'));
    assert.equal(a.named('leave_waitlist').length, 1);

    // Under 13: nothing is asked or sent, and a reload doesn't get past it.
    const b = await open('?h=constructor');
    assert.equal(await b.page.textContent('#headline'), 'Big work feels small.');
    await born(b.page, 1, year - 9);
    assert(await b.page.isHidden('#signup'));
    await b.page.reload();
    assert(await b.page.isHidden('#age') && await b.page.isHidden('#signup'));
    assert.equal(b.named('join_waitlist').length, 0);

    for (const { page } of [a, b]) assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'page scrolls sideways');
    console.log('landing page checks passed');
  } finally {
    await browser.close();
    build([]);
  }
})().catch((e) => { console.error(e); process.exit(1); });
