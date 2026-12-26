import { createFilm, SIZES } from './film.js';
import { T, spec } from './i18n.js';
import DATA from './products.json';
import { productPage } from './product.js';
import { places } from './places.js';
import { extras } from './extras.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const el = (t, p = {}, ...k) => { const e = document.createElement(t); for (const [a, v] of Object.entries(p)) a in e && a !== 'list' ? e[a] = v : e.setAttribute(a, v); e.append(...k); return e; };
const packed = !!window.__IMG; // the preview link carries its photos in script files, without the large versions
const src = (id, i) => window.__IMG?.[`${id}-${i}`] || `img/${id}-${i}.webp`;
const large = (id, i) => packed ? src(id, i) : `img/hd/${id}-${i}.webp`;
const shots = p => p.g || [...Array(p.n).keys()]; // 'm' is the current main picture; the older shots follow
const photo = (id, i, sizes) => ({ ...(packed ? {} : { srcset: `${src(id, i)} 620w, ${large(id, i)} 1240w`, sizes }), src: src(id, i), alt: '', loading: 'lazy', width: 620, height: 620 });
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const GROUP = { tv: ['vidaa', 'android', 'led'], wear: ['watch', 'band'] };
const inCat = (p, c) => c === 'all' || p.cat === c || GROUP[c]?.includes(p.cat);
const N = c => DATA.filter(p => inCat(p, c)).length;
const COUNT = { 'hero.browse': N('all'), 'sizes.p': N('tv'), 'sizes.a': N('tv'), 'range.0.a': N('tablet'), 'range.1.a': N('wear'), 'range.2.a': N('speaker'), 'range.3.a': N('home') };

/* scene pictures: where each product stands, whether the text on it is black or white, and what floats in the air */
const SCENE = { 92: { ink: 'l', air: 'ember' }, 108: { ink: 'd' }, 94: { ink: 'l', air: 'glow' }, 132: { ink: 'l' }, 93: { ink: 'd', air: 'dust' }, 84: { ink: 'l', air: 'ember' }, 98: { ink: 'd', air: 'snow' }, 133: { ink: 'l', air: 'dust' }, 89: { ink: 'd' }, 83: { ink: 'l' }, 104: { ink: 'd' }, 85: { ink: 'l', air: 'dust' } }, ORDER = [92, 108, 94, 132, 93, 84, 98, 133, 89, 83, 104, 85];
const sceneUrl = (id, k) => window.__IMG?.[`scene/${id}-${k}`] || `img/scene/${id}-${k}.webp`; // k: l wide, t tall, q square, lz / tz how near each point is
const store = { get(k) { try { return JSON.parse(localStorage['jaynics.' + k] || 'null'); } catch { return null; } }, set(k, v) { try { localStorage['jaynics.' + k] = JSON.stringify(v); } catch {} },
  list(k) { let L = (this.get(k) || []).filter(i => DATA.some(p => p.id === i)); const save = () => this.set(k, L); return { get: () => L, has: i => L.includes(i), add(i) { L = [i, ...L.filter(x => x !== i)].slice(0, 12); save(); }, flip(i) { L = L.includes(i) ? L.filter(x => x !== i) : [...L, i]; save(); return L.includes(i); }, clear() { L = []; save(); } }; } };
const fav = store.list('fav'), cmp = store.list('cmp'), lists = { fav, cmp };

/* ---------- language ---------- */
let lang = 'en';
const t = (k, v = {}) => { let s = T[lang][k] ?? T.en[k] ?? k; if (k in COUNT) s = s.replace('{n}', COUNT[k]); for (const [a, b] of Object.entries(v)) s = s.replace(`{${a}}`, b); return s; };

$$('[data-steps]').forEach(ul => { const k = ul.dataset.steps; for (let i = 0; i < +ul.dataset.n; i++) ul.append(el('li', {}, el('button', { type: 'button' }, el('i', { 'aria-hidden': 'true' }), el('span', { 'data-t': `${k}.${i}.h` })), el('div', {}, el('strong', { className: 'ttl', 'aria-hidden': 'true', 'data-w': `${k}.${i}.h` }), el('p', { 'data-t': `${k}.${i}.p` })))); });
['tablet', 'wear', 'speaker', 'home'].forEach((c, i) => $('#rangeStack').children[i].lastChild.append(el('a', { className: 'link', href: '#catalogue', 'data-cat': c, 'data-t': `range.${i}.a` })));
/* a headline whose letters can roll in one after the other (the whole text stays readable for screen readers) */
const CJK = /[\u3000-\u9fff\uff00-\uffef]/;
function split(e, s, letters = true) {
  const box = el('span', { 'aria-hidden': 'true' }); let i = 0, len = 0; for (const c of s) len += CJK.test(c) ? 2 : 1; e.style.setProperty('--z', Math.min(1, 12.5 / len).toFixed(3));
  for (const w of s.match(/[\u3000-\u9fff\uff00-\uffef]|[^\s\u3000-\u9fff\uff00-\uffef]+|\s+/g) || []) { if (!w.trim()) { box.append(' '); continue; } const o = el('span', { className: 'w' }); for (const c of letters ? w : [w]) { const l = el('span', { className: 'l', textContent: c }); l.style.setProperty('--i', i++); o.append(l); } box.append(o); }
  e.replaceChildren(el('span', { className: 'vh', textContent: s }), box);
}
$('#ruler').append(...SIZES.map((s, i) => { const b = el('button', { type: 'button' }, el('span')); b.onclick = () => goTo(2, .045 + (i + .5) / 13 * .84); return el('li', {}, b); }));
/* products menu: one picture per kind of product */
$('#megaL').append(...[['tv', 108], ['tablet', 133], ['wear', 92], ['speaker', 104], ['home', 98]].map(([c, id]) => el('li', {}, el('a', { href: '#catalogue', 'data-cat': c }, el('img', photo(id, shots(DATA.find(p => p.id === id))[0], '200px')), el('span', { 'data-t': 'cat.' + (c === 'tv' ? 'tvs' : c) }), el('small', { textContent: N(c) })))));

function setLang(l) {
  lang = l; document.documentElement.lang = l === 'zh' ? 'zh-Hant' : l; document.title = t('title'); $('meta[name=description]').content = t('desc');
  $$('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); }); $$('[data-ph]').forEach(e => { e.placeholder = t(e.dataset.ph); }); $$('[data-w]').forEach(e => split(e, t(e.dataset.w))); headline();
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l)); $('#shX').setAttribute('aria-label', t('close')); $('#status').textContent = '';
  $$('[data-a]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.a)); e.title = t(e.dataset.a); }); $$('[data-al]').forEach(e => e.setAttribute('aria-label', t(e.dataset.al)));
  [...$('#ruler').children].forEach((li, i) => { const s = l === 'de' ? String(SIZES[i]).replace('.', ',') : SIZES[i]; li.firstChild.firstChild.textContent = s; li.firstChild.setAttribute('aria-label', s + '"'); });
  sorts(); faqs(); chips(); list(); basket(); dock(); lastSize = 0; painted = null; holdLabel(); show.last = -1; more?.text(); page?.build(); world?.text(); measure();
}
$$('[data-lang]').forEach(b => b.onclick = () => { try { localStorage.jaynicsLang = b.dataset.lang; } catch {} setLang(b.dataset.lang); });

/* ---------- catalogue ---------- */
const CATS = ['all', 'tv', 'vidaa', 'android', 'led', 'tablet', 'watch', 'band', 'speaker', 'home'], picked = new Set();
let cat = 'all', query = '', all = false, res = '', order = 0;
const label = p => p.cat === 'led' || p.size ? p.name : `${p.desc}`, sub = p => p.size ? p.desc : p.name;
function chips() { $('#chips').replaceChildren(...[...CATS, ...(cat === 'wear' ? ['wear'] : []), 'saved'].map(c => { const b = el('button', { type: 'button', textContent: t('cat.' + c), 'aria-pressed': c === cat }); if (c === 'saved') { b.classList.add('sv'); b.prepend(icon('heart')); if (fav.get().length) b.append(el('b', { textContent: fav.get().length })); } else b.append(el('small', { textContent: N(c) })); if (['vidaa', 'android', 'led'].includes(c)) b.classList.add('in'); b.onclick = () => { cat = c; all = false; res = ''; chips(); list(); }; return b; }));
  const tvs = ['tv', 'vidaa', 'android', 'led'].includes(cat); $('#res').hidden = !tvs; if (tvs) $('#res').replaceChildren(...['', 'HD', 'FHD', 'UHD'].map(r => { const b = el('button', { type: 'button', textContent: r ? RES[r] : t('cat.all'), 'aria-pressed': r === res }); b.onclick = () => { res = r; all = false; chips(); list(); }; return b; })); }
const icon = k => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), u = document.createElementNS('http://www.w3.org/2000/svg', 'use'); s.setAttribute('class', 'i'); s.setAttribute('aria-hidden', 'true'); u.setAttribute('href', '#i-' + k); s.append(u); return s; };
const resOf = p => p.size ? p.name.match(/(UHD|FHD|HD)/)?.[1] : '';
function sorts() { $('#sort').replaceChildren(...[0, 1, 2, 3].map(i => el('option', { value: i, textContent: t('sort.' + i), selected: i === order }))); } $('#sort').onchange = e => { order = +e.target.value; list(); };
function matches() { const q = query.toLowerCase().replace(/["”″]|inch|zoll|吋/g, '').trim().split(/\s+/).filter(Boolean); const L = DATA.filter(p => { if (cat === 'saved' ? !fav.has(p.id) : !inCat(p, cat)) return false; if (res && resOf(p) !== res) return false; const h = `${p.name} ${p.desc} ${t('cat.' + p.cat)} ${T.en['cat.' + p.cat]}`.toLowerCase(); return q.every(w => /^\d+([.,]\d+)?$/.test(w) && p.size ? String(p.size).startsWith(w.replace(',', '.')) || (w.length > 2 && h.includes(w)) : h.includes(w)); });
  if (cat === 'all' && !order && !q.length) { const G = ['tv', 'wear', 'speaker', 'tablet', 'home'].map(c => L.filter(p => inCat(p, c))), out = []; for (let i = 0; out.length < L.length; i++) for (const g of G) if (g[i]) out.push(g[i]); return out; } // a mix of everything first, not 39 TVs in a row
  const big = p => p.size || (p.cat === 'tablet' ? parseFloat(p.desc) || 10 : 0); return order === 3 ? L.sort((a, b) => label(a).localeCompare(label(b), 'en', { numeric: true })) : order ? L.sort((a, b) => (big(a) - big(b)) * (order === 1 ? 1 : -1) || 0) : L; }
function addBtn(p, cls = 'add') { const b = el('button', { type: 'button', className: cls }); const paint = () => { const on = picked.has(p.id); b.textContent = t(on ? 'cat.added' : 'cat.add'); b.setAttribute('aria-pressed', on); }; paint(); b.setAttribute('aria-describedby', 'p' + p.id); b.onclick = () => { picked.has(p.id) ? picked.delete(p.id) : picked.add(p.id); paint(); basket(); }; return b; }
/* heart and compare buttons share one look: pressed = in the list */
function mark(b, k, id) { const paint = () => { const on = lists[k].has(id); b.setAttribute('aria-pressed', on); const l = t(k === 'fav' ? (on ? 'pp.saved' : 'pp.save') : on ? 'pp.cmpd' : 'pp.cmp'); b.setAttribute('aria-label', l); b.title = l; }; paint(); b.onclick = () => { if (k === 'cmp' && !cmp.has(id) && cmp.get().length >= 4) cmp.flip(cmp.get()[0]); lists[k].flip(id); paint(); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); if (k === 'fav') { chips(); if (cat === 'saved') list(); } else dock(); }; return b; }
const markBtn = (p, k, cls) => { const b = el('button', { type: 'button', className: 'ico ' + cls }, icon(k === 'fav' ? 'heart' : 'cmp')); b.setAttribute('aria-describedby', 'p' + p.id); return mark(b, k, p.id); };

/* other pictures of a product: point at it to see them, move across to go through them. On touch, whatever is in the middle of the screen shows its second picture. */
const alts = p => [...(SCENE[p.id] ? [{ get s() { return sceneUrl(p.id, 'q'); }, full: 1 }] : []), ...shots(p).slice(1, 6).map(i => ({ get s() { return src(p.id, i); } })), ...(p.r ? [{ get s() { return src(p.id, 'r'); } }] : [])];
function lively(host, box, p, L = alts(p)) {
  if (!L.length) return; let at = -1, ims = null; const bars = L.length > 1 ? el('span', { className: 'bars', 'aria-hidden': 'true' }, ...L.map(() => el('i'))) : null;
  const show = i => { if (!ims) { ims = L.map(a => el('img', { alt: '', className: 'alt' + (a.full ? ' full' : '') })); box.append(...ims, ...(bars ? [bars] : [])); } if (i === at) return; at = i; const im = ims[i]; if (im && !im.src) im.src = L[i].s; box.classList.toggle('live', i >= 0); const on = () => ims.forEach((x, j) => x.classList.toggle('on', j === at)); im && !im.complete ? im.decode().then(on, on) : on(); bars && [...bars.children].forEach((b, j) => b.classList.toggle('on', j === i)); };
  host.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(0); }); host.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') show(-1); });
  host.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || at < 0) return; const r = box.getBoundingClientRect(); if (e.clientY < r.bottom) show(clamp(Math.floor((e.clientX - r.left) / r.width * L.length), 0, L.length - 1)); });
  host.addEventListener('focusin', () => { if (host.matches(':focus-visible')) show(0); }); host.addEventListener('focusout', () => show(-1)); box._show = show; if (!box.dataset.still) middle?.observe(box);
}
const middle = matchMedia('(hover:none)').matches && !reduced ? new IntersectionObserver(es => es.forEach(e => { clearTimeout(e.target._t); if (e.isIntersecting) e.target._t = setTimeout(() => e.target._show(0), 260); else e.target._show(-1); }), { rootMargin: '-46% 0px -46% 0px' }) : null;

function list() {
  middle?.disconnect(); const m = matches(), show = all || m.length <= 24 ? m : m.slice(0, 20);
  const big = new Set(order || query || cat === 'saved' || res ? [] : (cat === 'all' ? ['vidaa', 'watch', 'speaker', 'tablet', 'home'] : ['vidaa', 'tablet', 'watch', 'band', 'speaker', 'home']).map(c => show.find(p => p.cat === c && SCENE[p.id])?.id));
  $('#grid').replaceChildren(...show.map(p => { const xl = big.has(p.id), lit = xl ? el('span', { className: 'lit', 'data-still': 1 }, el('img', { src: sceneUrl(p.id, 't'), alt: '', loading: 'lazy' })) : el('span', { className: p.g ? 'lit' : 'lit sign' }, el('img', photo(p.id, shots(p)[0], '(max-width:560px) 46vw, (max-width:1080px) 31vw, 340px'))), b = el('button', { type: 'button', className: 'tile' }, lit, el('strong', { textContent: label(p), id: 'p' + p.id })); b.onclick = () => sheet(p); lively(b, lit, p, xl ? [{ s: src(p.id, shots(p)[0]) }, ...alts(p).slice(1)] : undefined); return el('li', { className: xl ? 'xl' : '' }, b, markBtn(p, 'fav', 'heart'), el('p', { textContent: sub(p) }), el('div', { className: 'acts' }, addBtn(p), markBtn(p, 'cmp', 'cm'))); }));
  $('#count').textContent = m.length === 1 ? t('cat.count1') : t('cat.count', { n: m.length }); $('#none').hidden = m.length > 0; $('#none span').textContent = cat === 'saved' && !fav.get().length ? t('cat.nosaved') : t('cat.none', { q: query || t('cat.' + cat) }); $('#none a').hidden = cat === 'saved' && !fav.get().length;
  $('#more').hidden = show.length === m.length; $('#more').textContent = t('cat.more', { n: m.length }); recent();
}
function recent() { const L = store.list('seen').get().map(i => DATA.find(p => p.id === i)).slice(0, 8), box = $('#seen'); box.hidden = L.length < 2; if (!box.hidden) box.replaceChildren(el('h3', { textContent: t('pp.seen') }), el('ul', { className: 'strip small' }, ...L.map(p => { const lit = el('span', { className: 'lit' }, el('img', photo(p.id, shots(p)[0], '180px'))), b = el('button', { type: 'button', className: 'tile' }, lit, el('strong', { textContent: label(p) })); lively(b, lit, p); b.onclick = () => sheet(p); return el('li', {}, b); }))); }
$('#q').oninput = e => { query = e.target.value; all = false; list(); }; $('#more').onclick = () => { all = true; list(); };
document.addEventListener('click', e => { const a = e.target.closest('[data-cat]'); if (a) { cat = a.dataset.cat; res = ''; query = $('#q').value = ''; all = false; chips(); list(); } });

/* ---------- product page, comparison, questions, contact ---------- */
const table = p => p.secs.flatMap(([h, rows]) => { const kv = rows.filter(Array.isArray), li = rows.filter(r => !Array.isArray(r)), out = [el('h4', { textContent: spec(h, lang) })]; if (li.length) out.push(el('ul', {}, ...li.map(x => el('li', { textContent: x })))); if (kv.length) out.push(el('table', {}, el('tbody', {}, ...kv.map(([k, v]) => el('tr', {}, el('th', { scope: 'row', textContent: spec(k, lang) }), el('td', { textContent: v })))))); return out; });
const groupOf = p => Object.keys(GROUP).find(g => GROUP[g].includes(p.cat)) || p.cat;
let toastT = 0; function toast(s) { let b = $('#toast'); b?.remove(); b = el('div', { id: 'toast', role: 'status', textContent: s }); ($$('dialog[open]').pop() || document.body).append(b); clearTimeout(toastT); toastT = setTimeout(() => b.remove(), 2600); }
let page = null, world = null, more = null; const sheet = p => page.open(p);

function dock(host) {
  const d = $('#dock'); if (host) host.append(d); const L = cmp.get(); d.hidden = !L.length; document.documentElement.classList.toggle('docked', !!L.length); if (!L.length) return;
  const go = el('button', { type: 'button', className: 'btn small', textContent: t(L.length > 1 ? 'cmp.go' : 'cmp.one', { n: L.length }), disabled: L.length < 2 }), x = el('button', { type: 'button', className: 'ico', 'aria-label': t('cmp.clear'), title: t('cmp.clear') }, icon('x')); go.onclick = compare; x.onclick = () => { cmp.clear(); dock(); remark(); };
  d.replaceChildren(el('div', { className: 'mini' }, ...L.map(id => { const p = DATA.find(q => q.id === id); return el('img', { src: src(id, shots(p)[0]), alt: label(p), title: label(p) }); })), go, x);
}
function remark() { list(); if (page?.isOpen) mark($('#ppCmp'), 'cmp', page.p.id); }
const cmpDlg = $('#cmp');
function compare() { compareTable(); if (!cmpDlg.open) cmpDlg.showModal(); }
function compareTable() {
  const L = cmp.get().map(i => DATA.find(p => p.id === i)); if (!L.length) return cmpDlg.close(); const only = $('#cmpDiff').checked, keys = [], cell = new Map(), put = (k, p, v) => { if (!cell.has(k)) { cell.set(k, {}); keys.push(k); } const c = cell.get(k); c[p.id] = c[p.id] ? c[p.id] + ', ' + v : v; };
  const same = L.every(p => groupOf(p) === groupOf(L[0])); for (const p of L) for (const [h, rows] of p.secs) if (h !== 'Accessories') for (const r of rows) if (Array.isArray(r)) put(spec(h === 'Atv system' || h === 'Dtv system' ? h : r[0], lang) + (h === 'Atv system' || h === 'Dtv system' ? `, ${spec(r[0], lang)}` : ''), p, r[1]);
  if (same) for (const p of L) for (const [h, rows] of p.secs) if (/^Feature/.test(h)) for (const r of rows) if (!Array.isArray(r) && r.length < 60) put(r, p, '\u2713');
  const rows = keys.filter(k => { const c = cell.get(k), n = L.filter(p => c[p.id]).length; if (n < (L.length > 2 ? 2 : 1) && !Object.values(c).includes('\u2713')) return false; return !only || new Set(L.map(p => c[p.id] || '')).size > 1; });
  $('#cmpT').style.setProperty('--k', L.length); $('#cmpT').replaceChildren(el('table', {}, el('thead', {}, el('tr', {}, el('td'), ...L.map(p => { const x = el('button', { type: 'button', className: 'ico', 'aria-label': t('q.remove', { x: label(p) }) }, icon('x')), o = el('button', { type: 'button', className: 'tile' }, el('span', { className: 'lit' }, el('img', { src: src(p.id, shots(p)[0]), alt: '' })), el('strong', { textContent: label(p) })); x.onclick = () => { cmp.flip(p.id); compareTable(); dock(); remark(); }; o.onclick = () => { cmpDlg.close(); sheet(p); }; const a = addBtn(p); a.addEventListener('click', list); return el('th', { scope: 'col' }, x, o, a); }))), el('tbody', {}, ...rows.map(k => { const c = cell.get(k), diff = new Set(L.map(p => c[p.id] || '')).size > 1; return el('tr', { className: diff ? 'diff' : '' }, el('th', { scope: 'row', textContent: k }), ...L.map(p => { const v = c[p.id]; return el('td', { textContent: v || '\u2013', ...(v === '\u2713' ? { 'aria-label': t('cmp.yes'), className: 'yes' } : v ? {} : { className: 'nil' }) }); })); }))));
}
$('#cmpDiff').onchange = compareTable; $('#cmpX').onclick = () => cmpDlg.close(); cmpDlg.onclick = e => { if (e.target === cmpDlg) cmpDlg.close(); };

const faqOpen = new Set([0]); function faqs() { $('#faqs').replaceChildren(...[0, 1, 2, 3, 4, 5].map(i => { const d = el('details', { open: faqOpen.has(i) }, el('summary', { textContent: t(`faq.${i}.q`) }), el('p', { textContent: t(`faq.${i}.a`) })); d.ontoggle = () => { d.open ? faqOpen.add(i) : faqOpen.delete(i); }; return d; })); }
const helpB = $('#helpB'), helpC = $('#helpCard'), helpO = o => { helpC.hidden = !o; helpB.setAttribute('aria-expanded', o); }; helpB.onclick = () => { helpO(helpC.hidden); if (!helpC.hidden) { more.chat(); if (matchMedia('(hover:hover)').matches) $('#chIn').focus(); } }; document.addEventListener('click', e => { if (!helpC.hidden && e.target.isConnected && (!e.target.closest('#help') || e.target.closest('#helpCard a'))) helpO(false); }); $('#toTop').onclick = () => scrollTo({ top: 0, behavior: 'instant' });
const SOLID = ['#show', '#company', '#catalogue', '#plan', '#papers', '#reviews', '#faq', '#quote']; { const io = new IntersectionObserver(es => { es.forEach(e => { e.target._in = e.isIntersecting; }); $('#help').classList.toggle('on', SOLID.some(q => $(q)._in)); }, { rootMargin: '-40% 0px 0px 0px' }); for (const q of SOLID) io.observe($(q)); }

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

/* ---------- things that move by themselves: ticker, banner, product strip ---------- */
{ // the names of what we make, in big type, passing the row of products
  const keys = ['cat.led', 'cat.tablet', 'logo', 'cat.watch', 'cat.android', 'cat.band', 'cat.speaker', 'logo', 'cat.vidaa', 'proc.1.h'];
  $('#names').append(...[...keys, ...keys].map(k => k === 'logo' ? $('.logo svg').cloneNode(true) : el('span', { 'data-t': k })));
}
const SLIDES = [['tv', 108], ['tablet', 133], ['wear', 93], ['speaker', 104], ['home', 98]];
const slides = $('#slides'), deck = $('#deck'), tabs = $('#tabs'), hold = $('#hold'), nS = SLIDES.length;
/* The frame stands still and only what is in it changes. An empty track scrolls behind it, so swiping works as usual; the frame sticks to its left edge. */
deck.append(...SLIDES.map(([c, id], n) => { const p = DATA.find(x => x.id === id), more = el('button', { type: 'button', className: 'btn', 'data-t': 'cat.open' }); more.onclick = () => sheet(p);
  return el('li', { className: 's-' + c }, el('div', { className: 'say' }, el('h2', { 'data-t': 'show.' + n }), el('div', { className: 'row' }, more, el('a', { className: 'btn ghost', href: '#catalogue', 'data-cat': c, 'data-t': c === 'tv' ? 'sizes.a' : `range.${n - 1}.a` }))), el('div', { className: 'pic' }, el('img', photo(id, shots(p)[0], '(max-width:900px) 80vw, 52vw')))); }));
$('#track').append(...[...SLIDES, 0].map(() => el('i'))); slides.style.setProperty('--n', nS + 1); // one more stop at the end that looks like the first, to loop forwards
tabs.append(...SLIDES.map(([c], i) => { const b = el('button', { type: 'button' }, el('span', { 'data-t': 'cat.' + c }), el('i')); b.onclick = () => { show.k = 0; show.go(i); }; return b; }));
const show = { k: 0, at: 0, paused: reduced, over: false, seen: false, quiet: 0, last: -1,
  go(i) { slides.scrollTo({ left: i * slides.clientWidth, behavior: reduced ? 'auto' : 'smooth' }); },
  step(dt) {
    if (!this.seen) return; const x = slides.scrollLeft / (slides.clientWidth || 1), still = Math.abs(x - this.last) < 1e-3; this.quiet = still ? this.quiet + dt : 0;
    if (this.quiet > .12 && x > nS - .02) { slides.style.scrollSnapType = 'none'; slides.scrollLeft = 0; slides.style.scrollSnapType = ''; this.last = 0; return; }
    const i = Math.round(x) % nS; if (i !== this.at) { this.at = i; this.k = 0; const b = tabs.children[i]; tabs.scrollTo({ left: b.offsetLeft - (tabs.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' }); } [...tabs.children].forEach((b, j) => { b.toggleAttribute('aria-current', j === i); b.lastChild.style.transform = `scaleX(${j === i ? (this.paused ? 1 : this.k) : 0})`; });
    if (!still) [...deck.children].forEach((li, j) => { let d = (((j - x) % nS) + nS) % nS; if (d > nS / 2) d -= nS; const a = Math.abs(d); li.style.setProperty('--p', clamp(d, -1, 1).toFixed(3)); li.style.setProperty('--q', clamp(1 - a * 2.1).toFixed(3)); li.style.setProperty('--r', clamp(1.25 - a * 2).toFixed(3)); li.style.visibility = a < .8 ? '' : 'hidden'; li.inert = j !== i; });
    this.last = x; if (!this.paused && !this.over && this.quiet > .1 && (this.k += dt / 5.2) >= 1) { this.k = 0; this.go(this.at + 1); }
  } };
const holdLabel = () => { hold.setAttribute('aria-label', t(show.paused ? 'show.play' : 'show.pause')); hold.classList.toggle('off', show.paused); $('#show').setAttribute('aria-label', t('show.label')); };
hold.onclick = () => { show.paused = !show.paused; holdLabel(); };
for (const [e, v] of [['pointerenter', true], ['pointerleave', false], ['focusin', true], ['focusout', false]]) slides.addEventListener(e, ev => { if (ev.pointerType !== 'touch') show.over = v; });
new IntersectionObserver(([e]) => { show.seen = e.isIntersecting; }, { rootMargin: '80px' }).observe($('#show'));

/* two rows of products that never stop, in opposite directions; scrolling gives them a push */
const band = $('#drift'), RUN = 3; let bandNear = false; new IntersectionObserver(([e]) => { bandNear = e.isIntersecting; }, { rootMargin: '100px' }).observe(band); const rows = [...band.querySelectorAll('ul')].map((ul, r) => {
  const ids = [108, 92, 104, 110, 98, 90, 85, 133, 84, 88, 83, 111, 97, 103, 86, 94, 101, 132];
  for (let n = 0; n < RUN; n++) ul.append(...ids.map(id => { const p = DATA.find(x => x.id === id), b = el('button', { type: 'button', 'aria-label': p.name, tabIndex: n ? -1 : 0 }, el('img', photo(id, shots(p)[0], '(max-width:800px) 160px, 300px'))); b.onclick = () => sheet(p); lively(b, b, p); return el('li', n ? { 'aria-hidden': 'true' } : {}, b); }));
  return { ul, x: 0, run: RUN };
}); rows.push({ ul: $('#names'), x: 0, run: 2 });
if (reduced) band.style.overflowX = 'auto';
let bandHeld = false, lastY = scrollY, push = 0;
band.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') bandHeld = !!e.target.closest('button'); }); band.addEventListener('pointerleave', () => { bandHeld = false; });
band.addEventListener('focusin', e => { if (!e.target.matches(':focus-visible')) return; bandHeld = true; const r = rows.find(o => o.ul.contains(e.target)); if (r) r.x = e.target.parentNode.offsetLeft - innerWidth * .2; }); band.addEventListener('focusout', () => { bandHeld = false; });
function drift(dt) {
  const dy = scrollY - lastY; lastY = scrollY; if (reduced || !bandNear) return;
  push += (clamp(dy, -60, 60) * 14 - push) * (1 - Math.exp(-dt * 6));
  rows.forEach((o, i) => { const len = o.len ||= o.ul.scrollWidth / o.run; o.x += (i ? -1 : 1) * ((bandHeld && !i ? 0 : i ? 70 : 46) + Math.abs(push)) * dt; o.x = ((o.x % len) + len) % len; o.ul.style.transform = `translate3d(${(-o.x).toFixed(1)}px,0,0)`; });
}
let stripAt = 0; (function strips(now) { requestAnimationFrame(strips); const dt = Math.min(((now || 0) - stripAt) / 1000, .05); stripAt = now || 0; if (dt > 0 && !page?.isOpen) { drift(dt); show.step(dt); world?.step(dt); } })();

/* ---------- clocks, menu ---------- */
const clock = () => { const o = { hour: '2-digit', minute: '2-digit', hour12: false }, d = new Date(); $('#tYou').textContent = d.toLocaleTimeString('en-GB', o); $('#tWe').textContent = d.toLocaleTimeString('en-GB', { ...o, timeZone: 'Asia/Taipei' }); };
clock(); setInterval(clock, 10000); $('#yr').textContent = new Date().getFullYear();
const menu = $('.menu'), openMenu = o => { $('#top').classList.toggle('open', o); menu.setAttribute('aria-expanded', o); menu.textContent = t(o ? 'close' : 'menu'); };
menu.onclick = () => openMenu(menu.getAttribute('aria-expanded') !== 'true'); const prodB = $('#prodB'), mega = o => { $('#top').classList.toggle('prod', o); prodB.setAttribute('aria-expanded', o); }; let megaT = 0; prodB.onclick = () => mega(prodB.getAttribute('aria-expanded') !== 'true');
$('#nav').onclick = e => { if (e.target.closest('a')) { openMenu(false); mega(false); } }; addEventListener('keydown', e => { if (e.key === 'Escape') { openMenu(false); mega(false); } }); document.addEventListener('click', e => { if (!e.target.closest('#nav')) mega(false); }); addEventListener('scroll', () => { if ($('#top').classList.contains('prod')) mega(false); }, { passive: true });

/* ---------- scroll → timeline ---------- */
const secs = ['hero', 'parts', 'sizes', 'range', 'process'].map(i => $('#' + i)); let marks = [], vh = 1;
// each section says with an empty box where its products may stand
function room(p) {
  const b = p.querySelector('.stagebox'), l = p.parentNode.id === 'sizes' && p.querySelector('.lede'); if (l && b.offsetWidth > p.offsetWidth * .8) return [0, 0, p.offsetWidth, l.offsetTop + 2]; return [b.offsetLeft, b.offsetTop, b.offsetWidth, b.offsetHeight];
}
function measure() { vh = innerHeight; rows.forEach(o => { o.len = 0; }); headline.fit(); stack(true); painted = null; const r = $$('.scene .pin').map(room); scene?.fit(r); marks = secs.map(s => { const a = s.offsetTop; return [a, Math.max(a + 1, a + s.offsetHeight - $('.pin').offsetHeight)]; }); }
function timeline(y) { for (let i = 0; i < marks.length; i++) { const [a, b] = marks[i], nx = marks[i + 1]?.[0] ?? b + vh; if (y < a) return 0; if (y <= b) return 2 * i + (y - a) / (b - a); if (y < nx) return 2 * i + 1 + (y - b) / (nx - b); } return 10; }
const goTo = (i, f) => { const [a, b] = marks[i]; scrollTo({ top: a + (b - a) * f }); };
$$('#parts .steps button').forEach((b, i) => b.onclick = () => goTo(1, .13 + (i + .55) * .125)); $$('#process .steps button').forEach((b, i) => b.onclick = () => goTo(4, (i + .5) / 6));

/* ---------- first screen: the last words of the headline are the box for the visitor's brand ---------- */
function headline() { const [a, b] = t('hero.h').split('{b}'), h = $('#h1'), own = $('#own'); [...h.childNodes].forEach(n => n !== own && n.remove()); const mk = (s, k) => s.split(/(\s+)/).filter(Boolean).map(w => { if (!w.trim()) return ' '; const l = el('span', { className: 'l', textContent: w }); l.style.setProperty('--i', k++); return el('span', { className: 'w' }, l); }); own.before(...mk(a, 0)); own.after(...mk(b, 5)); headline.fit(); }
headline.fit = () => { const h = $('#h1'), own = $('#own'), inp = $('#brand'), gh = $('#gh'), W = innerWidth, H = innerHeight, pad = parseFloat(getComputedStyle(h).paddingLeft) * 2, one = getComputedStyle(h).whiteSpace === 'nowrap', wide = x => { gh.textContent = x; return own.offsetWidth; };
  h.style.setProperty('--hf', '100px'); h.style.setProperty('--of', 1); const ph = wide(inp.placeholder), box = e => e.getBoundingClientRect(), room = h.clientWidth - pad, rest = one ? box(h.lastElementChild).right - box(h.firstElementChild).left - ph : 0, base = one ? Math.min(room / (rest + ph) * 98, H * .15) : Math.min(room / ph * 100, H * (H < 521 ? .115 : .082), W * .155);
  h.style.setProperty('--hf', base.toFixed(1) + 'px'); const v = inp.value || inp.placeholder, now = wide(v); h.style.setProperty('--of', Math.min(1, (one ? room - rest * base / 100 : room) / now).toFixed(3)); };
const FLOATS = [ // name, place on wide screens (% of the box, size in vw), place on upright screens, tilt, nearness, out of focus
  ['tablet', 11.5, 25, 18, 7, 14, 27, -7, 1.1], ['robot', 88.5, 22, 17, 92, 13, 27, 6, 1.2], ['watch', 16.5, 58, 13.5, 11, 88, 25, -5, 1.9], ['lamp', 82.5, 57, 12.5, 90, 86, 24, 7, 1.8], ['steel', 4.8, 62, 7.5, 0, 0, 0, 9, .7], ['mixer', 94.5, 60, 11, 0, 0, 0, -6, .9]];
$('#floats').append(...FLOATS.map(([n, x, y, z, tx, ty, tz, r, d, b], i) => { const o = el('span', { className: 'fl' + (tz ? '' : ' far') + (b ? ' soft' : '') }, el('span', {}, el('img', { src: `img/fl/${n}.webp`, alt: '', decoding: 'async' }))); for (const [k, v] of Object.entries({ x: x + '%', y: y + '%', z: z + 'vw', tx: tx + '%', ty: ty + '%', tz: tz + 'vw', r: r + 'deg', d, i, ox: ((x - 50) / 50).toFixed(2), oy: ((y - 42) / 60).toFixed(2) })) o.style.setProperty('--' + k, v); return o; }));
const look = { x: 0, y: 0, gx: 0, gy: 0 }; if (matchMedia('(hover:hover)').matches && !reduced) addEventListener('pointermove', e => { look.gx = e.clientX / innerWidth * 2 - 1; look.gy = e.clientY / innerHeight * 2 - 1; }, { passive: true });
function float(dt) { if (Math.abs(look.gx - look.x) + Math.abs(look.gy - look.y) < .002) return; const k = 1 - Math.exp(-dt * 5); look.x += (look.gx - look.x) * k; look.y += (look.gy - look.y) * k; const s = $('#floats').style; s.setProperty('--mx', look.x.toFixed(3)); s.setProperty('--my', look.y.toFixed(3)); }

/* the list beside the range: the current name stands large, the others wait small above and below it */
const upright = matchMedia('(max-width:1100px) and (orientation:portrait),(max-width:700px),(orientation:landscape) and (max-height:520px)'); let rowsH = null;
function stack(fresh) { const ul = $('#rangeStack'), L = [...ul.children]; if (upright.matches || document.documentElement.classList.contains('no3d')) { ul.style.height = ''; return; } if (fresh || !rowsH) rowsH = L.map(l => [l.firstChild.offsetHeight, l.lastChild.offsetHeight]); const S = .42, gap = innerHeight * .018, on = Math.max(0, L.findIndex(l => l.classList.contains('on'))); let y = 0; L.forEach((l, i) => { l.style.setProperty('--y', y.toFixed(1) + 'px'); y += (i === on ? rowsH[i][0] + rowsH[i][1] : rowsH[i][0] * S) + gap; }); ul.style.height = Math.max(...rowsH.map((a, i) => rowsH.reduce((t, b, j) => t + (i === j ? b[0] + b[1] : b[0] * S) + gap, 0))) + 'px'; }

const pl = $$('#parts .steps li'), ql = $$('#process .steps li'), rl = [...$('#rangeStack').children], szl = [...$('#ruler').children]; rl.forEach((l, i) => { l.querySelector('button').onclick = () => goTo(3, (i + .5) / 4); }); let last = {}, lastSize = 0;
const only = (k, list, i) => { if (last[k] === i) return; last[k] = i; const I = { parts: $('#partsI'), proc: $('#procI') }[k]; if (I) { I.classList.toggle('on', i < 0); I.classList.toggle('past', i >= 0); } list.forEach((e, j) => { e.classList.toggle('on', j === i); e.classList.toggle('past', j < i); const b = e.querySelector('button'); if (b) j === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); }); if (k === 'range') stack(); };
const RES = { HD: 'HD', FHD: 'Full HD', UHD: '4K UHD' };
const pins = $$('.scene .pin'); pins.forEach((p, i) => p.addEventListener('focusin', e => { if (p.classList.contains('off') && e.target.matches(':focus-visible')) goTo(i, i ? .3 : 0); }));
let painted = null;
function paint(T, info) {
  if (painted === T) return; painted = T;
  pins.forEach((p, i) => { const o = (i ? clamp((T - 2 * i + .3) / .25) : 1) * clamp(1 - (T - 2 * i - 1.02) / .22); p.style.opacity = o.toFixed(3); p.classList.toggle('off', o < .5); }); // the text stays where it is and gives way to the next one
  if (T < 1.5) { const e = clamp((T - .015) / .4), f = clamp((T - .8) / .2), P = pins[0]; P.style.setProperty('--e', (e * e * (1.6 - .6 * e)).toFixed(4)); P.style.setProperty('--f', (f * f * (3 - 2 * f)).toFixed(3)); P.classList.toggle('gone', e >= 1); P.classList.toggle('going', e > .3); }
  $('#top').classList.toggle('flat', T < .012);
  $('#top').classList.toggle('over', T > .82 && T < 1.3);
  only('parts', pl, T < 2.13 ? -1 : clamp(Math.floor(info.seg), 0, 5)); only('range', rl, T < 5.7 ? -1 : clamp(Math.floor((clamp(T - 6)) * 4 + .02), 0, 3)); only('proc', ql, T < 8.01 ? -1 : clamp(Math.floor(clamp(T - 8) * 6 + .02), 0, 5));
  if (T > 5.6 && T < 7.7) for (let i = 0; i < 4; i++) rl[i].style.setProperty('--f', clamp((T - 6) * 4 - i).toFixed(3)); if (T > 7.6) for (let i = 0; i < 6; i++) ql[i].style.setProperty('--f', clamp((T - 8) * 6 - i).toFixed(3)); if (T > 1.9 && T < 3.3) for (let i = 0; i < 6; i++) pl[i].style.setProperty('--f', clamp(info.seg - i).toFixed(3));
  if (T > 3 && T < 6) { const s = SIZES.reduce((a, b) => Math.abs(b - info.sz) < Math.abs(a - info.sz) ? b : a); const i = $('#inch'); i.style.setProperty('--k', clamp((info.sz - 18.5) / 63.5).toFixed(3));
    if (s !== lastSize) { lastSize = s; szl.forEach((l, j) => l.classList.toggle('on', SIZES[j] === s)); i.textContent = (lang === 'de' ? String(s).replace('.', ',') : s) + '"'; const m = DATA.filter(p => p.size === s), res = [...new Set(m.map(p => RES[p.name.match(/(UHD|FHD|HD)/)[1]]))].sort(), c = ['led', 'android', 'vidaa'].filter(c => m.some(p => p.cat === c)).map(c => tcat(c)); $('#as').textContent = `${res.join(lang === 'zh' ? '、' : ', ')}. ${t('sizes.as')} ${c.join(lang === 'zh' ? '、' : ', ')}${lang === 'zh' ? '。' : '.'}`.replace(/\. (?=可選)/, '，'); } }
}
const tcat = c => t('cat.' + c);

let scene = null; const canvas = $('#stage');
try { if (location.search.includes('no3d')) throw 0; scene = createFilm(canvas, { reduced, logo: document.querySelector('.logo svg').outerHTML }); } catch (e) { document.documentElement.classList.add('no3d'); for (const [s, id] of [['hero', 'dive-000'], ['sizes', 'room'], ['range', 'aud-010'], ['process', 'load-021']]) $(`#${s} .pin`).append(el('span', { className: 'still' }, el('img', { src: window.__IMG?.['film/' + id] || `img/film/${id}.webp`, alt: '' }))); }

const setBrand = v => { scene?.setBrand(v); $('#full').classList.toggle('own', !!v); form.elements.company.value = v; }; $('#brand').oninput = e => { headline.fit(); const v = e.target.value.trim(); setBrand(v); page.brand(v); }; $('#brand').onkeydown = e => { if (e.key === 'Enter') e.target.blur(); };

let cur = null, prev = 0, rest = 0;
function loop(now) {
  requestAnimationFrame(loop); const raw = (now - prev) / 1000; prev = now; if (page?.isOpen) return; const dt = Math.min(raw, .05), goal = timeline(scrollY);
  if (goal >= 9.98 && cur > 9.95) { cur = goal; return; } // canvas is covered: stop drawing
  cur = cur === null || reduced || Math.abs(goal - cur) > 1.6 ? goal : cur + (goal - cur) * (1 - Math.exp(-dt * 7)); if (Math.abs(goal - cur) < 1e-4) cur = goal;
  rest = Math.abs(goal - cur) > 2e-4 ? 0 : rest + raw; 
  if (cur < .6) float(dt); paint(cur, scene.frame(cur, dt)); canvas.style.opacity = 1 - clamp((cur - 9) / .24);

}
addEventListener('resize', measure);
more = extras({ $, el, t, DATA, label, shots, src, icon, reduced, toast, group: groupOf, lang: () => lang, help: o => helpO(o) }); if (packed) $('#pdf').href = 'https://btsai19.github.io/jaynics-site-test/site/jaynics-catalogue.pdf', $('#pdf').target = '_blank';
page = productPage({ more, $, el, t, spec, DATA, src, large, shots, photo, label, sub, addBtn, SCENE, sceneUrl, reduced, lively, store, toast, table, mark, lang: () => lang, group: groupOf, dock, seen: recent, refresh: () => { list(); chips(); }, brand: v => { $('#brand').value = v; headline.fit(); setBrand(v); } });
world = places({ $, el, t, DATA, SCENE, ORDER, sceneUrl, label, reduced, open: sheet, split });
let first = 'en'; try { first = localStorage.jaynicsLang || first; } catch {} const asked = new URLSearchParams(location.search).get('lang'); if (T[asked]) first = asked; else if (!T[first]) first = 'en';
setLang(first); page.route();
if (scene) { const f = document.fonts, go = () => scene.setBrand($('#brand').value.trim(), false); Promise.race([Promise.all([f.load('700 40px "Archivo"')]), new Promise(r => setTimeout(r, 1500))]).then(() => { document.documentElement.classList.add('go'); go(); measure(); setTimeout(() => scene.powerOn(), 250); requestAnimationFrame(loop); }); window.__jaynics = { scene, timeline, set: v => { cur = v; } }; } (window.__jaynics ??= {}).page = page; window.__jaynics.world = world; window.__jaynics.more = more; window.__jaynics.show = show;
addEventListener('load', measure);
