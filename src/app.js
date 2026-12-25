import { createScene, SIZES } from './scene.js';
import { T, spec } from './i18n.js';
import DATA from './products.json';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const el = (t, p = {}, ...k) => { const e = document.createElement(t); for (const [a, v] of Object.entries(p)) a in e && a !== 'list' ? e[a] = v : e.setAttribute(a, v); e.append(...k); return e; };
const src = (id, i) => window.__IMG?.[`${id}-${i}`] || `img/${id}-${i}.webp`;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const GROUP = { tv: ['vidaa', 'android', 'led'], wear: ['watch', 'band'] };
const inCat = (p, c) => c === 'all' || p.cat === c || GROUP[c]?.includes(p.cat);
const N = c => DATA.filter(p => inCat(p, c)).length;
const COUNT = { 'hero.browse': N('all'), 'sizes.p': N('tv'), 'sizes.a': N('tv'), 'range.0.a': N('tablet'), 'range.1.a': N('wear'), 'range.2.a': N('speaker'), 'range.3.a': N('home') };

/* ---------- language ---------- */
let lang = 'en';
const t = (k, v = {}) => { let s = T[lang][k] ?? T.en[k] ?? k; if (k in COUNT) s = s.replace('{n}', COUNT[k]); for (const [a, b] of Object.entries(v)) s = s.replace(`{${a}}`, b); return s; };

$$('[data-steps]').forEach(ul => { const k = ul.dataset.steps; for (let i = 0; i < +ul.dataset.n; i++) ul.append(el('li', {}, el('button', { type: 'button' }, el('i', { 'aria-hidden': 'true' }), el('span', { 'data-t': `${k}.${i}.h` })), el('div', {}, el('p', { 'data-t': `${k}.${i}.p` })))); });
['tablet', 'wear', 'speaker', 'home'].forEach((c, i) => $('#rangeStack').append(el('div', {}, el('h2', { 'data-t': `range.${i}.h` }), el('p', { 'data-t': `range.${i}.p` }), el('a', { className: 'link', href: '#catalogue', 'data-cat': c, 'data-t': `range.${i}.a` }))));

function setLang(l) {
  lang = l; document.documentElement.lang = l === 'zh' ? 'zh-Hant' : l; document.title = t('title'); $('meta[name=description]').content = t('desc');
  $$('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); }); $$('[data-ph]').forEach(e => { e.placeholder = t(e.dataset.ph); });
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l)); $('#shX').setAttribute('aria-label', t('close')); $('#status').textContent = '';
  chips(); list(); basket(); lastSize = 0; if (!$('#brand').value) scene?.setBrand(t('hero.ph'), false); measure();
}
$$('[data-lang]').forEach(b => b.onclick = () => { try { localStorage.jaynicsLang = b.dataset.lang; } catch {} setLang(b.dataset.lang); });

/* ---------- catalogue ---------- */
const CATS = ['all', 'tv', 'vidaa', 'android', 'led', 'tablet', 'watch', 'band', 'speaker', 'home'], picked = new Set();
let cat = 'all', query = '', all = false;
const label = p => p.cat === 'led' || p.size ? p.name : `${p.desc}`, sub = p => p.size ? p.desc : p.name;
function chips() { $('#chips').replaceChildren(...[...CATS, ...(cat === 'wear' ? ['wear'] : [])].map(c => { const b = el('button', { type: 'button', textContent: t('cat.' + c), 'aria-pressed': c === cat }); b.onclick = () => { cat = c; all = false; chips(); list(); }; return b; })); }
function matches() { const q = query.toLowerCase().replace(/["”″]|inch|zoll|吋/g, '').trim().split(/\s+/).filter(Boolean); return DATA.filter(p => { if (!inCat(p, cat)) return false; const h = `${p.name} ${p.desc} ${t('cat.' + p.cat)} ${T.en['cat.' + p.cat]}`.toLowerCase(); return q.every(w => /^\d+([.,]\d+)?$/.test(w) && p.size ? String(p.size).startsWith(w.replace(',', '.')) || (w.length > 2 && h.includes(w)) : h.includes(w)); }); }
function addBtn(p, cls = 'add') { const b = el('button', { type: 'button', className: cls }); const paint = () => { const on = picked.has(p.id); b.textContent = t(on ? 'cat.added' : 'cat.add'); b.setAttribute('aria-pressed', on); }; paint(); b.setAttribute('aria-describedby', 'p' + p.id); b.onclick = () => { picked.has(p.id) ? picked.delete(p.id) : picked.add(p.id); paint(); basket(); }; return b; }
function list() {
  const m = matches(), show = all || m.length <= 24 ? m : m.slice(0, 20);
  $('#grid').replaceChildren(...show.map(p => { const b = el('button', { type: 'button', className: 'tile' }, el('span', { className: 'lit' }, el('img', { src: src(p.id, 0), alt: '', loading: 'lazy', width: 620, height: 620 })), el('strong', { textContent: label(p), id: 'p' + p.id })); b.onclick = () => sheet(p); return el('li', {}, b, el('p', { textContent: sub(p) }), addBtn(p)); }));
  $('#count').textContent = m.length === 1 ? t('cat.count1') : t('cat.count', { n: m.length }); $('#none').hidden = m.length > 0; $('#none span').textContent = t('cat.none', { q: query });
  $('#more').hidden = show.length === m.length; $('#more').textContent = t('cat.more', { n: m.length });
}
$('#q').oninput = e => { query = e.target.value; all = false; list(); }; $('#more').onclick = () => { all = true; list(); };
document.addEventListener('click', e => { const a = e.target.closest('[data-cat]'); if (a) { cat = a.dataset.cat; query = $('#q').value = ''; all = false; chips(); list(); } });

/* ---------- spec sheet ---------- */
const dlg = $('#sheet');
function sheet(p) {
  $('#shName').textContent = label(p); $('#shDesc').textContent = sub(p);
  const pic = i => { $('#shImg').src = src(p.id, i); $('#shImg').alt = label(p); [...$('#shThumbs').children].forEach((b, j) => b.setAttribute('aria-pressed', i === j)); };
  $('#shThumbs').replaceChildren(...(p.n > 1 ? [...Array(p.n)].map((_, i) => { const b = el('button', { type: 'button', 'aria-label': `${i + 1} / ${p.n}` }, el('img', { src: src(p.id, i), alt: '' })); b.onclick = () => pic(i); return b; }) : [])); pic(0);
  const add = addBtn(p, 'btn'); add.id = 'shAdd'; $('#shAdd').replaceWith(add); add.addEventListener('click', list);
  $('#shSpecs').replaceChildren(...p.secs.flatMap(([h, rows]) => { const kv = rows.filter(Array.isArray), li = rows.filter(r => !Array.isArray(r)), out = [el('h4', { textContent: spec(h, lang) })]; if (li.length) out.push(el('ul', {}, ...li.map(x => el('li', { textContent: x })))); if (kv.length) out.push(el('table', {}, el('tbody', {}, ...kv.map(([k, v]) => el('tr', {}, el('th', { scope: 'row', textContent: spec(k, lang) }), el('td', { textContent: v })))))); return out; }));
  dlg.showModal(); dlg.firstElementChild.scrollTop = 0; $('#shName').focus();
}
$('#shX').onclick = () => dlg.close(); dlg.onclick = e => { if (e.target === dlg) dlg.close(); };

/* ---------- quote ---------- */
const form = $('#form');
function basket() {
  const it = DATA.filter(p => picked.has(p.id)); $('#noitems').hidden = it.length > 0; $('#qcount').hidden = !it.length; $('#qcount').textContent = it.length;
  $('#items').replaceChildren(...it.map(p => { const b = el('button', { type: 'button', 'aria-label': t('q.remove', { x: label(p) }) }, label(p), el('span', { 'aria-hidden': 'true', textContent: '×' })); b.onclick = () => { picked.delete(p.id); basket(); list(); }; return el('li', {}, b); }));
}
function letter() { // always English, so the sales team can sort every request the same way
  const f = new FormData(form), g = k => (f.get(k) || '').trim(), it = DATA.filter(p => picked.has(p.id)), L = [];
  L.push('Hello Jaynics team,', '', 'I would like a quote.', '', `Name: ${g('name')}`); if (g('company')) L.push(`Brand or company: ${g('company')}`); L.push(`Email: ${g('email')}`); if (g('country')) L.push(`Country: ${g('country')}`); if (g('qty')) L.push(`Quantity: ${g('qty')}`);
  if (it.length) L.push('', 'Products:', ...it.map(p => `- ${p.name}${p.size ? '' : ` (${p.desc})`}`)); if (f.getAll('c').length) L.push('', `With our brand on: ${f.getAll('c').join(', ')}`); if (g('msg')) L.push('', g('msg'));
  return { subject: `Quote request${g('company') ? ' from ' + g('company') : ''}`, body: L.join('\n') };
}
function valid() { let bad = null; for (const k of ['name', 'email']) { const i = form.elements[k], no = !i.value.trim() || !i.checkValidity(); i.setAttribute('aria-invalid', no); if (no && !bad) bad = i; } if (bad) { $('#status').textContent = t('q.err'); bad.focus(); } return !bad; }
form.onsubmit = e => { e.preventDefault(); if (!valid()) return; const m = letter(); location.href = `mailto:sales@jaynics.com?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.body)}`; $('#status').textContent = t('q.sent'); };
$('#copy').onclick = async () => { if (!valid()) return; const m = letter(), s = `${m.subject}\n\n${m.body}`; try { await navigator.clipboard.writeText(s); $('#status').textContent = t('q.copied'); } catch { const a = el('textarea', { value: s }); document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); $('#status').textContent = t(ok ? 'q.copied' : 'q.nocopy'); } };
form.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true' && e.target.checkValidity()) { e.target.removeAttribute('aria-invalid'); $('#status').textContent = ''; } });

/* ---------- product strip: two rows pulled in opposite directions by the scroll ---------- */
const band = $('#drift'), rows = [...band.children].map((ul, r) => { ul.append(...[[108, 92, 100, 110, 103, 88, 86, 73, 83], [90, 104, 97, 111, 84, 81, 94, 85, 101]][r].map(id => { const p = DATA.find(x => x.id === id), b = el('button', { type: 'button', 'aria-label': p.name }, el('img', { src: src(id, 0), alt: '', loading: 'lazy' })); b.onclick = () => sheet(p); return el('li', {}, b); })); return ul; });
if (reduced) band.style.overflowX = 'auto';
let bandAt = null;
function drift(dt) {
  if (reduced) return; const r = band.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) { bandAt = null; return; }
  const to = clamp((innerHeight - r.top) / (innerHeight + r.height)); bandAt = bandAt === null ? to : bandAt + (to - bandAt) * (1 - Math.exp(-dt * 7));
  rows.forEach((ul, i) => { ul.style.transform = `translate3d(${((i ? bandAt - 1 : -bandAt) * Math.max(0, ul.scrollWidth - innerWidth)).toFixed(1)}px,0,0)`; });
}

/* ---------- clocks, menu ---------- */
const clock = () => { const o = { hour: '2-digit', minute: '2-digit', hour12: false }, d = new Date(); $('#tYou').textContent = d.toLocaleTimeString('en-GB', o); $('#tWe').textContent = d.toLocaleTimeString('en-GB', { ...o, timeZone: 'Asia/Taipei' }); };
clock(); setInterval(clock, 10000); $('#yr').textContent = new Date().getFullYear();
const menu = $('.menu'), openMenu = o => { $('#top').classList.toggle('open', o); menu.setAttribute('aria-expanded', o); menu.textContent = t(o ? 'close' : 'menu'); };
menu.onclick = () => openMenu(menu.getAttribute('aria-expanded') !== 'true'); $('#nav').onclick = e => { if (e.target.closest('a')) openMenu(false); }; addEventListener('keydown', e => { if (e.key === 'Escape') openMenu(false); });

/* ---------- scroll → timeline ---------- */
const secs = ['hero', 'parts', 'sizes', 'range', 'process'].map(i => $('#' + i)); let marks = [], vh = 1;
// how much of the screen each section's text needs, with its longest step open; the 3D scene and the white backing use what is left
function room(p) {
  const c = p.querySelector('.copy'), st = c.querySelector('.steps'); let top = c.offsetTop;
  if (st) { const li = [...st.children], open = li.reduce((s, l) => s + l.querySelector('button').offsetHeight, 0) + Math.max(...li.map(l => l.querySelector('p').scrollHeight)); top -= Math.max(0, Math.max(open, parseFloat(getComputedStyle(st).minHeight) || 0) - st.offsetHeight); }
  const end = c.offsetLeft + c.offsetWidth; p.style.setProperty('--ct', top + 'px'); p.style.setProperty('--cr', end + 'px'); return [top, end];
}
function measure() { vh = innerHeight; const r = $$('.scene .pin').map(room); scene?.fit(r); marks = secs.map(s => { const a = s.offsetTop; return [a, Math.max(a + 1, a + s.offsetHeight - $('.pin').offsetHeight)]; }); }
function timeline(y) { for (let i = 0; i < marks.length; i++) { const [a, b] = marks[i], nx = marks[i + 1]?.[0] ?? b + vh; if (y < a) return 0; if (y <= b) return 2 * i + (y - a) / (b - a); if (y < nx) return 2 * i + 1 + (y - b) / (nx - b); } return 10; }
const goTo = (i, f) => { const [a, b] = marks[i]; scrollTo({ top: a + (b - a) * f }); };
$$('#parts .steps button').forEach((b, i) => b.onclick = () => goTo(1, .13 + (i + .55) * .125)); $$('#process .steps button').forEach((b, i) => b.onclick = () => goTo(4, (i + .5) / 6));

const pl = $$('#parts .steps li'), ql = $$('#process .steps li'), rl = [...$('#rangeStack').children]; let last = {}, lastSize = 0;
const only = (k, list, i) => { if (last[k] === i) return; last[k] = i; list.forEach((e, j) => { e.classList.toggle('on', j === i); const b = e.querySelector('button'); if (b) j === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); }); };
const RES = { HD: 'HD', FHD: 'Full HD', UHD: '4K UHD' };
const pins = $$('.scene .pin');
function paint(T, info) {
  pins.forEach((p, i) => p.style.setProperty('--out', clamp(1 - (T - 2 * i - 1) / .13).toFixed(3))); // on phones the text clears the stage before the next shot
  only('parts', pl, T < 2.13 ? -1 : clamp(Math.floor(info.seg), 0, 5)); only('range', rl, T < 5.7 ? -1 : clamp(Math.floor((clamp(T - 6)) * 4 + .02), 0, 3)); only('proc', ql, T < 7.9 ? -1 : clamp(Math.floor(clamp(T - 8) * 6 + .02), 0, 5));
  $('.hint').classList.toggle('off', T > .3);
  if (T > 3 && T < 6) { const s = SIZES.reduce((a, b) => Math.abs(b - info.sz) < Math.abs(a - info.sz) ? b : a); const i = $('#inch'); i.style.fontStretch = (50 + 100 * clamp((info.sz - 18.5) / 63.5)) + '%';
    if (s !== lastSize) { lastSize = s; i.textContent = (lang === 'de' ? String(s).replace('.', ',') : s) + '″'; const m = DATA.filter(p => p.size === s), res = [...new Set(m.map(p => RES[p.name.match(/(UHD|FHD|HD)/)[1]]))].sort(), c = ['led', 'android', 'vidaa'].filter(c => m.some(p => p.cat === c)).map(c => tcat(c)); $('#as').textContent = `${res.join(lang === 'zh' ? '、' : ', ')}. ${t('sizes.as')} ${c.join(lang === 'zh' ? '、' : ', ')}${lang === 'zh' ? '。' : '.'}`.replace(/\. (?=可選)/, '，'); } }
}
const tcat = c => t('cat.' + c);

let scene = null; const canvas = $('#stage');
try { if (location.search.includes('no3d')) throw 0; scene = createScene(canvas, { reduced }); } catch (e) { document.documentElement.classList.add('no3d'); for (const [s, id] of [['hero', 82], ['range', 86], ['process', 104]]) $(`#${s} .pin`).append(el('span', { className: 'lit still' }, el('img', { src: src(id, 0), alt: '' }))); }

$('#brand').oninput = e => { const v = e.target.value.trim(); scene?.setBrand(v || t('hero.ph')); form.elements.company.value = v; }; $('#brand').onkeydown = e => { if (e.key === 'Enter') e.target.blur(); };

let cur = null, prev = 0, slow = 0, frames = 0;
function loop(now) {
  requestAnimationFrame(loop); const raw = (now - prev) / 1000; prev = now; const dt = Math.min(raw, .05), goal = timeline(scrollY); drift(dt);
  if (goal >= 9.98 && cur > 9.95) { cur = goal; return; } // canvas is covered: stop drawing
  cur = cur === null || reduced || Math.abs(goal - cur) > 1.6 ? goal : cur + (goal - cur) * (1 - Math.exp(-dt * 7)); if (Math.abs(goal - cur) < 1e-4) cur = goal;
  paint(cur, scene.frame(cur, dt)); canvas.style.opacity = 1 - clamp((cur - 9.1) / .7);
  if (raw < .2) { slow += raw > .027 ? 1 : 0; if (++frames >= 50) { if (slow > 25) { scene.lower(); scene.frame(cur, 0); } slow = frames = 0; } } // keep it smooth on slower machines
}
addEventListener('resize', measure);
let first = 'en'; try { first = localStorage.jaynicsLang || first; } catch {} const asked = new URLSearchParams(location.search).get('lang'); if (T[asked]) first = asked; else if (!T[first]) first = 'en';
setLang(first);
if (scene) { const f = document.fonts, go = () => { if (!$('#brand').value) scene.setBrand(t('hero.ph'), false); }; Promise.race([Promise.all([f.load('700 40px "Anybody"'), f.load('500 20px "Hanken Grotesk"')]), new Promise(r => setTimeout(r, 1500))]).then(() => { go(); measure(); setTimeout(() => scene.powerOn(), 250); requestAnimationFrame(loop); }); window.__jaynics = { scene, timeline, set: v => { cur = v; } }; }
addEventListener('load', measure);
