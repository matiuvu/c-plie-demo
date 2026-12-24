/* Partagé entre l'appli et le moteur (moteur/worker.js) : copié dans les deux par build.py */
/* Dates du courrier déjà passées : calculées par le code (pas laissées à l'IA) */
const pastDates = d => { const t = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' }); return (Array.isArray(d && d.dates_cles) ? d.dates_cles : []).filter(x => x && /^\d{4}-\d{2}-\d{2}$/.test(String(x.date)) && x.date < t); };
/* Réunit les deux lectures faites en même temps : comprendre (fastPrompt) et recopier (readPrompt) */
const mergeRead = (d, r) => {
  const A = v => Array.isArray(v) ? v.filter(Boolean) : [], out = { ...d, references: A(r.references), extraits: A(r.extraits), date_courrier: r.date_courrier || null };
  const box = z => { const [a, b, c, e] = [z.x1, z.y1, z.x2, z.y2].map(Number); return c > a && e > b ? { quoi: z.quoi, page: z.page, texte: z.texte, x: (a + c) / 2, y: (b + e) / 2, l: a, t: b, w: c - a, h: e - b } : z; };
  out.zones = A(r.zones).filter(z => z.quoi !== 'danger').concat(A(d.danger_zones).slice(0, A(d.a_verifier).length).map(z => ({ ...z, quoi: 'danger' }))).map(box);
  delete out.danger_zones; return out;
};
