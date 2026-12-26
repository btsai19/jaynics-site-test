// Shared by the 3D products: a drawing used as a texture, and the brand on it.
import * as THREE from 'three';

export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.redraw = (...a) => { g.clearRect(0, 0, w, h); draw(g, w, h, ...a); t.needsUpdate = true; };
  t.redraw(); return t;
}
const FONT = '"Archivo","Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif';
export function fitText(g, text, x, y, maxW, size, { weight = 750, align = 'center', stretch = 'expanded' } = {}) {
  g.textAlign = align; g.textBaseline = 'middle';
  if ('fontStretch' in g) g.fontStretch = stretch;
  const set = s => { g.font = `${weight} ${s}px ${FONT}`; if ('letterSpacing' in g) g.letterSpacing = `${(-s * .035).toFixed(1)}px`; };
  set(size); const w = g.measureText(text).width;
  if (w > maxW) { size *= maxW / w; set(size); }
  g.fillText(text, x, y); return size;
}

/* A brand on a product: the visitor's name as text, or the real Jaynics logo while the name box is empty.
   The logo's outlines are read from the page header, so there is one copy of them. */
let _logo;
const logo = () => _logo ??= (() => { const svg = document.querySelector('.logo svg'), p = [...svg.querySelectorAll('path')], b = svg.getBBox(); return { red: new Path2D(p[0].getAttribute('d')), dark: new Path2D(p[1].getAttribute('d')), x: b.x, y: b.y, w: b.width, h: b.height }; })();
export function brandText(g, name, x, y, maxW, size, { dark = '#0b0b0c', red = '#e60012', tall = 1.55, ...font } = {}) {
  if (name) { g.fillStyle = dark; return fitText(g, name, x, y, maxW, size, font); }
  const l = logo(), k = Math.min(maxW / l.w, size * tall / l.h);
  g.save(); g.translate(x - l.w * k / 2, y - l.h * k / 2); g.scale(k, k); g.translate(-l.x, -l.y); g.fillStyle = red; g.fill(l.red, 'evenodd'); g.fillStyle = dark; g.fill(l.dark, 'evenodd'); g.restore();
}
