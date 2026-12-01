// Usage : node outils/captures.js <dossier-sortie> [url-de-base]
const { chromium } = require('playwright');
const fs = require('fs');
const out = process.argv[2] || 'captures/avant';
const base = process.argv[3] || 'https://educ.esetec.ci';
const pages = ['/', '/apropos', '/services', '/produits', '/organisations', '/mediatheques',
  '/contacts', '/formulairereg', '/reclamations', '/about.html', '/blog.html', '/single-blog.html'];
const vues = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const rapport = [];
  for (const [vue, viewport] of Object.entries(vues)) {
    const ctx = await b.newContext({ viewport, deviceScaleFactor: 1, isMobile: vue === 'mobile' });
    for (const p of pages) {
      const page = await ctx.newPage();
      const erreurs = [], ko = [];
      page.on('console', m => m.type() === 'error' && erreurs.push(m.text().slice(0, 150)));
      page.on('response', r => r.status() >= 400 && ko.push(r.status() + ' ' + r.url()));
      const nom = (p === '/' ? 'accueil' : p.replace(/^\//, '').replace('.html', '-html')) + '-' + vue;
      const t0 = Date.now();
      let statut = 'erreur';
      try {
        const r = await page.goto(base + p, { waitUntil: 'networkidle', timeout: 45000 });
        statut = r ? r.status() : '?';
        await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } window.scrollTo(0, 0); });
        await page.waitForTimeout(800);
        const largeur = await page.evaluate(() => document.documentElement.scrollWidth);
        await page.screenshot({ path: `${out}/${nom}.png`, fullPage: true });
        rapport.push({ page: p, vue, statut, secondes: (Date.now() - t0) / 1000, debordementHorizontal: largeur > viewport.width, erreursConsole: erreurs.length, ressourcesEnErreur: [...new Set(ko)].slice(0, 10) });
      } catch (e) { rapport.push({ page: p, vue, statut, erreur: e.message.slice(0, 120) }); }
      await page.close();
    }
    await ctx.close();
  }
  await b.close();
  fs.writeFileSync(`${out}/rapport.json`, JSON.stringify(rapport, null, 1));
  console.log(rapport.map(r => `${r.vue.padEnd(7)} ${r.page.padEnd(18)} ${r.statut} ${r.secondes ?? ''}s debord=${r.debordementHorizontal ?? '-'} consoleErr=${r.erreursConsole ?? '-'} ko=${r.ressourcesEnErreur?.length ?? r.erreur}`).join('\n'));
})();
