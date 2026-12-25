// One 3D model per catalogue product, in centimetres, standing on y = 0. Shapes and sizes follow the product's photos and specs;
// watch faces are cut from those photos (img/3d). Used by the product page, and exported to Blender for the scene pictures.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { toCreasedNormals, mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { brandText, canvasTex } from './models.js';

const { PI, sin, cos, abs, hypot, atan2, acos, sqrt, max, min, round } = Math, V = (...a) => new THREE.Vector3(...a);

/* ---------- materials ---------- */
const M = (color, o = {}, name = '') => { const m = new THREE.MeshStandardMaterial({ color, roughness: .5, metalness: 0, ...o }); m.name = name; return m; };
const P = (color, o = {}, name = '') => { const m = new THREE.MeshPhysicalMaterial({ color, roughness: .3, metalness: 0, ...o }); m.name = name; return m; };
const steel = (c = 0xc9ccd2, r = .24) => M(c, { metalness: 1, roughness: r }, 'steel');
const gloss = (c = 0x08080a) => P(c, { roughness: .12, clearcoat: 1, clearcoatRoughness: .04 }, 'gloss');
const rubber = (c = 0x18181b) => M(c, { roughness: .62, normalMap: grain(), normalScale: new THREE.Vector2(.25, .25) }, 'rubber');
const loader = new THREE.TextureLoader(), cache = {};
export const picture = k => cache[k] ??= (() => { const t = loader.load(globalThis.__IMG?.['3d/' + k] || `img/3d/${k}.webp`); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; })();
const lit = (map, k = 1) => { const m = P(0x000000, { emissive: 0xffffff, emissiveMap: map, emissiveIntensity: k, roughness: .08, clearcoat: 1, clearcoatRoughness: .03 }, 'screen'); return m; };
const glow = (c, k = 1) => { const m = M(0x000000, { emissive: c, emissiveIntensity: k, roughness: .4 }, 'glow'); return m; };
const branded = new Set(); let brand = '';
/** Puts the visitor's own name on every product and screen; empty = the Jaynics logo. */
export function setBrand(v) { if (v === brand) return; brand = v; branded.forEach(t => t.redraw()); }
const mark = (dark, red) => cache['mark' + dark + red] ??= (() => { const t = canvasTex(1024, 320, (g, w, h) => brandText(g, brand, w / 2, h / 2, w * .96, 190, { dark, weight: 700, ...(red ? { red } : {}) })); branded.add(t); return t; })();
/* the picture on a TV or tablet; with a name typed in, the logo in it is painted over and the name takes its place */
const art = (k, [x, y, w, h], size) => cache['art' + k] ??= (() => {
  const im = new Image(); im.src = globalThis.__IMG?.['3d/' + k] || `img/3d/${k}.webp`; const tab = k[1] === 'a', W = tab ? 1100 : 1440, H = tab ? 688 : 810;
  const t = canvasTex(W, H, g => { if (!im.naturalWidth) { g.fillStyle = k.endsWith('w') ? '#fdf6f6' : k.endsWith('r') ? '#c4000f' : '#0d0608'; g.fillRect(0, 0, W, H); return; } g.drawImage(im, 0, 0, W, H); if (!brand) return;
    const X = x * W | 0, Y = y * H | 0, w0 = w * W | 0, h0 = h * H | 0, a = g.getImageData(X, Y, w0, 1).data, b = g.getImageData(X, Y + h0, w0, 1).data, o = g.createImageData(w0, h0); for (let j = 0; j < h0; j++) for (let i = 0; i < w0; i++) for (let c = 0; c < 4; c++) o.data[(j * w0 + i) * 4 + c] = a[i * 4 + c] + (b[i * 4 + c] - a[i * 4 + c]) * j / h0; g.putImageData(o, X, Y);
    brandText(g, brand, X + w0 / 2, Y + h0 / 2, w0 * .94, size * H, { dark: k.endsWith('w') ? '#0b0b0c' : '#fff', weight: 700 }); });
  branded.add(t); im.onload = () => t.redraw(); return t;
})();
const decal = (w, dark, red) => { const m = new THREE.MeshStandardMaterial({ map: mark(dark, red), transparent: true, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2 }); m.name = 'decal'; return mesh(new THREE.PlaneGeometry(w, w * .3125), m); };

/* heights drawn in grey → a normal map, so small holes and ribs catch the light */
function relief(key, w, h, draw, k = 3) {
  if (cache[key]) return cache[key];
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); draw(g, w, h);
  const s = g.getImageData(0, 0, w, h), o = g.createImageData(w, h), at = (x, y) => s.data[(((y + h) % h) * w + ((x + w) % w)) * 4] / 255;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const dx = (at(x - 1, y) - at(x + 1, y)) * k, dy = (at(x, y + 1) - at(x, y - 1)) * k, l = 1 / hypot(dx, dy, 1), i = (y * w + x) * 4; o.data[i] = (dx * l * .5 + .5) * 255; o.data[i + 1] = (dy * l * .5 + .5) * 255; o.data[i + 2] = (l * .5 + .5) * 255; o.data[i + 3] = 255; }
  g.putImageData(o, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return cache[key] = t;
}
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const grain = () => relief('grain', 128, 128, (g, w, h) => { for (let i = 0; i < 5000; i++) { const v = 96 + rnd() * 64 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(rnd() * w, rnd() * h, 1.4, 1.4); } }, 1.2);
const brushed = () => relief('brush', 256, 256, (g, w, h) => { for (let i = 0; i < 1800; i++) { const v = 100 + rnd() * 56 | 0; g.fillStyle = `rgba(${v},${v},${v},.5)`; g.fillRect(rnd() * w, 0, 1, h); } }, .8);
const tiled = (t, x, y) => { const c = t.clone(); c.repeat.set(x, y); c.needsUpdate = true; return c; };
const holes = () => relief('holes', 64, 64, (g) => { g.fillStyle = '#202020'; for (const [x, y] of [[16, 16], [48, 48]]) { g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill(); } }, 3);
const holeMap = (bg, hole, key) => cache[key] ??= (() => { const t = canvasTex(64, 64, g => { g.fillStyle = bg; g.fillRect(0, 0, 64, 64); g.fillStyle = hole; for (const [x, y] of [[16, 16], [48, 48]]) { g.beginPath(); g.arc(x, y, 10, 0, 7); g.fill(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
const ribs = (key, n, slant) => relief(key, 128, 128, (g, w, h) => { g.lineWidth = w / n * .5; g.strokeStyle = '#303030'; for (let i = -n; i < n * 2; i++) { g.beginPath(); g.moveTo(i * w / n, 0); g.lineTo(i * w / n + slant * w, h); g.stroke(); } }, 2);

/* ---------- geometry ---------- */
const mesh = (g, m, x = 0, y = 0, z = 0) => { const k = new THREE.Mesh(g, m); k.position.set(x, y, z); return k; };
const rbox = (w, h, d, r, m, x, y, z, s = 5) => mesh(new RoundedBoxGeometry(w, h, d, s, min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001)), m, x, y, z);
const cyl = (r1, r2, h, m, x, y, z, s = 64) => mesh(new THREE.CylinderGeometry(r1, r2, h, s), m, x, y, z);
const rr = (w, h, r, n = 14, C = THREE.Shape) => { const s = new C(), x = w / 2, y = h / 2; r = min(r, x, y); s.moveTo(x, -y + r); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, PI / 2); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, PI / 2, PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, PI, PI * 1.5); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, PI * 1.5, PI * 2); return s; };
const smooth = (g, a = .6) => toCreasedNormals(g, a);
/* a plate with rounded corners and rounded edges, centred on z */
const slab = (w, h, r, t, b = .1, seg = 5, cs = 16) => { b = min(b, t / 2 - .001); const g = new THREE.ExtrudeGeometry(rr(w - 2 * b, h - 2 * b, max(r - b, .01)), { depth: t - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: seg, curveSegments: cs }); g.translate(0, 0, -t / 2 + b); return smooth(g); };
const ring = (w, h, r, t, d, b = .04) => { const s = rr(w - 2 * b, h - 2 * b, max(r - b, .01)); s.holes.push(rr(w - 2 * t + 2 * b, h - 2 * t + 2 * b, max(r - t, .02), 14, THREE.Path)); const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 16 }); g.translate(0, 0, b); return smooth(g); };
const face = (w, h, r) => { const s = new THREE.ShapeGeometry(rr(w, h, r), 20), p = s.attributes.position, u = s.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5); return s; };
const lathe = (pts, seg = 128, a = .5) => smooth(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), seg), a);
const front = g => g.rotateX(PI / 2); // turn a lathe (around y) to face +z
/* a round, slightly domed disc whose picture is laid on flat */
function dome(r, rise, seg = 96, rings = 10) { const pts = []; for (let i = 0; i <= rings; i++) { const f = 1 - i / rings; pts.push(new THREE.Vector2(r * f, rise * (1 - f * f))); } const g = new THREE.LatheGeometry(pts, seg); front(g); const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / (2 * r) + .5, p.getY(i) / (2 * r) + .5); g.computeVertexNormals(); return g; }
const gear = (r, n, d, depth, b = .03) => { const pts = []; for (let i = 0; i < n * 6; i++) { const a = i / (n * 6) * PI * 2; pts.push(new THREE.Vector2(cos(a), sin(a)).multiplyScalar(r - d * (.5 - .5 * cos(a * n)))); } const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: depth - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 2 }); g.translate(0, 0, b - depth / 2); return smooth(g, .7); };

/* a soft band swept along a path in the yz plane. at(i) → { y, z, ny, nz, w, t } */
function band(st, crown = .02) {
  const pos = [], uv = [], idx = []; let len = 0;
  const prof = (w, t) => { const r = min(t * .42, .12), a = [], x = w / 2; for (let i = 0; i <= 10; i++) { const f = i / 10 * 2 - 1, X = f * (x - r); a.push([X, crown * w * (1 - f * f)]); }
    const c = (cx, cy, s) => { for (let i = 1; i < 6; i++) { const q = s - i / 6 * PI / 2; a.push([cx + r * cos(q), cy + r * sin(q)]); } }; // clockwise from the outside face
    c(x - r, -r, PI / 2); a.push([x, -r], [x, -t + r]); c(x - r, -t + r, 0); a.push([x - r, -t]); a.push([-x + r, -t]); c(-x + r, -t + r, -PI / 2); a.push([-x, -t + r], [-x, -r]); c(-x + r, -r, PI); return a; };
  let n = 0; st.forEach((s, i) => { if (i) len += hypot(s.y - st[i - 1].y, s.z - st[i - 1].z); const q = prof(s.w, s.t); n = q.length; q.forEach(([x, d], j) => { pos.push(x, s.y + s.ny * d, s.z + s.nz * d); uv.push(j <= 10 ? x : x + 9, len); }); });
  for (let i = 0; i < st.length - 1; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n, c = a + n, d = b + n; idx.push(a, b, c, b, d, c); }
  for (const [o, f] of [[0, 1], [(st.length - 1) * n, 0]]) for (let j = 1; j < n - 1; j++) f ? idx.push(o, o + j + 1, o + j) : idx.push(o, o + j, o + j + 1);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
/* the loop a closed strap makes: from the top of the case, around the wrist, to the bottom */
function loop(y0, z0, a, b, N = 150) {
  const t0 = Math.asin(min(.98, (y0 + .25) / a)), C = -(z0 - .12) + b * cos(t0), pts = [V(0, y0 - .3, z0 + .02), V(0, y0, z0)]; for (let i = 0; i <= 26; i++) { const q = t0 + (2 * PI - 2 * t0) * i / 26; pts.push(V(0, a * sin(q), -C + b * cos(q))); } pts.push(V(0, -y0, z0), V(0, -y0 + .3, z0 + .02));
  const c = new THREE.CatmullRomCurve3(pts, false, 'centripetal'), out = []; for (let i = 0; i <= N; i++) { const p = c.getPointAt(i / N), t = c.getTangentAt(i / N); let ny = -t.z, nz = t.y; if (ny * p.y + nz * (p.z + C) < 0) { ny = -ny; nz = -nz; } out.push({ y: p.y, z: p.z, ny, nz, ty: t.y, tz: t.z, f: i / N }); }
  out.len = c.getLength(); out.back = -C - b; return out;
}
const onPath = (k, s, lift = 0) => { k.position.set(k.position.x, s.y + s.ny * lift, s.z + s.nz * lift); k.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(1, 0, 0), V(0, s.ty, s.tz), V(0, s.ny, s.nz))); return k; };

function softStrap(g, L, { w0, w1, t0 = .32, t1 = .22, mat, metal, hole = 0x050506, keepers = 2, buckle = true, crown = .03, shape }) {
  const W = f => { const k = min(f, 1 - f) * 2, s = min(1, k / .55); return (w0 + (w1 - w0) * s * s * (3 - 2 * s)) * (shape ? shape(f) : 1); }, Tt = f => t0 + (t1 - t0) * min(1, min(f, 1 - f) * 2 / .4);
  g.add(mesh(band(L.map(s => ({ ...s, w: W(s.f), t: Tt(s.f) })), crown), mat));
  const N = L.length - 1, at = f => L[round(f * N)];
  if (!buckle) return;
  const lay = L.filter(s => s.f > .27 && s.f < .50).map(s => ({ ...s, y: s.y + s.ny * (t1 + .02), z: s.z + s.nz * (t1 + .02), w: W(s.f) * .97 * min(1, .55 + .45 * sqrt(min(1, (s.f - .27) / .025))), t: t1 })); g.add(mesh(band(lay, crown), mat)); // the free end, lying on top
  for (const f of [.335, .372].slice(0, keepers)) { const k = mesh(slab(w1 + .22, .5, .08, t1 * 2 + .3, .07), mat); g.add(onPath(k, at(f), 0)); }
  const s = at(.475), B = new THREE.Group(); B.add(mesh(ring(w1 + .44, .92, .2, .15, .2, .05), metal)); const pin = rbox(.15, .84, .12, .05, metal, 0, 0, .16); B.add(pin); onPath(B, s, .12); g.add(B);
  const dark = M(hole, { roughness: .9 }, 'hole'); for (let i = 0; i < 7; i++) { const h = mesh(slab(.42, .17, .08, .03, .01, 1, 6), dark); g.add(onPath(h, at(.53 + i * .032), .008 + crown * w1)); }
}
function bracelet(g, L, w, bright, satin) {
  const a = [], b = [], n = round(L.len / .62), N = L.length - 1, put = (geo, x, s, list, lift) => { const k = new THREE.Object3D(); k.position.x = x; onPath(k, s, lift); k.updateMatrix(); geo.applyMatrix4(k.matrix); list.push(geo); };
  for (let i = 0; i < n; i++) { const f = (i + .5) / n, s = L[round(f * N)], s2 = L[round(min(1, (i + 1) / n) * N)], k = min(f, 1 - f) * 2, W = w * (1 - .16 * min(1, k / .6)), mid = f > .43 && f < .57;
    if (mid) continue; put(new RoundedBoxGeometry(W * .40, .50, .30, 4, .09), 0, s, a, -.14); for (const q of [-1, 1]) put(new RoundedBoxGeometry(W * .285, .58, .30, 4, .07), q * W * .35, s2, b, -.15); }
  g.add(mesh(mergeGeometries(a), bright), mesh(mergeGeometries(b), satin)); const s = L[round(.5 * N)], c = mesh(slab(w * .86, 2.7, .12, .36, .1), satin); g.add(onPath(c, s, -.12)); const l = decal(1.1, '#5a5c62', '#8a1a22'); l.rotation.set(0, 0, 0); onPath(l, s, .075); l.rotateZ(PI); g.add(l);
}
/* case with lugs: the outline of a circle with four horns, bent down towards the wrist */
function lugs(R, lx, lw, Ly, t, bend, b = .07) {
  const Q = [lx + lw, Ly], d = hypot(...Q), al = atan2(Q[1], Q[0]) - acos(min(1, R / d)), pts = [], seg = (x0, y0, x1, y1, n) => { for (let i = 1; i <= n; i++) pts.push([x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n]); };
  for (let i = 0; i <= 20; i++) { const a = al * i / 20; pts.push([R * cos(a), R * sin(a)]); } const e = pts.at(-1), yc = sqrt(R * R - lx * lx) - .06;
  seg(...e, Q[0], Q[1] - .1, 14); pts.push([Q[0] - .05, Q[1] - .02], [Q[0] - .12, Q[1]], [lx + .1, Ly], [lx + .02, Ly - .05]); seg(lx, Ly - .1, lx, yc, 10); const t1 = atan2(yc, lx); for (let i = 1; i <= 12; i++) { const a = t1 + (PI / 2 - t1) * i / 12; pts.push([hypot(lx, yc) * cos(a), hypot(lx, yc) * sin(a)]); }
  const q = pts, all = [...q, ...q.slice(0, -1).reverse().map(([x, y]) => [-x, y]), ...q.slice(1).map(([x, y]) => [-x, -y]), ...q.slice(1, -1).reverse().map(([x, y]) => [x, -y])];
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(all.map(p => new THREE.Vector2(...p))), { depth: t - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 4 }); g.translate(0, 0, -t / 2 + b); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = max(0, abs(p.getY(i)) - R * .55); p.setZ(i, p.getZ(i) - bend * y * y); } return smooth(g, .55);
}
const sensor = (g, r, z) => { const k = new THREE.Group(); k.position.z = z; k.rotation.y = PI; k.add(mesh(front(lathe([[0, .16], [r * .72, .15], [r * .8, .10], [r, .06], [r, -.1]])), gloss(0x0c0c0e))); k.add(mesh(front(lathe([[r * .62, .165], [r * .66, .17], [r * .68, .155]])), steel(0x8a8d94))); for (const [x, y, c] of [[-.2, 0, 0x16d060], [.2, 0, 0x16d060], [0, 0, 0x2a2a30]]) { const d = mesh(new THREE.CircleGeometry(.09, 24), c === 0x2a2a30 ? gloss(c) : glow(c, .9), x, y, .166); k.add(d); } for (const x of [-.18, .18]) k.add(cyl(.07, .07, .05, steel(0xd8b464), x, -r * .5, .15).rotateX(PI / 2)); g.add(k); };
const crownKnob = (g, x, r, l, m, cap) => { const k = mesh(gear(r, 26, r * .10, l, .03), m); k.rotation.y = PI / 2; k.position.x = x + l / 2; g.add(k); g.add(cyl(r * .55, r * .7, .14, m, x - .04, 0, 0).rotateZ(PI / 2)); if (cap) { const c = cyl(r * .62, r * .62, .03, cap, x + l, 0, 0); c.rotation.z = PI / 2; g.add(c); } };

function roundWatch(p, o) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body); const T = o.T, z = T / 2, metal = o.metal || steel(0x3e3e40, .26), strapM = o.bracelet ? steel(0xd3d6db, .3) : rubber(o.colors?.[0].c ?? 0x17171a);
  if (o.lug) body.add(mesh(lugs(o.R * (o.lug.k || .97), o.lug.lx, o.lug.lw, o.lug.Ly, T * .56, o.lug.bend, .08), metal)); // mid case
  body.add(mesh(front(lathe([[0, -z + .02], [o.R * .80, -z + .02], [o.R * .90, -z + .14], [o.R * .985, -T * .24], [o.R, -T * .1], [o.R, T * .16], [o.R * .985, T * .28], ...(o.rim || [[o.gr + .10, z - .02], [o.gr + .04, z], [o.gr, z - .03], [o.gr - .02, z - .10]])])), o.lug && !o.rimM ? metal : o.rimM || metal));
  if (o.coin) body.add(mesh(gear(o.R * 1.02, 60, .07, .22, .04).translate(0, 0, z - .13), o.coin));
  body.add(mesh(dome(o.gr, o.rise ?? .05), lit(picture(String(p.id)), o.lum ?? 1), 0, 0, z - .035));
  if (o.crown) crownKnob(body, o.R * .97, o.crown[0], o.crown[1], o.crownM || metal, o.cap);
  if (o.guard) for (const s of [-1, 1]) body.add(rbox(.34, .5, .4, .12, metal, o.R * 1.0, s * .55, -.02).rotateZ(-s * .5));
  if (o.ticks) for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, k = mesh(new THREE.BoxGeometry(.035, .16, .012), M(0x0a0a0b, { roughness: .7 }), (o.R + o.gr) / 2 * sin(a), (o.R + o.gr) / 2 * cos(a), z - .022); k.rotation.z = -a; body.add(k); }
  sensor(body, o.R * .62, -z + .02);
  const L = loop(o.lug ? o.lug.Ly - .12 : o.R * .94, o.sz ?? -.12, o.a || 3.15, o.b || 2.7);
  if (o.bracelet) bracelet(body, L, o.bracelet, steel(0xe2e4e8, .12), strapM); else softStrap(body, L, { w0: o.w0, w1: o.w1, mat: strapM, metal: o.buckle || steel(0xb9bcc3, .2), ...(o.strap || {}) });
  if (o.dress) o.dress(body, L, strapM, metal);
  const colors = o.colors?.length > 1 ? o.colors.map(c => ({ c: c.c, set() { strapM.color.set(c.c); if (c.m !== undefined) metal.color.set(c.m); } })) : null;
  return { g, body, colors, wear: true, back: L.back, spots: [{ k: 'Display|Single Touch Display|Single touch Display', at: [o.R * .68, -o.R * .68, z - .1], n: [0, 0, 1] }, { k: 'Heart rate chip|G-Sensor', at: [0, 0, -z - .1], n: [0, 0, -1] }, { k: 'Battery', at: [o.R, 0, 0], n: [1, 0, .15] }, { k: 'Material', at: [o.w0 * .3, (L[34].y), L[34].z], n: [.2, L[34].ny, L[34].nz] }] };
}
function squareWatch(p, o) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body); const T = o.T, z = T / 2, metal = o.metal, strapM = rubber(o.colors?.[0].c ?? 0x17171a);
  if (o.tail) body.add(mesh(slab(o.tail.w, o.tail.h, o.tail.r, T * .62, .14), o.tail.m || strapM, 0, 0, -T * .10));
  body.add(mesh(slab(o.W, o.H, o.r, T, o.bev ?? .22, 7, 24), metal)); const gw = o.gw, gh = o.gh;
  body.add(mesh(slab(gw, gh, o.gr, .14, .06, 5, 24), gloss(0x050506), o.gx || 0, o.gy || 0, z - .035)); body.add(mesh(face(gw - .1, gh - .1, o.gr - .05), lit(picture(String(p.id))), o.gx || 0, o.gy || 0, z + .037));
  if (o.dress) o.dress(body, metal, strapM, z);
  sensor(body, min(o.W, o.H) * .38, -z + .02);
  const L = loop(o.sy ?? o.H / 2 - .02, o.sz ?? -.14, o.a || 3.1, o.b || 2.65); softStrap(body, L, { w0: o.w0, w1: o.w1, mat: strapM, metal: o.buckle || steel(0x9a9da4, .2), ...(o.strap || {}) }); if (o.after) o.after(body, L, strapM);
  return { g, body, wear: true, back: L.back, spots: [{ k: 'Display|Single Touch Display|Single touch Display', at: [o.W * .40, -o.H * .36, z], n: [0, 0, 1] }, { k: 'Heart rate chip|G-Sensor', at: [0, 0, -z - .1], n: [0, 0, -1] }, { k: 'Battery|GPS', at: [o.W / 2, -.2, 0], n: [1, 0, .15] }, { k: 'Material', at: [o.w0 * .3, L[36].y, L[36].z], n: [.2, L[36].ny, L[36].nz] }] };
}
const twill = c => M(c, { roughness: .6, normalMap: tiled(ribs('twill', 8, 1), .8, .8) }, 'rubber');

const WATCH = {
  89: p => roundWatch(p, { R: 2.18, T: 1.08, gr: 2.12, rise: .07, metal: steel(0xd6d9de, .16), rimM: steel(0xd6d9de, .16), coin: steel(0xd9dce1, .16), lug: { k: 1, lx: 1.02, lw: .36, Ly: 2.5, bend: .16 }, crown: [.30, .30], guard: 1, bracelet: 2.0, a: 3.15, b: 2.75 }),
  91: p => { const m = steel(0x58585a, .34); return roundWatch(p, { R: 2.31, T: 1.16, gr: 1.84, rise: .04, metal: m, rim: [[2.22, .56], [1.96, .585], [1.88, .58], [1.84, .54], [1.82, .46]], ticks: 1, lug: { lx: 1.13, lw: .34, Ly: 2.55, bend: .13 }, crown: [.24, .26], w0: 2.2, w1: 2.0, colors: [{ c: 0x18181b, m: 0x58585a }, { c: 0xd9dbdd, m: 0xb9bcc2 }] }); },
  92: p => { const m = steel(0x323234, .28); return roundWatch(p, { R: 2.3, T: 1.29, gr: 2.2, rise: .06, metal: m, lug: { lx: 1.14, lw: .36, Ly: 2.68, bend: .15 }, crown: [.30, .28], cap: M(0x0c0c0e, { roughness: .4 }), w0: 2.24, w1: 2.0, colors: [{ c: 0x161619, m: 0x323234 }, { c: 0xa7b0bb, m: 0xc6c9cf }],
    dress(b, L, s) { for (const f of [.055, .945]) for (const q of [0, 1]) { const st = L[round((f + (f < .5 ? 1 : -1) * q * .03) * 150)]; const k = mesh(slab(q ? 2.1 : .8, q ? .06 : .9, .03, .1, .03, 2, 6), s); onPath(k, st, q ? .0 : .055); b.add(k); } } }); },
  93: p => { const m = steel(0x3e3e40, .2); return roundWatch(p, { R: 2.08, T: 1.17, gr: 2.0, rise: .11, rim: [[2.06, .42], [2.03, .47], [2.0, .46]], metal: m, lug: { k: .93, lx: 1.02, lw: .17, Ly: 2.16, bend: .10 }, crown: [.17, .10], w0: 2.0, w1: 1.9, a: 3.0, b: 2.6, colors: [{ c: 0x232429, m: 0x3e3e40 }, { c: 0xe4cfb6, m: 0xd8b48c }, { c: 0xeab9c4, m: 0xdba7a6 }] }); },
  87: p => { const r = roundWatch(p, { R: 2.35, T: 1.27, gr: 2.27, rise: .10, rim: [[2.33, .46], [2.29, .52], [2.27, .50]], metal: P(0x0c0c0e, { roughness: .22, clearcoat: .6 }), w0: 2.15, w1: 2.0, sz: -.2, a: 3.1, b: 2.6, colors: [{ c: 0x151517 }] }); r.g.traverse(k => { if (k.material?.name === 'rubber') k.material = twill(0x151517); }); return r; },
  95: p => squareWatch(p, { W: 4.3, H: 4.72, r: 1.0, T: 1.7, bev: .34, gw: 3.72, gh: 4.2, gr: .72, metal: M(0x2c2c2e, { roughness: .42, metalness: .35 }), tail: { w: 2.9, h: 5.7, r: .7, m: M(0x242426, { roughness: .5, metalness: .3 }) }, sy: 2.75, sz: -.32, w0: 2.3, w1: 2.0, a: 3.45, b: 2.8, strap: { t0: .36, t1: .27 },
    dress(b, m, s, z) { b.add(rbox(.2, .8, .42, .09, P(0xd01616, { roughness: .25, clearcoat: .6 }), 2.17, .85, 0), rbox(.2, .8, .42, .09, steel(0x5a5b60), 2.17, -.75, 0)); b.add(mesh(ring(4.02, 4.5, .86, .13, .1, .03).translate(0, 0, z - .07), steel(0x4a4b50, .3))); },
    after(b, L) { const grey = rubber(0x5d666c); b.add(mesh(band(L.filter(s => (s.f > .03 && s.f < .25) || 0).map(s => ({ ...s, w: .34, t: .1, y: s.y + s.ny * .1, z: s.z + s.nz * .1 })), .02), grey), mesh(band(L.filter(s => s.f > .76 && s.f < .97).map(s => ({ ...s, w: .34, t: .1, y: s.y + s.ny * .1, z: s.z + s.nz * .1 })), .02), grey)); } }),
  96: p => squareWatch(p, { W: 3.8, H: 4.4, r: 1.08, T: 1.04, bev: .42, gw: 3.42, gh: 4.02, gr: .9, metal: M(0x4a4a4c, { metalness: .9, roughness: .34 }), sy: 2.12, sz: -.1, w0: 2.75, w1: 2.2, a: 3.0, b: 2.6, strap: { keepers: 1, t0: .3, t1: .24 },
    dress(b, m) { const k = mesh(gear(.32, 40, .03, .22, .03), m, 1.98, .82, 0); k.rotation.y = PI / 2; b.add(k); const c = mesh(new THREE.TorusGeometry(.22, .035, 10, 40), glow(0xc01020, .5), 2.10, .82, 0); c.rotation.y = PI / 2; b.add(c); b.add(rbox(.06, 1.1, .3, .03, m, 1.89, -.65, 0)); } }),
  88: p => squareWatch(p, { W: 2.06, H: 4.2, r: .46, T: 1.1, bev: .30, gw: 1.80, gh: 3.62, gr: .22, gy: .02, metal: steel(0xd6d8dc, .22), sz: -.12, w0: 2.02, w1: 1.8, a: 2.75, b: 2.5, sy: 2.0, strap: { keepers: 1 } }),
  90: p => { const r = squareWatch(p, { W: 2.27, H: 4.17, r: .34, T: 1.1, bev: .28, gw: 2.12, gh: 3.22, gr: .12, gy: .38, metal: P(0x101012, { roughness: .2, clearcoat: .5 }), sz: -.12, w0: 2.0, w1: 1.85, a: 2.75, b: 2.5, sy: 2.0, strap: { keepers: 1 },
    dress(b, m, s, z) { b.add(mesh(slab(2.29, .82, .30, 1.12, .28), M(0xe6dccb, { metalness: .85, roughness: .26 }), 0, -1.68, .02)); const t = canvasTex(512, 160, (c) => { c.strokeStyle = '#3a3630'; c.lineWidth = 6; c.lineJoin = 'round'; c.beginPath(); [[20, 80], [130, 80], [150, 60], [170, 100], [190, 40], [214, 80], [238, 80], [262, 16], [290, 146], [310, 70], [330, 80], [356, 58], [376, 96], [392, 80], [492, 80]].forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); }); const q = new THREE.MeshStandardMaterial({ map: t, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 }); q.name = 'decal'; b.add(mesh(new THREE.PlaneGeometry(1.5, .47), q, 0, -1.68, .02 + .562)); } }); r.g.traverse(k => { if (k.material?.name === 'rubber') k.material = twill(0x1a1a1d); }); return r; },
  94: p => pill(p, 1.98, 4.75, 1.72, 4.5), 131: p => pill(p, 1.92, 4.75, 1.62, 4.36),
};
function pill(p, W, H, gw, gh) { return squareWatch(p, { W: gw + .1, H: gh + .1, r: (gw + .1) / 2, T: 1.15, bev: .3, gw, gh, gr: gw / 2, metal: P(0x0d0d0f, { roughness: .2, clearcoat: .7 }), tail: { w: W, h: H + .34, r: W / 2 }, sz: -.16, sy: H / 2 - .12, w0: 1.62, w1: 1.5, a: 2.95, b: 2.45, strap: { buckle: false, t0: .3, t1: .22 }, after(b, L, s) { const N = 150; for (let i = 0; i < 9; i++) b.add(onPath(cyl(.09, .09, .03, M(0x040405, { roughness: 1 }), 0, 0, 0, 20), L[round((.56 + i * .028) * N)], .035)), b.children.at(-1).rotateX(PI / 2); const lay = L.filter(q => q.f > .28 && q.f < .52).map(q => ({ ...q, y: q.y + q.ny * .24, z: q.z + q.nz * .24, w: 1.5, t: .22 })); b.add(mesh(band(lay, .03), s)); b.add(onPath(mesh(slab(2.0, .6, .12, .8, .16), s), L[round(.31 * N)], .02)); } }); }

/* ---------- TV ---------- */
const row = (p, ...k) => { for (const [, r] of p.secs) for (const x of r) if (Array.isArray(x) && k.some(q => x[0].startsWith(q))) return x[1]; };
function tv(p) {
  const s = p.size, d = [...(row(p, 'Dimension') || '').matchAll(/(\d+)\s*\(W\)\s*x\s*(\d+)\s*\(D\)\s*x\s*(\d+)\s*\(H\)\s*\((with|without)/g)].map(m => [m[4], +m[1] / 10, +m[2] / 10, +m[3] / 10]), A = d.find(x => x[0] === 'without'), B = d.find(x => x[0] === 'with');
  const W = A?.[1] || s * 2.24, H = A?.[3] || s * 1.29, D = min(A?.[2] || 7.6, 9), foot = B ? max(B[3] - H, 3) : s * .15, FD = B?.[2] || s * .45, g = new THREE.Group(), body = new THREE.Group(); g.add(body); body.position.y = foot + H / 2;
  const dark = M(0x15161a, { metalness: .55, roughness: .38 }, 'frame'), back = M(0x222326, { roughness: .6, metalness: .15, normalMap: tiled(grain(), .05, .05) }, 'back'), black = M(0x050506, { roughness: .8 }), bz = s > 60 ? .9 : s > 35 ? .8 : .95, chin = bz + (s > 35 ? .7 : 1.1), z = D / 2;
  body.add(mesh(slab(W, H, .5, 1.5, .18), dark, 0, 0, z - .75)); const scr = lit(art('tv-' + p.a, [.24, .25, .52, .30], .2)); scr.userData.k = 1; body.add(mesh(slab(W - .5, H - .5, .35, .1, .03, 2), gloss(0x060607), 0, 0, z)); body.add(mesh(face(W - 2 * bz, H - bz - chin, .15), scr, 0, (chin - bz) / 2, z + .1));
  const l = decal(W * .062, '#d6d8dc', '#ff2433'); l.position.set(0, -H / 2 + chin * .52, z + .11); l.scale.setScalar(min(1, chin * .75 / (W * .062 * .3125))); body.add(l); const led = mesh(new THREE.CircleGeometry(.12, 20), glow(0xe60012, 1.4), W * .46, -H / 2 + chin * .5, z + .11); body.add(led);
  // back: a thin upper part, the electronics in a deeper lower box
  const bw = W * (s > 60 ? .62 : .74), bh = H * (s > 60 ? .46 : .62), by = -H * (s > 60 ? .22 : .13), bd = D - 1.5; body.add(mesh(slab(bw, bh, 2.2, bd + .5, min(1.2, bd * .45), 5), back, 0, by, z - 1.15 - bd / 2)); body.add(mesh(slab(W - .7, H - .7, .5, .2, .05, 2), back, 0, 0, z - 1.52));
  const bz0 = z - 1.4 - bd, slots = [], n = round(bw / 1.6); for (let r = 0; r < 3; r++) for (let i = 0; i < n; i++) { if (abs(i - n / 2) < 2) continue; const b = new RoundedBoxGeometry(1.0, .22, .06, 2, .03); b.translate((i - (n - 1) / 2) * 1.6 * .9, by + bh * .36 - r * .75, bz0); slots.push(b); } body.add(mesh(mergeGeometries(slots), black));
  const v = s > 60 ? 20 : s > 39 ? 10 : s > 30 ? 10 : 5; body.add(mesh(slab(v * 2 + 5, v * 1.6 + 4, 1, .5, .2), back, 0, by - bh * .06, bz0)); for (const a of [-1, 1]) for (const b of [-1, 1]) { const q = cyl(.55, .55, .3, steel(0x6b6d73, .4), a * v, by - bh * .06 + b * v * .66, bz0 - .26, 28); q.rotation.x = PI / 2; body.add(q); const h = cyl(.28, .28, .32, black, a * v, by - bh * .06 + b * v * .66, bz0 - .27, 20); h.rotation.x = PI / 2; body.add(h); }
  const px = -bw * .36, port = new THREE.Group(); port.position.set(px, by - bh * .10, bz0); port.rotation.y = PI; body.add(port); const ph = min(bh * .62, 20); port.add(mesh(slab(4.2, ph, .5, .3, .1), M(0x0b0b0d, { roughness: .5 }), 0, 0, .02));
  const sil = steel(0xb8bbc2, .3), pq = ph / 8; ['h', 'h', 'h', 'u', 'u', 'l', 'a', 'o'].forEach((k, i) => { const y = ph / 2 - pq * (i + .5), t = min(1, pq / 1.7); if (k === 'a') { const q = cyl(.45 * t, .45 * t, 1, sil, 0, y, .5, 24); q.rotation.x = PI / 2; port.add(q); } else { port.add(rbox((k === 'h' ? 1.7 : k === 'u' ? 1.4 : 1.6) * t, (k === 'l' ? 1.3 : .62) * t, .3, .08, sil, 0, y, .16)); port.add(rbox((k === 'h' ? 1.4 : k === 'u' ? 1.15 : 1.2) * t, (k === 'l' ? 1 : .36) * t, .31, .06, black, 0, y, .17)); } });
  const rl = decal(min(W * .12, 12), '#8d9096', '#d0202c'); rl.rotation.y = PI; rl.position.set(0, H * .36, z - 1.63); body.add(rl);
  if (/DVD/i.test(p.name + p.desc)) { body.add(rbox(.3, 13, .5, .1, M(0x060607), W / 2 - .02, -H * .05, z - 1), rbox(.32, 13.6, 1.1, .2, back, W / 2 - .12, -H * .05, z - 1)); }
  // feet
  const fm = s > 80 ? steel(0x55575d, .35) : M(0x1a1b1e, { metalness: .5, roughness: .4 }, 'frame'), leg = (x0, y0, z0, x1, y1, z1, w, t) => { const a = V(x0, y0, z0), b = V(x1, y1, z1), len = a.distanceTo(b), k = mesh(slab(w, len + t, t * .45, t, t * .3), fm); k.position.copy(a).lerp(b, .5); k.quaternion.setFromUnitVectors(V(0, 1, 0), a.clone().sub(b).normalize()); g.add(k); };
  for (const q of [-1, 1]) { const x = q * W * (s > 80 ? .44 : .37);
    if (s > 80) { g.add(rbox(7, foot + 1.5, 3.2, .8, fm, x, foot / 2 + .4, 0), rbox(13, 1.4, 3, .5, fm, x, .75, FD * .3), rbox(13, 1.4, 3, .5, fm, x, .75, -FD * .3), rbox(3, 1.3, FD * .8, .5, fm, x, .8, 0)); }
    else { const w = s > 45 ? 2.2 : 2.0, t = s > 35 ? 1.1 : 1.5, ox = foot * (s > 60 ? 1.1 : .62); for (const f of [-1, 1]) { leg(x, foot + 1.6, 0, x + q * ox, t * .5, f * (FD / 2 - 1.2), w, t); g.add(rbox(w * .8, .3, 2, .12, black, x + q * ox, .16, f * (FD / 2 - 1.2))); } g.add(rbox(w * 1.5, 2.4, 3, .5, fm, x, foot + .9, 0)); } }
  return { g, body, act: { k: 'power', on: true, set(o) { this.on = o; this.to = o ? 1 : 0; } }, tick(dt) { const a = this.act; if (a.to === undefined) return; scr.emissiveIntensity += (a.to * scr.userData.k - scr.emissiveIntensity) * (1 - Math.exp(-dt * 8)); }, scr, W, H, spots: [{ k: 'Resolution', at: [W * .40, foot + H * .82, z], n: [0, 0, 1] }, { k: 'Connector', at: [px, foot + H / 2 + by, bz0 - .4], n: [0, 0, -1] }, { k: 'Output Power', at: [W * .3, foot + 1, z - 1], n: [0, -.2, 1] }, { k: 'Dimension', at: [W / 2, foot + H * .55, 0], n: [1, 0, 0] }] };
}

/* ---------- tablet ---------- */
function tablet(p) {
  const [W, H, T] = (row(p, 'Dimension').match(/\d+(\.\d+)?/g) || [241, 170, 10]).slice(0, 3).map(x => x / 10), white = [110, 130].includes(p.id), silver = p.id === 111, seven = W < 21, g = new THREE.Group(), body = new THREE.Group(); g.add(body); body.position.y = H / 2;
  const back = silver ? M(0xc3c5c9, { metalness: .85, roughness: .38 }) : M(white ? 0xe9eaec : 0x1c1c1f, { roughness: .46, metalness: white ? 0 : .2, normalMap: tiled(grain(), .3, .3) }), z = T / 2, R = seven ? .95 : 1.05;
  body.add(mesh(slab(W, H, R, T, min(T * .42, .34), 7, 20), back)); body.add(mesh(slab(W - .74, H - .74, R - .35, .08, .03, 3, 20), gloss(white ? 0xf2f2f3 : 0x060607), 0, 0, z)); const sw = min(W - 1.7, (H - 1.9) * 1.6), scr = lit(art('tab-' + p.a, [.57, .10, .40, .22], .13)); body.add(mesh(face(sw, sw / 1.6, .06), scr, 0, 0, z + .042));
  const lens = (x, y, s, r) => { const k = new THREE.Group(); k.position.set(x, y, s * (z + (s > 0 ? .042 : 0))); if (s < 0) k.rotation.y = PI; k.add(cyl(r * 1.35, r * 1.35, .08, steel(0x6f7177, .3), 0, 0, 0, 40).rotateX(PI / 2), cyl(r, r, .1, gloss(0x05060c), 0, 0, 0, 40).rotateX(PI / 2)); body.add(k); }; { const q = mesh(new THREE.CircleGeometry(.13, 24), gloss(0x101018), 0, H / 2 - .5, z + .043); body.add(q); } const rear = /rear/i.test(JSON.stringify(p.secs)); if (rear) lens(W / 2 - 1.5, H / 2 - 1.3, -1, .33); // most of them only have the camera in front
  const l = decal(W * .2, white || silver ? '#1b1b1e' : '#d9dade', white || silver ? undefined : '#ff2433'); l.rotation.y = PI; l.position.z = -z - .005; body.add(l); const dk = M(0x050506, { roughness: .9 }); for (let i = 0; i < 7; i++) for (const q of [-1, 1]) body.add(rbox(.11, .75, .04, .05, dk, q * (W * .36) + (i - 3) * .24, -H * .4, -z, 2));
  body.add(rbox(.12, 1.7, T * .3, .05, back, W / 2, H * .22, 0), rbox(.12, .7, T * .3, .05, back, W / 2, H * .34, 0)); body.add(rbox(.1, .85, .3, .08, dk, W / 2, -H * .1, 0), cyl(.18, .18, .1, dk, W / 2, -H * .22, 0, 24).rotateZ(PI / 2));
  return { g, body, scr, lean: -.22, colors: null, spots: [{ k: 'Display Size|Display', at: [W * .41, H * .52, z], n: [0, 0, 1] }, rear ? { k: 'Camera', at: [W / 2 - 1.5, H - 1.3, -z], n: [0, 0, -1] } : { k: 'Camera', at: [.75, H - .5, z], n: [0, 0, 1] }, { k: 'Operating System', at: [-W * .25, H * .3, z], n: [0, 0, 1] }, { k: 'Connector|Connectivity|Connection|External Expansion', at: [W / 2, H * .4, 0], n: [1, 0, 0] }] };
}

/* ---------- audio ---------- */
function soundbar(W, H, D, { caps = true, light = false } = {}) {
  const g = new THREE.Group(), sh = P(0x101013, { roughness: .3, clearcoat: .5 }, 'shell'), prof = slab(D, H, 1.3, W, .3, 4, 14); prof.rotateY(PI / 2); g.add(mesh(prof, sh, 0, H / 2 + .3, 0));
  const gm = M(0x1b1b1f, { roughness: .55, metalness: .5, map: tiled(holeMap('#8a8a92', '#0a0a0c', 'mh'), 1, 1), normalMap: tiled(holes(), 1, 1) }, 'grill'); const gr = slab(W - 2.4, H - 1.5, .7, .5, .2, 3, 10), u = gr.attributes.uv, q = gr.attributes.position; for (let i = 0; i < q.count; i++) u.setXY(i, q.getX(i) * 2.2, q.getY(i) * 2.2); g.add(mesh(gr, gm, 0, H / 2 + .3, D / 2 - .14));
  const top = slab(W - 2.4, D * .72, .8, .1, .04, 2, 10), u2 = top.attributes.uv, q2 = top.attributes.position; for (let i = 0; i < q2.count; i++) u2.setXY(i, q2.getX(i) * 2.2, q2.getY(i) * 2.2);
  const l = decal(4.4, '#e6e7ea', '#ff2433'); l.position.set(W * .40, H / 2 + .3, D / 2 + .115); g.add(l); const led = mesh(new THREE.CircleGeometry(.14, 20), glow(0xe60012, 2), -W * .43, H / 2 + .3, D / 2 + .115); g.add(led);
  if (light) { const t = canvasTex(256, 96, c => { c.fillStyle = '#ff3b30'; c.font = '700 80px ui-monospace,monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('bt', 128, 52); }), m = new THREE.MeshStandardMaterial({ color: 0, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 1.6, transparent: true, alphaMap: t }); m.name = 'glow'; g.add(mesh(new THREE.PlaneGeometry(3.2, 1.2), m, 0, H / 2 + .3, D / 2 + .115)); }
  if (caps) for (let i = 0; i < 4; i++) { const b = cyl(.42, .42, .16, M(0x2b2c31, { roughness: .35, metalness: .4 }), W / 2 + .02, H / 2 + .3 + (1.5 - i) * 1.12, 0, 32); b.rotation.z = PI / 2; g.add(b); }
  for (const x of [-.36, .36]) g.add(rbox(6, .4, D * .6, .15, M(0x070708, { roughness: .9 }), x * W, .2, 0)); const io = mesh(slab(12, H * .5, .4, .2, .08), M(0x060607, { roughness: .5 }), 0, H / 2 + .3, -D / 2); g.add(io); [-4, -2, 0, 2, 4].forEach((x, i) => g.add(i % 2 ? cyl(.35, .35, .2, steel(0xb8bbc2), x, H / 2 + .3, -D / 2 - .1, 24).rotateX(PI / 2) : rbox(1.3, .6, .2, .08, steel(0xb8bbc2), x, H / 2 + .3, -D / 2 - .1)));
  return g;
}
const AUDIO = {
  102: () => ({ g: soundbar(80, 6, 6), spots: barSpots(80, 6, 6) }), 103: () => ({ g: soundbar(75, 5.8, 6, { light: true }), spots: barSpots(75, 6, 6) }),
  104: () => { const g = new THREE.Group(), bar = soundbar(75, 6.1, 6, { light: true }); bar.position.z = 13; g.add(bar); const sub = new THREE.Group(); sub.position.set(-24, 0, -8); g.add(sub); const wood = M(0x17171a, { roughness: .68, normalMap: tiled(grain(), .4, .4) }, 'wood'); sub.add(rbox(20, 25, 20, .6, wood, 0, 14.6, 0)); for (const x of [-7.4, 7.4]) for (const z of [-7.4, 7.4]) sub.add(cyl(1.1, .9, 2.2, steel(0xd2d5da, .18), x, 1.1, z, 40)); 
    const port = mesh(front(lathe([[2.6, -1.6], [2.7, .0], [3.1, .32], [3.5, .3], [3.6, 0]])), gloss(0x101013), 0, 19.4, -10); port.rotation.y = PI; sub.add(port); const h = mesh(new THREE.CircleGeometry(2.65, 40), M(0, { roughness: 1 }), 0, 19.4, -10.01); h.rotation.y = PI; sub.add(h); const l = decal(6, '#c9cbd0', '#ff2433'); l.position.set(0, 5.4, 10.02); sub.add(l); const pl = mesh(slab(9, 8, .4, .2, .06), M(0x0a0a0c, { roughness: .45 }), 0, 8, -10); sub.add(pl); return { g, spots: [...barSpots(75, 6, 6, 13).slice(0, 2), { k: 'Dimension|Dimensions', at: [-24, 21, 2], n: [0, .2, 1] }, { k: 'Bluetooth|Weight', at: [20, 6.4, 13], n: [0, 1, .3] }] }; },
  132: () => { const g = new THREE.Group(), al = M(0x17171a, { metalness: .8, roughness: .36, normalMap: tiled(grain(), .6, .6) }, 'alu'), geo = slab(6.8, 6.8, 1.25, 5.3, .16, 4, 16); geo.rotateX(-PI / 2); g.add(mesh(geo, al, 0, 2.85, 0)); const tp = slab(6.3, 6.3, 1.05, .3, .08, 3, 14); const u = tp.attributes.uv, q = tp.attributes.position; for (let i = 0; i < q.count; i++) u.setXY(i, q.getX(i) * 1.25, q.getY(i) * 1.25); tp.rotateX(-PI / 2);
    g.add(mesh(tp, M(0x1b1b1f, { roughness: .6, metalness: .5, map: tiled(holeMap('#77777e', '#070708', 'mh2'), 1, 1), normalMap: tiled(holes(), 1, 1) }), 0, 5.46, 0)); const rg = ring(6.62, 6.62, 1.18, .14, .12, .03); rg.rotateX(-PI / 2); g.add(mesh(rg, steel(0xe2e4e8, .15), 0, 5.44, 0)); const l = decal(3.6, '#eceef1', '#ff2433'); l.position.set(0, 2.6, 3.41); g.add(l); const lk = decal(3.6, '#121214'); lk.position.set(0, 2.6, 3.411); lk.visible = false; g.add(lk); const lw = decal(3.6, '#fdfdfe', '#fdfdfe'); lw.position.copy(l.position); lw.visible = false; g.add(lw); g.add(rbox(6, .3, 6, .1, M(0x070708, { roughness: .9 }), 0, .15, 0));
    g.add(rbox(1.0, .42, .1, .1, M(0x050506), -1.4, 1.2, -3.4), cyl(.2, .2, .1, M(0x050506), 0, 1.2, -3.4, 20).rotateX(PI / 2), rbox(.9, .22, .1, .06, M(0x050506), 1.4, 1.2, -3.4));
    return { g, colors: [[0x17171a, 0], [0xcfd1d6, 1], [0x18a4dc, 2], [0xd81176, 2]].map(([c, d]) => ({ c, set() { al.color.set(c); l.visible = !d; lk.visible = d === 1; lw.visible = d === 2; } })), spots: [{ k: 'Output', at: [0, 5.7, 0], n: [0, 1, .2] }, { k: 'Bluetooth', at: [1.8, 3.6, 3.4], n: [0, 0, 1] }, { k: 'Connection', at: [0, 1.2, -3.45], n: [0, 0, -1] }, { k: 'Housing', at: [3.4, 3, 0], n: [1, 0, 0] }] }; },
  84: () => flameSpeaker(),
};
const barSpots = (W, H, D, z = 0) => [{ k: 'Output Power|Output|Frequency response|Frequency Response', at: [-W * .2, H * .7, z + D / 2], n: [0, 0, 1] }, { k: 'USB Port|Power supply|Power Supply', at: [0, H / 2, z - D / 2], n: [0, 0, -1] }, { k: 'Dimension|Dimensions', at: [W / 2, H * .7, z], n: [1, .1, 0] }, { k: 'Weight', at: [W * .2, H + .2, z], n: [0, 1, .2] }];
function flameSpeaker() {
  const g = new THREE.Group(), blk = P(0x0d0f0f, { roughness: .28, clearcoat: .7 }, 'shell'), mat = M(0x0f1111, { roughness: .42 }, 'lattice'), chrome = steel(0xe4e6ea, .12);
  const prof = [[3.35, .7], [3.75, 2], [4.35, 4.2], [4.8, 6.6], [5.0, 8.8], [4.98, 10.1]], c = new THREE.CatmullRomCurve3(prof.map(([r, y]) => V(r, y, 0))), R = f => { const p = c.getPoint(f); return [p.x, p.y]; };
  g.add(mesh(lathe([[0, 0], [3.3, 0], [3.5, .12], [3.52, .7], [3.3, .95], [3.0, .95]]), blk)); g.add(mesh(lathe([[4.7, 9.75], [5.02, 9.8], [5.06, 10.0], [5.06, 10.35], [5.0, 10.5], [4.8, 10.5]]), chrome));
  g.add(mesh(lathe([[4.9, 10.45], [4.96, 10.5], [4.9, 11.6], [4.62, 12.7], [4.25, 13.5], [4.1, 13.62], [3.7, 13.5], [3.2, 13.1], [1.9, 12.95], [0, 12.95]]), blk)); g.add(mesh(lathe([[2.9, 13.12], [2.8, 13.32], [2.5, 13.3], [2.0, 13.02], [.9, 13.1], [0, 13.5]]), M(0x1e2022, { roughness: .3, metalness: .5 }))); g.add(mesh(lathe([[.25, 14.6], [1.1, 14.75], [1.6, 15.0], [1.6, 15.2], [0, 15.2]]), chrome));
  for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; const k = rbox(.55, 1.6, .5, .15, blk, 3.75 * cos(a), 14.1, 3.75 * sin(a)); k.rotation.y = -a; g.add(k); } g.add(mesh(lathe([[2.6, 14.62], [3.9, 14.6], [4.02, 14.72], [3.9, 15.05], [3.2, 15.9], [2.3, 16.38], [1.8, 16.45], [1.7, 16.35], [0, 16.32]]), blk)); g.add(mesh(lathe([[1.72, 16.4], [1.85, 16.47], [1.95, 16.42]]), chrome)); { const l = decal(2.2, '#cfd1d5', '#ff2433'); l.rotation.x = -PI / 2; l.position.set(0, 16.335, 0); g.add(l); }
  // two layers of slanted bars around the light
  const N = 34, bars = (n, tw, off) => { const out = []; for (let k = 0; k < n; k++) { const pos = [], idx = []; for (let i = 0; i <= N; i++) { const f = i / N, [r, y] = R(f), a = k / n * PI * 2 + tw * f, w = .36 / r * (1.05 + .25 * f), P4 = [[r + off, -w], [r + off + .05, 0], [r + off, w], [r + off - .34, w], [r + off - .34, -w]]; P4.forEach(([q, da]) => pos.push(q * sin(a + da), y, q * cos(a + da))); } for (let i = 0; i < N; i++) for (let j = 0; j < 5; j++) { const a = i * 5 + j, b = i * 5 + (j + 1) % 5; idx.push(a, b, a + 5, b, b + 5, a + 5); } const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); q.setIndex(idx); q.computeVertexNormals(); out.push(q); } return mergeGeometries(out); };
  mat.side = THREE.DoubleSide; g.add(mesh(bars(9, 1.25, 0), mat), mesh(bars(9, -1.25, -.12), mat));
  const ft = canvasTex(512, 512, (c, w, h, t = 0) => { const q = c.createLinearGradient(0, h, 0, 0); q.addColorStop(0, '#ff6a00'); q.addColorStop(.35, '#ffb020'); q.addColorStop(.7, '#ff7a08'); q.addColorStop(1, '#5a1400'); c.fillStyle = q; c.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { const x = (i * 97 % w), y = h * (.35 + .5 * abs(sin(i * 3.1 + t * 1.7))), s = 40 + 40 * abs(sin(i * 1.9 + t * 2.3)), r = c.createRadialGradient(x, y, 0, x, y, s * 1.3); r.addColorStop(0, 'rgba(255,238,140,.85)'); r.addColorStop(1, 'rgba(255,150,20,0)'); c.fillStyle = r; c.save(); c.translate(0, y * .0); c.fillRect(x - s * 1.3, y - s * 2, s * 2.6, s * 4); c.restore(); } });
  const fm = M(0x000000, { emissive: 0xffffff, emissiveMap: ft, emissiveIntensity: 1.5 }, 'flame'); g.add(mesh(new THREE.CylinderGeometry(3.6, 2.7, 8.8, 48, 1, true), fm, 0, 5.3, 0)); const lamp = new THREE.PointLight(0xff8a1e, 60, 40, 1.8); lamp.position.set(0, 5.5, 0); g.add(lamp); let T = 0, on = 1, lv = 1;
  return { g, act: { k: 'flame', on: true, set(o) { on = o ? 1 : 0; this.on = o; } }, tick(dt) { T += dt; lv += (on - lv) * (1 - Math.exp(-dt * 5)); ft.redraw(T); const f = lv * (1.35 + .22 * sin(T * 9) * sin(T * 5.3) + .12 * sin(T * 17)); fm.emissiveIntensity = f; lamp.intensity = 45 * f; }, spots: [{ k: 'Output', at: [0, 13.9, 3.4], n: [0, .3, 1] }, { k: 'Power Supply', at: [3.4, .6, 0], n: [1, 0, 0] }, { k: 'Bluetooth', at: [0, 16.4, 0], n: [0, 1, .2] }, { k: 'Dimension', at: [-4.8, 7.5, 1.5], n: [-1, 0, .4] }] };
}

/* ---------- home ---------- */
function bin(h) {
  const g = new THREE.Group(), st = M(0xb4b6ba, { metalness: 1, roughness: .33, normalMap: tiled(brushed(), .12, .02) }, 'brushed'), blk = M(0x1b1b1e, { roughness: .42 }, 'shell'), inn = M(0x0b0b0d, { roughness: .8, side: THREE.DoubleSide }), W = 24.4, up = q => q.rotateX(-PI / 2), H = h - 5.6;
  const sh = slab(W, W, 4.6, H, .12, 2, 20); up(sh); const p = sh.attributes.position; for (let i = 0; i < p.count; i++) { const f = .95 + .05 * (p.getY(i) / H + .5); p.setX(i, p.getX(i) * f); p.setZ(i, p.getZ(i) * f); } g.add(mesh(sh, st, 0, H / 2 + 1.4, 0)); g.add(mesh(up(slab(W * .955, W * .955, 4.4, 1.6, .3)), blk, 0, .8, 0));
  g.add(mesh(up(ring(W + .5, W + .5, 4.8, 3.4, 3.0, .25)), blk, 0, h - 4.3, 0)); g.add(mesh(new THREE.BoxGeometry(W * .72, .1, W * .72), M(0x020203, { roughness: 1 }), 0, h - 4.2, 0)); 
  const lid = new THREE.Group(); lid.position.set(0, h - 1.3, -W * .34); g.add(lid); const lm = M(0x2c2d31, { roughness: .4, metalness: .35 }); lid.add(mesh(up(slab(W - 2.6, W * .86, 3.6, .9, .3)), lm, 0, .45, W * .36)); const bar = mesh(up(slab(W + .2, 6.2, 2.6, 1.5, .35)), blk, 0, h - .95, -W * .5 + 3.0); g.add(bar);
  const eye = mesh(up(slab(7.6, 2.6, 1.2, .22, .08)), gloss(0x08080a), 0, 1.0, W * .70); lid.add(eye); const dot = mesh(new THREE.CircleGeometry(.28, 24), glow(0xe60012, 1.5), 0, 1.13, W * .70); dot.rotation.x = -PI / 2; lid.add(dot); const l = decal(8, '#141416'); l.position.set(0, h * .68, W * .493); g.add(l); let a = 0, to = 0;
  return { g, act: { k: 'lid', on: false, set(o) { this.on = o; to = o ? 1 : 0; } }, tick(dt) { a += (to - a) * (1 - Math.exp(-dt * 5)); lid.rotation.x = -1.45 * a; }, open(v) { a = to = v; lid.rotation.x = -1.45 * v; }, spots: [{ t: 0, at: [0, h + .2, W * .36], n: [0, 1, .3] }, { t: 4, at: [W * .47, h * .5, 0], n: [1, 0, 0] }, { t: 3, at: [0, h - 3, W * .5], n: [0, .3, 1] }] };
}
function purifier(D, H, big) {
  const g = new THREE.Group(), R = D / 2, blk = P(0x0f0f12, { roughness: .24, clearcoat: .6 }, 'shell'), wh = P(0xf0f1f3, { roughness: .3, clearcoat: .35 }, 'white');
  g.add(cyl(R * .945, R * .945, H - .9, blk, 0, H / 2, 0, 96)); g.add(mesh(lathe([[0, 0], [R * .93, 0], [R * .97, .2], [R * .97, .9], [R * .9, 1]]), blk)); g.add(mesh(lathe([[R * .95, H - 1.9], [R, H - 1.6], [R * 1.0, H - .5], [R * .97, H - .1], [R * .9, H], [R * .84, H - .25], [R * .82, H - .7], [0, H - .7]]), blk));
  const fins = []; for (let i = 0; i < 64; i++) { const b = new RoundedBoxGeometry(R * .30, .5, .10, 2, .04); b.rotateY(.5); b.translate(R * .69, H - .42, 0); b.rotateY(i / 64 * PI * 2); fins.push(b); } g.add(mesh(mergeGeometries(fins), M(0x17171a, { roughness: .4 }))); g.add(mesh(lathe([[0, H - .02], [R * .5, H - .04], [R * .54, H - .14], [R * .54, H - .6]]), blk));
  const rg = mesh(new THREE.TorusGeometry(R * .20, .05, 8, 60), glow(0x59b7ff, 1.6), 0, H + .0, 0); rg.rotation.x = PI / 2; g.add(rg); const l = decal(R * .7, '#dfe1e5', '#ff2433'); l.rotation.x = -PI / 2; l.position.set(0, H - .015, R * .36); g.add(l);
  // two white shells with big rounded corners, wrapped around the core
  const arc = PI * .80, hh = H - 2.6, w = R * arc, y0 = 1.3, wrap = q => { const p = q.attributes.position, u = q.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (u) u.setXY(i, x, y); const a = x / R, r = R + z; p.setXYZ(i, r * sin(a), y + hh / 2 + y0, r * cos(a)); } return q; };
  const grid = (w, h, r, off, n = 72, m = 60) => { const a = new THREE.PlaneGeometry(w, h, n, m), p = a.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i); const cx = w / 2 - r, cy = h / 2 - r; if (abs(y) > cy) { const d = abs(y) - cy, lim = cx + sqrt(max(0, r * r - d * d)); x *= lim / (w / 2); } const ex = min(1, (min(w / 2 - abs(p.getX(i)), h / 2 - abs(y))) / .35); p.setXYZ(i, x, y, off - .30 * (1 - sqrt(max(0, 1 - (1 - max(0, ex)) ** 2)))); } a.computeVertexNormals(); return a; };
  for (const s of [0, 1]) { const k = new THREE.Group(); k.rotation.y = s * PI + PI / 2; const q = wrap(grid(w, hh, R * .42, .22)); q.computeVertexNormals(); k.add(mesh(q, wh)); g.add(k);
    const pts = []; const rows = big ? 13 : 10, st = .52; for (let j = 0; j < rows; j++) for (let i = 0; i < 26; i++) { const x = -w / 2 + 1.0 + i * st + (j % 2) * st / 2; if (abs(x) > w / 2 - 1.1) continue; for (const m of [1]) { const y = -hh / 2 + 1.2 + j * st, a = x / R; const c = new THREE.CircleGeometry(.13, 10); c.translate(0, 0, R + .232); c.rotateY(a); c.translate(0, y + hh / 2 + y0, 0); pts.push(c); } } k.add(mesh(mergeGeometries(pts), M(0x26272b, { roughness: .9 }, 'hole'))); }
  const pw = mesh(new THREE.TorusGeometry(.42, .06, 8, 40), glow(0xffffff, 1), 0, 2.6, R * .952); g.add(pw); for (let i = 0; i < 4; i++) g.add(mesh(new THREE.CircleGeometry(.12, 16), glow(0x3a8dff, 1.4), 0, H * .42 + i * 1.1, R * .952)); let on = 1, k = 1, T = 0;
  return { g, act: { k: 'air', on: true, set(o) { this.on = o; on = o ? 1 : 0; } }, tick(dt) { T += dt; k += (on - k) * (1 - Math.exp(-dt * 5)); rg.material.emissiveIntensity = k * (1.5 + .5 * sin(T * 2)); }, spots: [{ t: 0, at: [0, H, 0], n: [0, 1, .3] }, { t: 1, at: [R * .9, H * .2, R * .4], n: [.9, 0, .4] }, { t: 2, at: [-R * .9, H * .6, R * .4], n: [-.9, 0, .4] }] };
}
function robot(white) {
  const g = new THREE.Group(), R = 16.5, H = 7.6, dark = P(0x101013, { roughness: .3, clearcoat: .5 }, 'shell'), top = white ? P(0xf4f5f6, { roughness: .22, clearcoat: .8 }, 'white') : P(0x0a0a0c, { roughness: .1, clearcoat: 1 }, 'gloss');
  g.add(mesh(lathe([[0, .9], [R * .93, .9], [R * .985, 1.5], [R, 2.4], [R, 5.6], [R * .985, 6.4], [R * .95, 6.9], [R * .9, 6.95]]), white ? wh2() : dark)); g.add(mesh(lathe([[R * .965, 6.55], [R * .955, 6.95], [R * .93, 7.25], [R * .90, 7.36], [0, H - .15]]), top)); g.add(mesh(lathe([[R * .975, 6.5], [R * .985, 6.62], [R * .965, 6.78]]), steel(0xc3c6cc, .2)));
  const bump = new THREE.Group(); g.add(bump); { const a = PI * 1.02, q = new THREE.CylinderGeometry(R + .28, R + .28, 3.7, 90, 1, true, -a / 2, a); bump.add(mesh(q, white ? P(0xe9eaec, { roughness: .35, side: THREE.DoubleSide }) : P(0x141417, { roughness: .35, side: THREE.DoubleSide }), 0, 4.1, 0)); const win = new THREE.CylinderGeometry(R + .31, R + .31, 1.7, 40, 1, true, -.38, .76); bump.add(mesh(win, gloss(0x090203), 0, 4.2, 0)); }
  const sl = []; for (const s of [-1, 1]) for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) { const b = new RoundedBoxGeometry(1.1, .34, .1, 1, .04); b.translate(0, 3.0 + j * .7, R + .02); b.rotateY(PI + s * (.42 + i * .085)); sl.push(b); } g.add(mesh(mergeGeometries(sl), M(0x08080a, { roughness: .9 })));
  if (white) { const q = slab(8.6, 13, 1.1, .16, .06, 3, 12); q.rotateX(-PI / 2); g.add(mesh(q, M(0xa9a8a6, { roughness: .4, metalness: .35 }), 0, 7.43, 6.6)); for (const x of [-1.3, 1.3]) { const c = mesh(new THREE.TorusGeometry(.7, .07, 8, 40), steel(0xeceef0, .2), x, 7.52, 9.6); c.rotation.x = PI / 2; g.add(c); } }
  else { const q = slab(5.4, 9.5, 2.6, .12, .05, 3, 14); q.rotateX(-PI / 2); g.add(mesh(q, M(0x1b1b1f, { roughness: .3, metalness: .3 }), 0, 7.42, 8.2)); const c = cyl(1.8, 1.8, .4, steel(0x9a9da4, .25), 0, 7.55, 5.6, 60); g.add(c); const e = mesh(new THREE.TorusGeometry(1.25, .07, 8, 50), glow(0xffffff, 1.1), 0, 7.77, 5.6); e.rotation.x = PI / 2; g.add(e); for (const z of [9.1, 11]) { const k = mesh(new THREE.TorusGeometry(.42, .05, 8, 30), glow(0xffffff, .8), 0, 7.5, z); k.rotation.x = PI / 2; g.add(k); } }
  const l = decal(9, white ? '#141416' : '#e8e9ec', white ? undefined : '#ff2433'); l.rotation.x = -PI / 2; l.position.set(0, 7.50, -5.4); g.add(l); const wheel = M(0x141416, { roughness: .8 }); for (const s of [-1, 1]) { const w = cyl(3.3, 3.3, 1.8, wheel, s * 11, 3.3, 0, 40); w.rotation.z = PI / 2; g.add(w); } g.add(cyl(1.2, 1.2, 1.5, wheel, 0, 1.2, 11, 30).rotateZ(PI / 2));
  const br = [-1, 1].map(s => { const b = new THREE.Group(); b.position.set(s * 11.2, .75, 10.6); const m = M(white ? 0x2c2d31 : 0x2c2d31, { roughness: .8 }), y = M(0xe9a21a, { roughness: .5 }); b.add(cyl(1.3, 1.3, .6, y, 0, .1, 0, 30)); for (let i = 0; i < 3; i++) for (let j = 0; j < 7; j++) { const h = new THREE.Group(); h.rotation.y = i * PI * 2 / 3 + (j - 3) * .045; const a = mesh(new THREE.CylinderGeometry(.045, .03, 7, 6), m, 4.4, -.25, 0); a.rotation.z = PI / 2 - .05; h.add(a); b.add(h); } g.add(b); return b; }); let v = 0, on = 0;
  return { g, brushes: br, act: { k: 'clean', on: false, set(o) { this.on = o; on = o ? 1 : 0; } }, tick(dt) { v += (on * 9 - v) * (1 - Math.exp(-dt * 3)); br[0].rotation.y += v * dt; br[1].rotation.y -= v * dt; }, spots: [{ t: 0, at: [0, 7.7, 5.6], n: [0, 1, .2] }, { t: 1, at: [0, 4.2, 16.8], n: [0, 0, 1] }, { t: 2, at: [-11.2, 1, 12], n: [-.4, .2, .9] }] };
}
const wh2 = () => P(0xe9eaec, { roughness: .35, clearcoat: .3 }, 'white');
function mixer() {
  const g = new THREE.Group(), red = P(0xa80a14, { metalness: .85, roughness: .26, clearcoat: .6 }, 'red'), clear = P(0xffffff, { roughness: .04, transparent: true, opacity: .22, clearcoat: 1, side: THREE.DoubleSide }, 'glass'), sv = steel(0xcfd2d8, .2), blk = P(0x0f0f12, { roughness: .3 }, 'shell');
  g.add(mesh(lathe([[0, .9], [4.4, .9], [4.75, 1.2], [5.25, 10.2], [5.35, 10.8], [5.2, 10.8], [5.1, 10.2], [4.6, 1.4], [0, 1.1]]), clear)); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; g.add(cyl(.75, .85, 1, M(0x8d9096, { roughness: .6 }), 4 * cos(a), .5, 4 * sin(a), 24)); }
  g.add(mesh(lathe([[5.1, 10.5], [5.65, 10.6], [5.7, 11.8], [5.4, 12.4], [5.0, 12.5], [0, 12.5]]), P(0x9fa3aa, { roughness: .15, transparent: true, opacity: .55, clearcoat: 1 }, 'glass'))); g.add(mesh(lathe([[5.0, 12.4], [5.25, 12.5], [5.3, 14.6], [5.1, 14.8]]), sv));
  const pts = []; for (let i = 0; i < 360; i++) { const a = i / 360 * PI * 2, r = 5.12 - .09 * (.5 - .5 * cos(a * 60)); pts.push(new THREE.Vector2(r * cos(a), r * sin(a))); } const mo = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: 8.0, bevelEnabled: true, bevelSize: .12, bevelThickness: .15, bevelSegments: 3 }); mo.rotateX(-PI / 2); g.add(mesh(smooth(mo, .5), red, 0, 14.8, 0)); g.add(mesh(lathe([[5.2, 22.9], [5.25, 23.05], [5.2, 23.5], [4.8, 23.9], [4.1, 24.0]]), blk)); g.add(mesh(lathe([[4.3, 23.9], [4.2, 24.35], [3.6, 24.9], [2, 25.2], [0, 25.3]]), red));
  const bl = new THREE.Group(); g.add(bl); bl.add(cyl(.55, .6, 10.5, M(0x1a1a1d, { roughness: .4 }), 0, 6.6, 0, 32), cyl(1.1, 1.3, 1, M(0x1a1a1d, { roughness: .4 }), 0, 1.8, 0, 32)); const st = steel(0xe0e2e6, .15); for (const [y, r, t] of [[2.6, 0, .18], [6.6, PI / 2, -.18]]) for (const s of [0, PI]) { const sh = new THREE.Shape(); sh.moveTo(0, -.5); sh.quadraticCurveTo(2.6, -.9, 3.9, .5); sh.quadraticCurveTo(2.2, .55, 0, .55); const q = new THREE.ExtrudeGeometry(sh, { depth: .08, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 1 }); q.rotateX(-PI / 2 + t); const b = mesh(smooth(q, .4), st, 0, y, 0); b.rotation.y = r + s; bl.add(b); }
  const l = decal(5.2, '#ffffff', '#ffffff'); { const q = l.geometry = new THREE.PlaneGeometry(5.2, 1.625, 24, 1), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i) / 5.16; p.setXYZ(i, 5.28 * sin(a), p.getY(i), 5.28 * cos(a)); } q.computeVertexNormals(); } l.position.y = 19; g.add(l); let v = 0, on = 0;
  return { g, act: { k: 'blend', on: false, set(o) { this.on = o; on = o ? 1 : 0; } }, tick(dt) { v += (on * 26 - v) * (1 - Math.exp(-dt * 3)); bl.rotation.y += v * dt; }, spots: [{ t: 5, at: [3.1, 23.5, 4.2], n: [.35, 0, .94] }, { t: 7, at: [2, 6.6, 4.4], n: [.4, 0, 1] }, { t: 6, at: [0, 25.3, 0], n: [0, 1, .2] }, { t: 9, at: [3.4, .6, 3.4], n: [.7, 0, .7] }] };
}
const HOME = { 83: mixer, 85: () => robot(true), 86: () => robot(false), 97: () => purifier(17, 23), 98: () => purifier(21.3, 28.2, true), 99: () => bin(32.8), 100: () => bin(42.8), 101: () => bin(49.8) };

/** The model for a catalogue entry: { g: group, act?, tick?, colors?, spots } */
export function model(p) {
  const r = (['vidaa', 'android', 'led'].includes(p.cat) ? tv : p.cat === 'tablet' ? tablet : WATCH[p.id] || AUDIO[p.id] || HOME[p.id])(p);
  if (r.wear) { const b = new THREE.Box3().setFromObject(r.g); r.g.children[0].position.y = -b.min.y; r.spots.forEach(s => { s.at[1] -= b.min.y; }); r.g.children[0].position.z = 0; }
  const seen = new Set(); r.g.traverse(({ material: m }) => { if (!m || seen.has(m) || /screen|glow|flame|decal/.test(m.name)) return; seen.add(m); const c = m.color, l = .010; if (m.metalness < .5 && max(c.r, c.g, c.b) < .05) c.setRGB(c.r + l, c.g + l, c.b + l); }); // black plastic is never pure black
  return r;
}
