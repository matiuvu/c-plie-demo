/* Les images qui s'affichent quand on partage un lien C-Plié (WhatsApp, Messenger, SMS…), dessinées avec les vrais éléments de l'appli : 1200 × 630.
     python3 -m http.server 8765      (à la racine du projet, après prototype/build.py)
     NODE_PATH=$(npm root -g) node brand/scripts/partage.js [adresse]
   Elles écrivent assets/partage.jpg, partage-verif.jpg et partage-garder.jpg, puis les icônes des raccourcis (appui long sur l'icône de l'appli) : assets/raccourci-*.png. Courriers et messages inventés ; aucune date, l'image ne doit pas vieillir. */
const { chromium } = require('playwright'), path = require('path'), ADR = process.argv[2] || 'http://localhost:8765/', OU = path.join(__dirname, '../../assets/');
const CSS = `html,body{margin:0;width:1200px;height:630px;overflow:hidden;background:#0B0820}
.og{position:relative;width:1200px;height:630px;overflow:hidden;color:#fff;font-family:var(--f);background:radial-gradient(720px 520px at 88% 4%,rgba(110,70,235,.62),transparent 70%),radial-gradient(620px 460px at 4% 104%,rgba(38,190,150,.30),transparent 70%),linear-gradient(160deg,#160D3B 0%,#0B0820 62%)}
.og .lg{position:absolute;left:64px;top:56px}.og .lg>*{zoom:2.05}
.og .tx{position:absolute;left:64px;top:206px;width:600px}
.og .tx h1{font-family:var(--ft);font-weight:700;font-size:49px;line-height:56px;letter-spacing:-.035em}
.og .tx h1 em{display:block;width:max-content;padding:0 8px 10px 0;margin-top:2px;font-style:normal;font-size:101px;line-height:104px;letter-spacing:-.05em;background:linear-gradient(100deg,#D9CCFF 0%,#A68CFF 45%,#5EF2BE 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.og .tx p{margin-top:20px;font-size:30px;line-height:42px;color:rgba(236,232,255,.82)}
.og .sc{position:absolute}.og .sc>div{transform-origin:0 0}`;
const PAGES = {
  'partage.jpg': () => { const d = { ...HERO[1], p: 'Votre loyer hors charges passe de 640,00 € à <mark>658,00 €</mark> à compter du mois prochain.', p2: 'Indice de référence : <mark>IRL</mark>.' };
    return `<div class="og wel on-dark"><div class="lg">${logo(22)}</div><div class="tx"><h1><span style="white-space:nowrap">Tes courriers administratifs,</span><em>enfin compris.</em></h1><p>Une photo suffit. Je vérifie, je t'explique<br>et je prépare ta réponse.</p></div>
    <div class="sc" style="left:732px;top:46px"><div class="aw-stage s-open s-scan" style="margin:0;zoom:2.28"><div class="aw-scene" style="transform:none;margin:0;width:180px"><div class="aw-move" style="left:2px;top:4px"><div class="aw-l">${heroFeuille(d)}</div></div></div></div></div>
    <div class="sc" style="left:706px;top:356px"><div class="aw-stage s-clear" style="margin:0;zoom:1.86"><div class="aw-clear" style="position:static;transform:none">${heroClair(d)}</div></div></div></div>`; },
  'partage-verif.jpg': () => { S.vf = { t: VF_X[1][2], ex: 1, R: vfLit(VF_X[1][2]) }; const x = document.createElement('div'); x.innerHTML = V.verdict(); const c = x.querySelector('.vf-c'); c.querySelectorAll('.aq-h>:not(:first-child):not(b)').forEach(e => e.remove());
    return `<div class="og on-dark"><div class="lg">${logo(22)}</div><div class="tx" style="width:560px"><h1>Un message<em>louche ?</em></h1><p>Colle-le ici : je te montre les pièges.<br><b style="color:#fff">Gratuit, sans compte.</b></p></div>
    <div class="sc" style="left:682px;top:52px;transform:rotate(2deg)"><div class="vf" style="width:346px;zoom:1.38">${c.outerHTML}</div></div></div>`; },
  'partage-garder.jpg': () => { const x = document.createElement('div'); x.innerHTML = V.garder(); const m = x.querySelector('.gj-m'); m.querySelectorAll('.gj-p small').forEach(e => { e.textContent = 'Facture'; }); m.querySelectorAll('.gj-p b').forEach(e => { e.textContent = 'trop vieille'; e.style.cssText = 'font-size:17px;line-height:22px;letter-spacing:-.03em;white-space:nowrap'; }); // aucune année : l'image ne doit pas vieillir
    return `<div class="og on-dark"><div class="lg">${logo(22)}</div><div class="tx" style="width:600px"><h1>Tes papiers<em>on jette ?</em></h1><p>Combien de temps garder chaque papier.<br><b style="color:#fff">Les durées officielles. Gratuit.</b></p></div>
    <div class="sc" style="left:664px;top:104px"><div class="gj" style="width:226px;zoom:2.2">${m.outerHTML}</div></div></div>`; }
};
(async () => { const b = await chromium.launch();
  for (const [n, f] of Object.entries(PAGES)) { const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2, colorScheme: 'dark', reducedMotion: 'reduce', locale: 'fr-FR' }); await p.goto(ADR); await p.waitForTimeout(900);
    await p.evaluate(([css, src]) => { timers.forEach(clearTimeout); const h = (0, eval)('(' + src + ')')(); document.querySelectorAll('link[rel=stylesheet]').forEach(l => document.head.append(l)); document.body.className = ''; document.body.innerHTML = h; const s = document.createElement('style'); s.textContent = css; document.head.append(s); }, [CSS, f.toString()]);
    await p.evaluate(() => Promise.all([...document.images].map(i => i.decode().catch(() => 0)).concat(document.fonts.ready))); await p.waitForTimeout(500); const png = await p.screenshot({ clip: { x: 0, y: 0, width: 1200, height: 630 } });
    const q = await b.newPage(), jpg = await q.evaluate(async u => { const i = new Image(); i.src = u; await i.decode(); const c = document.createElement('canvas'); c.width = 1200; c.height = 630; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, 1200, 630); return c.toDataURL('image/jpeg', .9); }, 'data:image/png;base64,' + png.toString('base64'));
    const B = Buffer.from(jpg.split(',')[1], 'base64'); require('fs').writeFileSync(OU + n, B); console.log(n, Math.round(B.length / 1024) + ' Ko'); }
  for (const [n, o] of [['scan', 'camera'], ['verif', 'sms']]) { const p = await b.newPage({ viewport: { width: 192, height: 192 }, colorScheme: 'light', reducedMotion: 'reduce' }); await p.goto(ADR + '?app'); await p.waitForTimeout(700);
    await p.evaluate(o => { document.documentElement.className = ''; document.body.className = ''; document.body.innerHTML = `<div style="position:fixed;inset:0;display:grid;place-items:center;background:linear-gradient(150deg,#F4F0FF,#D3C6FF)">${ob(o, 122)}</div>`; }, o); await p.evaluate(() => Promise.all([...document.images].map(i => i.decode().catch(() => 0)))); await p.waitForTimeout(300);
    const B = await p.screenshot({ path: OU + `raccourci-${n}.png` }); console.log('raccourci-' + n, Math.round(B.length / 1024) + ' Ko'); }
  await b.close(); })();
