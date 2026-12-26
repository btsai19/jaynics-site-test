// The opening film. Every product is a photo-like picture rendered beforehand (site/img/film); scrolling plays the pictures one after the other.
// Live on top of them: what the first TV shows, and the visitor's brand on the TV and on the carton.
import SHOTS from './film.json';
export const SIZES = [18.5, 21.5, 24, 25, 32, 40, 43, 50, 55, 58, 65, 70, 75, 82];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k, ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const along = (K, x) => { if (x <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (x <= K[i][0]) return mix(K[i - 1][1], K[i][1], (x - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K.at(-1)[1]; };
const R = 9 / 16; // every picture is 16:9
const PICS = ['dawn', 'sun', 'pines']; // what is on TV
/* how the scroll position runs through the shot in which the TV comes apart: it lingers on every part */
const OPEN = [[1.2, 0], [2, .14], [2.08, .25], [2.13, .295], [2.17, .325], [2.225, .355], [2.285, .415], [2.345, .445], [2.425, .645], [2.47, .675], [2.54, .715], [2.595, .745], [2.665, .785], [2.715, .815], [2.8, .97], [2.87, 1], [3, 1]];
/* on narrow screens a shot is not shown whole: [moment, middle x, middle y, how much of its width counts] */
const TALL = {
  open: [[0, .5, .5, .9], [.07, .5, .5, .9], [.1, .49, .5, .6], [.14, .49, .46, .54], [.26, .49, .42, .66], [.33, .56, .5, .8], [.36, .57, .5, .8], [.42, .42, .5, .52], [.45, .42, .5, .52], [.52, .5, .46, .8], [.6, .56, .5, .66], [.645, .5, .5, .54], [.675, .5, .5, .54], [.72, .42, .5, .5], [.745, .42, .5, .5], [.785, .5, .5, .54], [.815, .5, .5, .54], [.875, .5, .46, .84], [.95, .5, .5, .7], [1, .5, .5, .56]],
  tab: [[0, .38, .5, .66], [1, .42, .5, .84]], wat: [[0, .4, .5, .62], [1, .36, .5, .66]], aud: [[0, .4, .52, .84], [1, .4, .52, .84]], hom: [[0, .34, .5, .7], [1, .4, .55, .84]],
  brand: [[0, .5, .6, .52], [.42, .5, .6, .54], [1, .5, .5, .66]], pack: [[0, .5, .6, .46], [.5, .5, .58, .56], [1, .5, .6, .56]], line: [[0, .46, .58, .58], [1, .48, .58, .62]], load: [[0, .5, .58, .8], [1, .5, .6, .84]],
};

/* the same for wide screens, with the height as a fourth number; shots that are not listed fill the window */
const WIDE = {
  open: [[0, .5, .5, 1, .82], [.05, .5, .55, .84, .96], [.09, .5, .52, .62, .72], [.14, .49, .47, .58, .66], [.26, .48, .40, .7, .64], [.32, .48, .46, .92, .84], [.36, .5, .5, 1, .72], [.42, .5, .5, 1, .55], [.45, .5, .5, 1, .55], [.52, .5, .45, .84, .8], [.6, .5, .48, .8, .72], [.645, .5, .5, 1, .55], [.815, .5, .5, 1, .55], [.875, .5, .47, .9, .82], [.95, .5, .47, .64, .72], [1, .5, .5, 1, .55]],
  tab: [[0, .36, .5, .74, .8], [1, .355, .5, .74, .8]], wat: [[0, .5, .5, .74, .86], [.5, .41, .48, .84, .9], [1, .33, .48, .7, .86]], aud: [[0, .38, .56, .76, .7], [1, .36, .56, .72, .7]], hom: [[0, .42, .5, .84, .86], [.6, .5, .56, .98, .86], [1, .36, .55, .74, .8]],
  brand: [[0, .5, .6, .7, .68], [.4, .5, .6, .7, .68], [.75, .5, .62, 1, .5], [1, .5, .56, 1, .5]], pack: [[0, .5, .58, .6, .84], [.4, .5, .58, .6, .8], [1, .5, .6, .6, .8]], line: [[0, .5, .62, 1, .5], [1, .5, .62, 1, .5]], load: [[0, .5, .6, .9, .86], [1, .5, .58, .9, .86]],
};

export function createFilm(canvas, { reduced = false, logo }) {
  const g = canvas.getContext('2d', { alpha: false }); if (!g) throw new Error('no canvas');
  let w = 1, h = 1, dpr = 1, rooms = null, tall = false, side = false, brand = '', ready = 0, on = reduced ? 1 : 0, clock = 0, dirty = true, was = '';
  const small = Math.min(innerWidth, innerHeight) < 620, dir = small ? 'film/s' : 'film';
  const url = k => window.__IMG?.['film/' + k] || `img/${dir}/${k}.webp`;
  const pack = !!window.__IMG;
  /* ---------- pictures: fetched in a useful order, unpacked only around the place where you are ---------- */
  const files = new Map(), maps = new Map(), queue = []; let busy = 0, lack = true; const born = performance.now();
  const blob = async k => { if (pack && !window.__IMG['film/' + k]) throw new Error('not here yet'); const u = url(k); if (u.startsWith('data:')) { const s = atob(u.slice(u.indexOf(',') + 1)), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return new Blob([a], { type: 'image/webp' }); } const r = await fetch(u); if (!r.ok) throw new Error(r.status); return r.blob(); };
  function pump() { while (busy < (performance.now() - born < 4000 ? 3 : 6) && queue.length) { const k = queue.shift(); if (files.has(k)) continue; busy++; files.set(k, null); blob(k).then(b => { files.set(k, b); if (lack) dirty = true; }, () => { files.delete(k); }).finally(() => { busy--; pump(); }); } }
  const name = (s, i) => `${s}-${String(i).padStart(3, '0')}`;
  const order = Object.keys(SHOTS); // as they come in the page
  function plan(now) { // first a rough version of everything near, then the pictures in between
    const at = Math.max(0, order.indexOf(now)), near = [...order.slice(at, at + 2), ...(at ? [order[at - 1]] : []), ...order.slice(at + 2), ...order.slice(0, Math.max(0, at - 1))], seen = new Set(), out = [], put = (s, i) => { const k = name(s, i); if (!seen.has(k)) { seen.add(k); if (!files.has(k)) out.push(k); } };
    for (const [list, steps] of [[near.slice(0, 2), [8, 4]], [near.slice(0, 1), [2, 1]], [near.slice(1), [8]], [near.slice(1, 3), [4, 2, 1]], [near.slice(3), [4, 2, 1]]]) for (const st of steps) for (const s of list) { const n = SHOTS[s].n; for (let i = 0; i < n; i += st) put(s, i); put(s, n - 1); }
    queue.length = 0; queue.push(...out); pump();
  }
  function get(k) { // the unpacked picture, or nothing yet
    const m = maps.get(k); if (m) { m.t = performance.now(); return m.im; }
    const b = files.get(k); if (!b) return null;
    const e = { t: performance.now(), im: null }; maps.set(k, e); createImageBitmap(b).then(im => { if (maps.get(k) !== e) { im.close(); return; } e.im = im; if (lack) dirty = true; }, () => maps.delete(k));
    if (maps.size > (small ? 26 : 34)) { const [ok, o] = [...maps].filter(([, x]) => x.im && x !== e).sort((x, y) => x[1].t - y[1].t)[0] || []; if (o && performance.now() - o.t > 300) { maps.delete(ok); o.im.close(); } }
    return null;
  }
  let shown = {}; // the last picture drawn of each shot, kept until a better one is there
  function pick(s, u) {
    const n = SHOTS[s].n, i = Math.round(clamp(u) * (n - 1)); if (!maps.get(name(s, i))?.im) lack = true; for (let d = 0; d < n; d++) for (const j of d ? [i - d, i + d] : [i]) if (j >= 0 && j < n && files.get(name(s, j))) { const im = get(name(s, j)); if (im) { shown[s] = j; for (const x of [j + 1, j + 2, j - 1]) if (x >= 0 && x < n) get(name(s, x)); return [im, j]; } if (d === 0) { const p = shown[s] !== undefined && maps.get(name(s, shown[s]))?.im; if (p) return [p, shown[s]]; } }
    return null;
  }
  /* ---------- single pictures ---------- */
  const single = {}; const one = k => { if (single[k]) return single[k].im; const e = single[k] = { im: null }; blob(k).then(b => createImageBitmap(b)).then(im => { e.im = im; dirty = true; }, () => { setTimeout(() => delete single[k], 2000); }); return null; };
  /* ---------- the visitor's name, or the Jaynics logo, as a picture ---------- */
  let white, ink; const FONT = '"Archivo","Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif';
  const svg = {}; for (const [k, c] of [['white', '#fff'], ['ink', '#15110f']]) { const im = new Image(); im.onload = () => { sign(); }; im.src = 'data:image/svg+xml,' + encodeURIComponent(logo.replace(/currentColor/g, c).replace('<svg', '<svg width="1200" height="372"')); svg[k] = im; }
  function sign() { const mk = (k, c) => { const e = document.createElement('canvas'); e.width = 1200; e.height = 372; const x = e.getContext('2d'); if (!brand) { if (svg[k].complete && svg[k].naturalWidth) x.drawImage(svg[k], 0, 0, 1200, 372); return e; } let s = 300; x.font = `700 ${s}px ${FONT}`; s = Math.min(s, s * 1160 / x.measureText(brand).width); x.font = `700 ${s}px ${FONT}`; x.fillStyle = c; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(brand, 600, 196); return e; }; white = mk('white', '#fff'); ink = mk('ink', '#15110f'); dirty = true; }
  /* ---------- where a picture goes ---------- */
  const cover = () => { const S = Math.max(w, h / R); return { x: (w - S) / 2, y: (h - S * R) / 2, S }; };
  const box = (room, [cx, cy, part, high = part * .8]) => { const [bx, by, bw, bh] = room, S = Math.min(bw / part, bh / (high * R)); return { x: bx + bw / 2 - cx * S, y: by + bh / 2 - cy * S * R, S }; };
  const place = (s, u, room) => { const K = (tall || side ? TALL : WIDE)[s]; return K ? box(room, K[0].slice(1).map((_, j) => along(K.map(k => [k[0], k[j + 1]]), u))) : cover(); };
  function paint(im, p, a = 1) { if (a <= .004) return; g.globalAlpha = a; g.drawImage(im, p.x, p.y, p.S, p.S * R); g.globalAlpha = 1; }
  function feather(p, sides) { // where a picture ends inside the window it melts into the white page
    const e = Math.min(70, w * .09), T = [[p.x, 0, 1, 0], [p.x + p.S, 0, -1, 0], [p.y, 1, 0, 1], [p.y + p.S * R, 1, 0, -1]]; for (const [v, vert, dx, dy] of T) { if (sides && vert) continue; if (v < 1 && (dx > 0 || dy > 0)) continue; if (dx < 0 && v > w - 1) continue; if (dy < 0 && v > h - 1) continue; const q = vert ? g.createLinearGradient(0, v, 0, v + dy * e) : g.createLinearGradient(v, 0, v + dx * e, 0); q.addColorStop(0, '#fff'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; vert ? g.fillRect(0, dy > 0 ? v - 1 : v - e, w, e + 1) : g.fillRect(dx > 0 ? v - 1 : v - e, 0, e + 1, h); }
  }
  /* a flat picture on a surface seen at an angle */
  function homography(q) { // unit square → the four corners (left top, right top, right bottom, left bottom)
    const [x0, y0, x1, y1, x2, y2, x3, y3] = q, dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3, d = dx1 * dy2 - dx2 * dy1, a = (sx * dy2 - dx2 * sy) / d, b = (dx1 * sy - sx * dy1) / d;
    return (u, v) => { const k = 1 / (a * u + b * v + 1); return [((x1 - x0 + a * x1) * u + (x3 - x0 + b * x3) * v + x0) * k, ((y1 - y0 + a * y1) * u + (y3 - y0 + b * y3) * v + y0) * k]; };
  }
  function stick(im, H, u0, v0, u1, v1, n = 14) { const W = im.width, Z = im.height; for (let i = 0; i < n; i++) { const a = mix(u0, u1, i / n), b = mix(u0, u1, (i + 1) / n), A = H(a, v0), B = H(b, v0), C = H(a, v1), sw = W / n; g.save(); g.transform((B[0] - A[0]) / sw, (B[1] - A[1]) / sw, (C[0] - A[0]) / Z, (C[1] - A[1]) / Z, A[0], A[1]); g.drawImage(im, i * sw, 0, sw, Z, 0, 0, sw + 1.2, Z); g.restore(); } }
  const toScreen = (q, p) => q.map((v, i) => i % 2 ? p.y + v * p.S * R : p.x + v * p.S);
  /* what is on TV: landscapes that drift slowly and change; brightness 0..1 for switching on */
  const show = { i: 0, k: 0 };
  function tele(r, a, T) { // r: x y w h on the screen; by the time the TV comes apart it shows exactly the picture that is in the film
    const put = (k, al) => { const im = one('tv-' + k); if (!im) return false; g.globalAlpha = al * a; g.drawImage(im, r[0], r[1], r[2], r[3]); g.globalAlpha = 1; return true; };
    const nx = (show.i + 1) % PICS.length; const back = show.i || show.k > 0 ? ss(.08, .5, T) : 0; put(PICS[show.i], 1, clock); if (show.k > 0) put(PICS[nx], ss(0, 1, show.k), clock); if (back > 0) { put(PICS[0], back, clock); if (back === 1) show.i = show.k = show.t = 0; }
    if (on < 1) { g.globalAlpha = (1 - on) * a; g.fillStyle = '#050506'; g.fillRect(r[0], r[1], r[2], r[3]); g.globalAlpha = 1; }
  }
  function shade(r, a) { const q = g.createLinearGradient(0, r[1] + r[3] * .42, 0, r[1] + r[3]); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,.55)'); g.globalAlpha = a; g.fillStyle = q; g.fillRect(r[0], r[1], r[2], r[3]); g.globalAlpha = 1; }

  function hero(T) {
    const u = ss(.12, .97, T), S = pick('dive', u); if (!S) return; const [im, j] = S, q = SHOTS.dive.q[j] || SHOTS.dive.q[0], B = [.247, .355, .506, .61]; // where the TV and its soundbar are in the first picture
    const [bx, by, bw, bh] = rooms[0], S0 = Math.min(bw * (tall ? .94 : 1) / B[2], bh / (B[3] * R)), p0 = { x: bx + bw / 2 - (B[0] + B[2] / 2) * S0, y: by + bh / 2 - (B[1] + B[3] / 2) * S0 * R };
    const e = SHOTS.dive.q.findLast(Boolean), S1 = Math.max(w / (e[2] - e[0]), h / ((e[5] - e[1]) * R)) * 1.01, p1 = { x: w / 2 - (e[0] + e[2]) / 2 * S1, y: h / 2 - (e[1] + e[5]) / 2 * S1 * R };
    const k = ss(.10, .97, T), size = S0 * (S1 / S0) ** k, c0 = [(q[0] + q[2]) / 2, (q[1] + q[5]) / 2], s0 = [p0.x + c0[0] * S0, p0.y + c0[1] * S0 * R], f = k, cx = mix(s0[0], w / 2, f), cy = mix(s0[1], h / 2, f), p = { S: size, x: cx - c0[0] * size, y: cy - c0[1] * size * R };
    const full = ss(.66, .98, q[2] - q[0]); if (full > 0) { const S2 = mix(size, Math.max(size, w, h / R), full); p.x += (size - S2) * .5; p.y += (size - S2) * R * .5; p.S = S2; p.x += (clamp(p.x, w - S2, 0) - p.x) * full; p.y += (clamp(p.y, h - S2 * R, 0) - p.y) * full; } // once the picture on the TV fills the frame, it fills the window
    p.y += Math.max(0, h - p.y - p.S * R) * ss(.08, .4, T); // the feet leave through the bottom of the window
    paint(im, p); feather(p, true); const s = toScreen(q, p), r = [s[0] - .5, s[1] - .5, s[2] - s[0] + 1, s[5] - s[1] + 1]; tele(r, 1, T); sign2(r, on); bezel(homography(s), 1); last = { r };
  }
  function sign2(r, a) { shade(r, .8 * a); const lw = Math.min(r[2] * .34, w * .78), lh = lw * .31; g.globalAlpha = a; if (white) g.drawImage(white, r[0] + (r[2] - lw) / 2, r[1] + r[3] * .72 - lh / 2, lw, lh); g.globalAlpha = 1; }
  function opened(T, a) {
    const u = along(OPEN, T), S = pick('open', u); if (!S) return; const [im, j] = S, v = j / (SHOTS.open.n - 1), room = rooms[1]; let p = place('open', v, room); const q = SHOTS.open.q[j];
    if (v < .16 && q) { // from the full window back to a TV that stands in the room
      const S1 = Math.max(w / (q[2] - q[0]), h / ((q[5] - q[1]) * R)) * 1.01, k = 1 - ss(1.2, 1.62, T); if (k > 0) { const c = [(q[0] + q[2]) / 2, (q[1] + q[5]) / 2], size = p.S * (S1 / p.S) ** k, cx = mix(p.x + c[0] * p.S, w / 2, k), cy = mix(p.y + c[1] * p.S * R, h / 2, k); p = { S: size, x: cx - c[0] * size, y: cy - c[1] * size * R }; } }
    paint(im, p, a); feather(p); if (!q) return; const s = toScreen(q, p), live = 1 - ss(1.2, 1.5, T), H = homography(s);
    if (live > 0) tele([s[0] - .5, s[1] - .5, s[2] - s[0] + 1, s[5] - s[1] + 1], live, T);
    const l = 1 - ss(1.55, 1.85, T); if (l > 0 && a > .9) { const r = [s[0], s[1], s[2] - s[0], s[5] - s[1]]; if (live > 0) sign2(r, l); else if (white) { g.globalAlpha = l; stick(white, H, .33, .72 - .094, .67, .72 + .094); g.globalAlpha = 1; } }
    if (v < .13 || v > .955) bezel(H, a); // only while frame and picture are together
  }
  function bezel(H, a) { // the visitor's name in place of the small Jaynics logo on the frame
    if (!brand || !white) return; g.save(); g.globalAlpha = a; const A = H(.484, 1.0003), C = H(.516, 1.0003), D = H(.516, 1.0162), E = H(.484, 1.0162); g.fillStyle = '#030304'; g.beginPath(); g.moveTo(...A); g.lineTo(...C); g.lineTo(...D); g.lineTo(...E); g.fill(); g.globalAlpha = a * .82; stick(white, H, .4833, .9990, .5167, .9990 + .0184, 4); g.restore();
  }
  function room(sz, a) { // the same TV in every size on a real wall
    const im = one('room'), tv = one('cut'); if (!im) return; const cx = .5, cy = .3986, cm = .0020028, [bx, by, bw, bh] = rooms[2], big = .3665, end = .955; // the 82 inch TV takes 36.65 % of the width; the floor ends just above the words
    let S = Math.max(bw, bh / (end * R)); if (tall || side) S = Math.min(S, bw * .96 / big); const p = { S, x: bx + bw / 2 - cx * S, y: by + bh - Math.min(end, 1) * S * R }; if (side) { p.S = Math.min(bw * .96 / big, bh / (.67 * R)); p.x = bx + bw / 2 - cx * p.S; p.y = by + bh - .93 * p.S * R; }
    g.globalAlpha = a; g.drawImage(im, p.x, p.y, p.S, p.S * R); g.globalAlpha = 1; if (tall || side) feather(p); if (!tv) return;
    const W = sz * 2.54 * .8716 * 1.013 * cm * p.S, Z = W * tv.height / tv.width, x = p.x + cx * p.S - W / 2, y = p.y + cy * p.S * R - Z / 2; g.save(); g.globalAlpha = a; g.shadowColor = 'rgba(40,30,20,.55)'; g.shadowBlur = W * .05 * dpr; g.shadowOffsetX = W * .012 * dpr; g.shadowOffsetY = W * .022 * dpr; g.drawImage(tv, x, y, W, Z); g.restore();
  }
  function plainShot(s, u, a, r) { const S = pick(s, u); if (!S) return; const p = place(s, u, rooms[r]); paint(S[0], p, a); feather(p); if (s === 'brand' && SHOTS.brand.q[S[1]]) bezel(homography(toScreen(SHOTS.brand.q[S[1]], p)), a); if (s === 'pack' && ink && SHOTS.pack.q[S[1]]) { const q = SHOTS.pack.q[S[1]]; g.save(); g.globalAlpha = a * .9; g.globalCompositeOperation = 'multiply'; stick(ink, homography(toScreen(q, p)), .225, .27, .775, .27 + .55 * .31 * 134 / 82); g.restore(); } }

  // as sharp as the screen allows while the picture stands still; while it moves no finer than the pictures themselves, which is far less work
  let calm = 0, sharp = null; const grain = s => { if (sharp === s) return; sharp = s; const full = Math.min(devicePixelRatio || 1, 2); dpr = s ? full : Math.min(full, Math.max(1, Math.sqrt(1.9e6 / (w * h)))); const W = Math.round(w * dpr), H = Math.round(h * dpr); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; dirty = true; } };
  const resize = () => { w = canvas.clientWidth || innerWidth; h = canvas.clientHeight || innerHeight; sharp = null; grain(true); tall = w < h && w <= 1100; side = !tall && h <= 520; dirty = true; }; // same rules as in style.css
  resize(); addEventListener('resize', resize);

  let last = null, size = SIZES[0], seg = 0, planned = '', late = 0; const TOTAL = Object.values(SHOTS).reduce((a, s) => a + s.n, 0);
  const api = {
    fit(r) { rooms = r; dirty = true; }, setBrand(v) { brand = (v || '').trim(); sign(); }, powerOn() { ready = 1; dirty = true; }, get files() { return [...files.values()].filter(Boolean).length; },
    frame(T, dt) {
      if (T > 4 && T < 5) { const n = SIZES.length - 1, q = clamp((T - 4.04) / .84) * n, i = Math.floor(q); size = mix(SIZES[i], SIZES[Math.min(i + 1, n)], ss(.35, .95, q - i)); } else size = T <= 4 ? SIZES[0] : SIZES.at(-1); seg = clamp((T - 2.13) / .125, 0, 6); const info = { sz: size, seg };
      const p = clamp(T - 8) * 6, r = clamp(T - 6) * 4, at = T < 1.2 ? 'dive' : T < 3.6 ? 'open' : T < 7.5 ? ['tab', 'wat', 'aud', 'hom'][clamp(Math.floor(r), 0, 3)] : ['brand', 'brand', 'pack', 'line', 'line', 'load'][clamp(Math.floor(p), 0, 5)]; late += dt; if (at !== planned || (pack && late > .8 && files.size < TOTAL)) { late = 0; planned = at; plan(at); } // in the preview link the pictures arrive in a few big files
      if (!rooms) return info;
      let screen = false; // only what is on the first TV changes
      if (T < 1.6) { if (ready && on < 1) { on = Math.min(1, on + dt / 1.1); screen = true; } if (!reduced) { const idle = T < .004; if (idle || show.k > 0) { show.t = (show.t || 0) + (idle ? dt : 0); if (show.k > 0 || (show.t > 5 && single['tv-' + PICS[(show.i + 1) % PICS.length]]?.im)) { screen = true; show.k += dt / 1.2; if (show.k >= 1) { show.k = 0; show.t = 0; show.i = (show.i + 1) % PICS.length; } } } } if (T < .5) for (const k of PICS) one('tv-' + k); }
      if (T > 1.6) { one('room'); one('cut'); }
      const key = T.toFixed(5), moved = key !== was; calm = moved ? 0 : calm + dt; if (moved && was !== '') grain(false); else if (calm > .14) grain(true);
      if (!moved && !dirty) { if (screen && last) { g.setTransform(dpr, 0, 0, dpr, 0, 0); g.imageSmoothingQuality = show.k > 0 ? 'low' : 'medium'; tele(last.r, 1, T); sign2(last.r, on); } return info; } was = key; dirty = false; lack = false; last = null;
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.globalAlpha = 1; g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.imageSmoothingQuality = sharp ? 'high' : 'medium';
      if (T < 1.2) hero(T); else if (T < 3.62) opened(T, 1 - ss(3.2, 3.6, T));
      if (T > 3.45 && T < 5.62) room(size, ss(3.45, 3.85, T) * (1 - ss(5.15, 5.6, T)));
      if (T > 5.45 && T < 7.62) { const L = ['tab', 'wat', 'aud', 'hom'], i = clamp(Math.floor(r), 0, 3), f = r - i, a = ss(5.45, 5.85, T) * (1 - ss(7.2, 7.6, T)), d = i < 3 ? ss(.84, 1, f) : 0; const S = f * .86 + .14 * (i > 0); plainShot(L[i], S, a, 3); if (d > 0) plainShot(L[i + 1], .14 * d, d, 3); }
      if (T > 7.45) { const a = ss(7.45, 7.85, T), D = [['brand', 0, 2], ['pack', 2, 3], ['line', 3, 5], ['load', 5, 6]], i = D.findIndex(x => p < x[2]), [s, a0, a1] = D[i < 0 ? 3 : i], f = clamp((p - a0) / (a1 - a0)), nx = D[(i < 0 ? 3 : i) + 1], d = nx ? ss(a1 - .14, a1, p) : 0; plainShot(s, f, a, 4); if (d > 0) plainShot(nx[0], 0, d, 4); }
      return info;
    },
  };
  return api;
}
