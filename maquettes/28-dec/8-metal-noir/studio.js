/* L'eclairage du studio : des bandes de lumiere, comme pour photographier une montre. */
function studio(THREE, renderer, force) {
  const s = new THREE.Scene(), k = force || 1;
  s.background = new THREE.Color(0x030206);
  const pan = (w, h, x, y, z, c, i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({color: new THREE.Color(c).multiplyScalar(i * k), side: THREE.DoubleSide}));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  pan(7, 1.5, 0, 6, 2.5, 0xffffff, 9);
  pan(1.1, 8, -6, 1.5, 2.5, 0x8f7bff, 9);
  pan(.7, 7, 6, 0, 3, 0xbfd4ff, 7);
  pan(9, .5, 0, 1.6, 7, 0xffffff, 3.2);
  pan(6, 1.2, 1, -6, 2, 0x5b3dff, 5);
  pan(.5, 5, 3.4, 3.4, -5, 0x7df5c4, 6);
  const p = new THREE.PMREMGenerator(renderer), t = p.fromScene(s, .025).texture;
  p.dispose();
  return t;
}
/* Une plaque aux bords arrondis et biseautes ; le dessus recoit une image de 0 a 1. */
function plaque(THREE, w, h, r, e, b) {
  const pts = [], n = r > .3 ? 22 : 10;
  [[1, -1, -.5], [1, 1, 0], [-1, 1, .5], [-1, -1, 1]].forEach(([a, c, d]) => {
    for (let i = 0; i <= n; i++) {
      const t = Math.PI * (d + i / n / 2);
      pts.push(new THREE.Vector2(a * (w / 2 - r) + Math.cos(t) * r, c * (h / 2 - r) + Math.sin(t) * r));
    }
  });
  const f = new THREE.Shape(pts);
  const corps = new THREE.ExtrudeGeometry(f, {depth: e, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 4, curveSegments: 10});
  const face = new THREE.ShapeGeometry(f, 10), p = face.attributes.position, u = face.attributes.uv;
  for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5);
  return {corps, face, z: e + b + .0012};
}
if (typeof window !== 'undefined') Object.assign(window, {studio, plaque});
