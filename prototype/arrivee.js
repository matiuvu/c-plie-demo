/* La page de bienvenue, écrite d'avance dans index.html (appelé par build.py, icônes sur l'entrée standard).
   Qui arrive de TikTok la voit tout de suite, avant que le code de l'appli soit arrivé ; l'appli la reprend ensuite telle quelle (reprend, dans js/80-noyau.js). */
const fs = require('fs'), path = require('path'), J = f => fs.readFileSync(path.join(__dirname, 'src/js', f), 'utf8');
const N = J('80-noyau.js'), fin = N.slice(N.indexOf('const FIN_T'), N.indexOf('function finTxt'));
Math.random = () => .4242; // la même page à chaque fabrication
globalThis.localStorage = globalThis.sessionStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const page = new Function(J('00-base.js').replace('__ICONS__', () => fs.readFileSync(0, 'utf8')) + J('40-marque.js') + J('10-bienvenue.js') + fin + `
  const dosAll = () => [], modeEmploi = () => '';
  return V.bienvenue().trim().replace(/>\\s*\\n\\s*</g, '><').replace('aw-stage s-fold', 'aw-stage s-fold s-first').replace('aria-hidden="true"><span><i>', 'aria-hidden="true"><span class="on"><i>').replace(/>([^<]+)</g, (m, t) => '>' + finT(t) + '<');`)();
if (!/^<section[^]*<\/section>$/.test(page) || /undefined|NaN/.test(page)) throw new Error('page de bienvenue mal écrite');
process.stdout.write(page);
