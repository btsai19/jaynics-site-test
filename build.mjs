// node build.mjs → site/ (upload this folder). Add --link to also write link/, the version for the private preview link.
import { build } from 'esbuild'; import fs from 'node:fs'; import path from 'node:path';
const R = import.meta.dirname, S = path.join(R, 'src'), O = path.join(R, 'site');
await build({ entryPoints: [S + '/app.js'], bundle: true, minify: true, format: 'iife', target: 'es2021', outfile: O + '/app.js', legalComments: 'none' });
const html = fs.readFileSync(S + '/index.html', 'utf8').replaceAll('{{LOGO}}', fs.readFileSync(S + '/logo.svg', 'utf8')), css = fs.readFileSync(S + '/style.css', 'utf8');
fs.writeFileSync(O + '/index.html', html); fs.writeFileSync(O + '/logo.svg', fs.readFileSync(S + '/logo.svg', 'utf8').replaceAll('currentColor', '#0b0b0c')); fs.writeFileSync(O + '/style.css', css);
if (process.argv.includes('--link')) { // link/: the same site for the private preview link, with all pictures packed into a few files
  const about = 'A company website for an electronics supplier. Scrolling takes a 3D TV apart, grows it through its sizes and moves on to tablets, watches, speakers and home appliances; then products stand in dramatic places such as a volcano or the moon; below are a searchable catalogue, a 3D page for every product that you can turn, a comparison and a quote form. White page, black type, red accents. English, Traditional Chinese and German.';
  const pack = '<script>window.__IMG={}</script>\n<script src="app.js" defer>', keep = fs.readFileSync(S + '/keep-fields.html', 'utf8').trim();
  const L = path.join(R, 'link'); fs.mkdirSync(L, { recursive: true }); for (const f of ['app.js', 'style.css', 'logo.svg', 'fonts']) fs.cpSync(path.join(O, f), path.join(L, f), { recursive: true });
  const ls = d => fs.readdirSync(path.join(O, 'img', d)).filter(f => f.endsWith('.webp')).map(f => d + f), photos = ls('').filter(f => /^\d+-(\d+|m|r)\.webp$/.test(f)).sort((a, b) => a.split('-')[1].localeCompare(b.split('-')[1])); // first photo of every product comes first
  const size = Math.ceil(photos.length / 5), files = [ls('3d/'), ...Array.from({ length: 5 }, (_, i) => photos.slice(i * size, (i + 1) * size)), ls('scene/').filter(f => /[a-z]z\.|-q\.|-t\./.test(f)), ls('scene/').filter(f => /-l\./.test(f))], N = files.length, swap = "document.querySelectorAll('img').forEach(i=>{const k=(i.getAttribute('src')||'').match(/^img\\/(.+)\\.webp$/);if(k&&__IMG[k[1]])i.src=__IMG[k[1]]});";
  files.forEach((list, i) => fs.writeFileSync(path.join(L, `photos-${i + 1}.js`), 'window.__IMG=Object.assign(window.__IMG||{},' + JSON.stringify(Object.fromEntries(list.map(f => [f.slice(0, -5), 'data:image/webp;base64,' + fs.readFileSync(path.join(O, 'img', f)).toString('base64')]))) + ');' + swap));
  fs.writeFileSync(path.join(L, 'index.html'), html.replace('</title>', () => `</title>\n<meta name="claude:search" content="${about}">`).replace('<script src="app.js" defer>', () => pack).replace('</body>', () => [...Array(N)].map((_, i) => `<script src="photos-${i + 1}.js" defer></script>\n`).join('') + keep + '\n</body>'));
}
console.log('app.js', (fs.statSync(O + '/app.js').size / 1e3).toFixed(0) + ' KB');
