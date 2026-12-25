// node build.mjs → site/ (upload this folder) and jaynics-preview.html (everything in one file)
import { build } from 'esbuild'; import fs from 'node:fs'; import path from 'node:path';
const R = import.meta.dirname, S = path.join(R, 'src'), O = path.join(R, 'site');
await build({ entryPoints: [S + '/app.js'], bundle: true, minify: true, format: 'iife', target: 'es2021', outfile: O + '/app.js', legalComments: 'none' });
const html = fs.readFileSync(S + '/index.html', 'utf8').replace('{{LOGO}}', fs.readFileSync(S + '/logo.svg', 'utf8')), css = fs.readFileSync(S + '/style.css', 'utf8');
fs.writeFileSync(O + '/index.html', html); fs.writeFileSync(O + '/style.css', css);
const pv = process.argv[2]; if (pv) {
  const b64 = (f, t) => `data:${t};base64,` + fs.readFileSync(f).toString('base64');
  const c = css.replace(/url\((fonts\/[^)]+)\)/g, (_, f) => `url(${b64(path.join(O, f), 'font/woff2')})`);
  const imgs = Object.fromEntries(fs.readdirSync(pv).filter(f => f.endsWith('.webp')).map(f => [f.slice(0, -5), b64(path.join(pv, f), 'image/webp')]));
  const js = fs.readFileSync(O + '/app.js', 'utf8').replace(/<\/script/gi, '<\\/script');
  let h = html.replace('<link rel="stylesheet" href="style.css">', () => `<style>${c}</style>`).replace('<script src="app.js" defer></script>', () => `<script>window.__IMG=${JSON.stringify(imgs)}</script><script>${js}</script>`);
  fs.writeFileSync(path.join(R, 'jaynics-preview.html'), h); console.log('preview', (h.length / 1e6).toFixed(1) + ' MB');
}
console.log('app.js', (fs.statSync(O + '/app.js').size / 1e3).toFixed(0) + ' KB');
