// 冒煙測試：在不同螢幕大小打開遊戲、逐一打開 26 個實驗，收集錯誤並截圖
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
import path from 'path';

const require = createRequire('/tmp/pw/package.json');
const { chromium } = require('playwright');
const root = path.resolve(process.cwd());
const out = path.join(root, 'out');
fs.mkdirSync(path.join(out, 'views'), { recursive: true });
fs.mkdirSync(path.join(out, 'exp'), { recursive: true });
fs.mkdirSync(path.join(out, 'icons'), { recursive: true });

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404); return res.end('nf'); }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(8123);
const URL = 'http://127.0.0.1:8123/';

const errors = [];
const browser = await chromium.launch();

// 1) 產生 PNG 圖示
{
  const page = await browser.newPage({ viewport: { width: 512, height: 512 } });
  const svg = fs.readFileSync(path.join(root, 'icons/icon.svg'), 'utf8');
  for (const s of [180, 192, 512]) {
    await page.setViewportSize({ width: s, height: s });
    await page.setContent(`<html><body style="margin:0;background:transparent">${svg.replace('<svg ', `<svg width="${s}" height="${s}" `)}</body></html>`);
    await page.screenshot({ path: path.join(out, 'icons', `icon-${s}.png`), omitBackground: true });
  }
  await page.close();
}

const QUICK = !!process.env.QUICK;
// 插畫總表
{
  const page = await browser.newPage({ viewport: { width: 1220, height: 1000 } });
  page.on('pageerror', e => errors.push(`[sprites] pageerror: ${e.message}`));
  page.on('console', m => { if (m.type() === 'error') errors.push(`[sprites] console: ${m.text()}`); });
  await page.goto(URL + 'tests/sprites.html');
  await page.waitForFunction(() => window.__ready === true);
  await page.screenshot({ path: path.join(out, 'sprites.png'), fullPage: true });
  await page.close();
}

const views = [
  { name: 'phone-portrait', viewport: { width: 390, height: 844 }, mobile: true },
  { name: 'phone-landscape', viewport: { width: 844, height: 390 }, mobile: true },
  { name: 'tablet-portrait', viewport: { width: 820, height: 1180 }, mobile: true },
  { name: 'tablet-landscape', viewport: { width: 1180, height: 820 }, mobile: true },
  { name: 'desktop', viewport: { width: 1440, height: 900 }, mobile: false },
];

async function newPage(v) {
  const ctx = await browser.newContext({ viewport: v.viewport, isMobile: v.mobile, hasTouch: v.mobile, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on('pageerror', e => errors.push(`[${v.name}] pageerror: ${e.message}`));
  page.on('console', m => { if (m.type() === 'error') errors.push(`[${v.name}] console: ${m.text()}`); });
  await page.goto(URL);
  await page.waitForFunction(() => window.__labReady === true);
  return page;
}
const shot = (page, file) => page.screenshot({ path: path.join(out, file) });

for (const [vi, v] of (QUICK ? [[4, views[4]]] : views.entries())) {
  const page = await newPage(v);
  await shot(page, `views/${v.name}-1-title.png`);
  await page.click('#btn-start');
  await page.waitForTimeout(700);
  await shot(page, `views/${v.name}-2-map.png`);
  const n = await page.evaluate(() => EXPERIMENTS.length);
  const k = (vi * 5) % n;
  await page.locator('.exp-card').nth(k).click();
  await page.waitForTimeout(700);
  await shot(page, `views/${v.name}-3-intro.png`);
  await page.click('#card [data-a=go]');
  await page.waitForTimeout(1500);
  await shot(page, `views/${v.name}-4-lab.png`);
  // 失敗卡片 / 提問卡片 / 講解卡片 的版面
  await page.evaluate(() => { App.ctx.fail('測試用的失敗訊息。', '這是說明為什麼失敗的原因。'); });
  await page.waitForTimeout(900);
  await shot(page, `views/${v.name}-5-fail.png`);
  await page.evaluate(() => { closeCard(); App.ctx.ended = false; App.ctx.success('測試用的成功訊息！'); });
  await page.waitForTimeout(1500);
  await shot(page, `views/${v.name}-6-success.png`);
  await page.click('#card [data-a=quiz]');
  await page.waitForTimeout(600);
  await shot(page, `views/${v.name}-7-quiz.png`);
  await page.locator('.quiz-opt').first().click();
  await page.waitForTimeout(1600);
  await shot(page, `views/${v.name}-8-explain.png`);
  await page.click('#card [data-a=ok]');
  await page.waitForTimeout(1200);
  await shot(page, `views/${v.name}-9-finish.png`);
  await page.evaluate(() => openBook());
  await page.waitForTimeout(500);
  await shot(page, `views/${v.name}-10-book.png`);
  await page.evaluate(() => openSettings());
  await page.waitForTimeout(500);
  await shot(page, `views/${v.name}-11-settings.png`);
  await page.context().close();
}

// 2) 每一個實驗都打開、按開始、按提示，確認沒有錯誤
for (const v of (QUICK ? [views[4]] : [views[0], views[1], views[4]])) {
  const page = await newPage(v);
  await page.click('#btn-start');
  const n = await page.evaluate(() => EXPERIMENTS.length);
  for (let i = 0; i < n; i++) {
    const id = await page.evaluate(i => { openLab(EXPERIMENTS[i]); return EXPERIMENTS[i].id; }, i);
    await page.waitForTimeout(300);
    await page.click('#card [data-a=go]');
    await page.waitForTimeout(900);
    await page.click('#btn-hint');
    await page.waitForTimeout(500);
    await shot(page, `exp/${v.name}-${String(i + 1).padStart(2, '0')}-${id}.png`);
    // 檢查舞台上的東西有沒有超出畫面
    const outside = await page.evaluate(() => {
      const st = document.getElementById('stage').getBoundingClientRect();
      const bad = [];
      document.querySelectorAll('#stage .scene > *').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.width && (r.right < st.left - 2 || r.left > st.right + 2 || r.bottom < st.top - 2 || r.top > st.bottom + 2)) bad.push(el.tagName);
      });
      return bad.length;
    });
    if (outside) console.log(`note: ${v.name} ${id} has ${outside} element(s) fully outside the stage`);
  }
  await page.context().close();
}

await browser.close();
server.close();
fs.writeFileSync(path.join(out, 'errors.txt'), errors.join('\n') || 'no errors');
console.log(errors.length ? errors.join('\n') : 'No page errors.');
if (errors.length) process.exit(1);
