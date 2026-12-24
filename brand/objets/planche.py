"""Assemble les rendus en une seule image (assets/objets.webp) + l'ordre pour l'appli (prototype/src/objets.json).
   python planche.py (lit le dossier rendus/)"""
import sys, os, math, json, hashlib; from pathlib import Path; from PIL import Image
D = Path(sys.argv[1] if len(sys.argv) > 1 else Path(__file__).parent / 'rendus'); R = Path(__file__).resolve().parents[2]; T = 264; C = 6
N = sorted(f.stem for f in D.glob('*.png')); L = math.ceil(len(N) / C); o = Image.new('RGBA', (C * T, L * T), (0, 0, 0, 0))
for i, n in enumerate(N): o.paste(Image.open(D / (n + '.png')).convert('RGBA').resize((T - 8, T - 8), Image.LANCZOS), (i % C * T + 4, i // C * T + 4))
f = R / 'assets/objets.webp'; o.save(f, quality=84, alpha_quality=90, method=6)
(R / 'prototype/src/objets.json').write_text(json.dumps({'c': C, 'l': L, 'v': hashlib.md5(f.read_bytes()).hexdigest()[:8], 'n': N}))
print(f, f.stat().st_size // 1024, 'Ko', len(N))
