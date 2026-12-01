// Captures pleine page + vidéo des animations de docs/index.html. Usage : node outils/apercu.js
const { chromium } = require('playwright');
const out = require('path').resolve(__dirname, '../captures/apres');
const url = 'file://' + require('path').resolve(__dirname, '../docs/index.html');
(async () => {
  const b = await chromium.launch();
  for (const [n, w, h, m] of [['desktop', 1440, 900, false], ['mobile', 390, 844, true]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, isMobile: m });
    const err = []; p.on('pageerror', e => err.push(e.message)); p.on('console', c => c.type() === 'error' && err.push(c.text()));
    await p.goto(url, { waitUntil: 'networkidle' });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise(r => setTimeout(r, 150)); } scrollTo(0, 0); });
    await p.evaluate(() => document.querySelectorAll('.revele,#etapes').forEach(e => e.classList.add('vu')));
    await p.waitForTimeout(2500);
    console.log(n, 'largeur', await p.evaluate(() => document.documentElement.scrollWidth), 'erreurs', err);
    await p.screenshot({ path: `${out}/accueil-${n}.png`, fullPage: true });
    await p.close();
  }
  const ctx = await b.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: out + '/video', size: { width: 1280, height: 720 } } });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.waitForTimeout(7000);
  for (let y = 0; y < 4200; y += 30) { await p.mouse.wheel(0, 30); await p.waitForTimeout(25); }
  await p.waitForTimeout(2500);
  await ctx.close(); await b.close();
})();
