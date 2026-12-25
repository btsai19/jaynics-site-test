// The product page: a 3D product you can turn, a short tour of it while you scroll, a scene picture, photos, specs and similar products.
import { createViewer } from './view3d.js';
import { createScenic } from './scenic.js';

export function productPage(ctx) {
  const { $, el, t, spec, DATA, src, large, shots, label, sub, addBtn, SCENE, sceneUrl, reduced, lively, store, toast } = ctx;
  const dlg = $('#sheet'), pp = $('#pp'), turn = $('#turn'), copy = $('#tcopy'), view = $('#view'), flat = $('#flat'), dots = $('#dots'), hero = copy.children[0], tools = $('.tools');
  let p = null, viewer = null, none = false, steps = [], at = -1, raf = 0, last = 0, pushed = false, brand = '', scenic = null, colour = 0;
  const seen = store.list('seen'), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

  /* a spot on the model → its line in the spec sheet */
  function fact(s) {
    if (s.t !== undefined) { const li = p.secs.flatMap(([, r]) => r.filter(x => !Array.isArray(x))); const v = li[s.t]; if (!v) return null; const m = v.match(/^([^:]{3,32}):\s*(.+)$/); return m ? [spec(m[1], ctx.lang()), m[2]] : ['', v]; }
    for (const k of s.k.split('|')) for (const [, r] of p.secs) for (const x of r) if (Array.isArray(x) && x[0].toLowerCase().startsWith(k.toLowerCase())) return [spec(x[0], ctx.lang()), x[1].replace(/\s*\n\s*/g, ' ').replace(/Li-(?=ion|Poly)/g, 'Li-\u2060')];
    return null;
  }
  const act = () => viewer?.model?.act, actLabel = () => { const a = act(), b = $('#ppAct'); b.hidden = !a; if (a) { const [on, off] = t('act.' + a.k).split('|'); b.textContent = a.on ? off : on; b.setAttribute('aria-pressed', !!a.on); } };
  $('#ppAct').onclick = () => { const a = act(); if (!a) return; a.set(!a.on); actLabel(); };

  function region() { // the part of the stage the text leaves free
    const w = view.clientWidth, h = view.clientHeight, free = turn.classList.contains('free'), tall = w < 1100 && h > w, bar = 66; if (free) return { x: 0, y: bar * .6, w, h: h - bar };
    if (tall) { const y = copy.offsetTop, b = bar + 26; return { x: w * .02, y: b, w: w * .96, h: Math.max(140, y - b - 10) }; }
    const x = Math.min(copy.offsetLeft + copy.offsetWidth + 10, w * .56); return { x, y: bar, w: w - x - 24, h: h - bar - Math.min(70, h * .09) };
  }
  const span = () => Math.max(1, turn.offsetHeight - pp.clientHeight), tour = () => clamp(pp.scrollTop / span() * 1.04) * (steps.length - 1);
  const go = i => pp.scrollTo({ top: span() / 1.04 * i / Math.max(1, steps.length - 1), behavior: reduced ? 'auto' : 'smooth' });

  function build() { // texts of the tour, again after a language change
    const m = viewer?.model, facts = m ? m.spots.map((s, i) => [i, fact(s)]) : []; copy.replaceChildren(hero, ...facts.map(([, [k, v]]) => el('div', {}, k ? el('p', { className: 'k', textContent: k }) : '', el('p', { className: 'v' + (v.length > 90 ? ' long' : v.length > 34 ? ' mid' : ''), textContent: v }))));
    steps = [...copy.children]; dots.replaceChildren(...facts.map(([si, [k, v]], i) => { const b = el('button', { type: 'button', 'aria-label': k || v }, el('i')); b.dataset.s = si; b.onclick = () => go(i + 1); return b; })); turn.style.setProperty('--n', steps.length - 1); at = -1;
    $('#ppCols').replaceChildren(...(m?.colors || []).map((c, i) => { const b = el('button', { type: 'button', 'aria-label': `${t('pp.colour')} ${i + 1}`, 'aria-pressed': i === colour }); b.style.setProperty('--c', '#' + c.c.toString(16).padStart(6, '0')); b.onclick = () => { colour = i; c.set(); [...$('#ppCols').children].forEach((x, j) => x.setAttribute('aria-pressed', j === i)); }; return b; })); $('#ppCols').hidden = !m?.colors; $('#ppCols').setAttribute('aria-label', t('pp.colour'));
    view.setAttribute('aria-label', t('pp.view', { x: label(p) })); copy.querySelector('label.brand').hidden = !m; actLabel();
  }

  function fill() {
    const tab = p.cat === 'tablet' && p.desc.split(' / '), name = tab ? `${tab[0].split(' ')[0]} ${t('one.tablet')}` : label(p); $('#shName').textContent = $('#ppName').textContent = name; $('#shDesc').textContent = tab ? `${tab.join(', ')}. ${p.name}` : sub(p); document.title = `${label(p)} | Jaynics`;
    const add = addBtn(p, 'btn small'); add.id = 'shAdd'; $('#shAdd').replaceWith(add); add.addEventListener('click', () => ctx.refresh()); ctx.mark($('#ppFav'), 'fav', p.id); ctx.mark($('#ppCmp'), 'cmp', p.id);
    const S = shots(p), pic = i => { const im = $('#shImg'); im.src = large(p.id, S[i]); im.alt = label(p); $('#sheet .shot').classList.toggle('sign', S[i] !== 'm'); [...$('#shThumbs').children].forEach((b, j) => b.setAttribute('aria-pressed', i === j)); };
    $('#shThumbs').replaceChildren(...(S.length > 1 ? S.map((s, i) => { const b = el('button', { type: 'button', 'aria-label': `${i + 1} / ${S.length}` }, el('img', { src: src(p.id, s), alt: '' })); b.onclick = () => pic(i); return b; }) : [])); pic(0);
    $('#shSpecs').replaceChildren(...ctx.table(p)); const m = ctx.more.plan(p); $('#ppMoq').textContent = m ? t('pp.moq', m) : ''; $('#ppMoq').hidden = !m;
    const box = $('#ppScene'), sc = SCENE[p.id]; box.hidden = !sc; if (sc) { box.className = 'scenic ink-' + sc.ink; box.querySelector('h3').textContent = t('place.' + p.id); box.querySelector('img').src = sceneUrl(p.id, innerHeight > innerWidth ? 't' : 'l'); box.querySelector('canvas').classList.remove('on'); }
    const near = DATA.filter(x => x.id !== p.id && x.cat === p.cat).sort((a, b) => p.size ? Math.abs(a.size - p.size) - Math.abs(b.size - p.size) : 0), more = near.length < 5 ? near.concat(DATA.filter(x => x.id !== p.id && x.cat !== p.cat && ctx.group(x) === ctx.group(p)), near.length < 4 ? DATA.filter(x => SCENE[x.id] && x.id !== p.id && ctx.group(x) !== ctx.group(p)) : []) : near;
    const row = (h, L) => { const ul = el('ul', { className: 'strip' }, ...L.map(x => { const lit = el('span', { className: 'lit' }, el('img', { ...ctx.photo(x.id, shots(x)[0], '260px') })), b = el('button', { type: 'button', className: 'tile' }, lit, el('strong', { textContent: label(x) })); lively(b, lit, x); b.onclick = () => open(x); return el('li', {}, b); })), mv = d => ul.scrollBy({ left: d * ul.clientWidth * .8, behavior: reduced ? 'auto' : 'smooth' }), nav = (k, d) => { const b = el('button', { type: 'button', className: 'ico', 'aria-label': t(k) }); b.innerHTML = `<svg class="i"><use href="#i-${d < 0 ? 'prev' : 'next'}"/></svg>`; b.onclick = () => mv(d); return b; }; return [el('div', { className: 'striphead' }, el('h3', { textContent: h }), nav('pp.prev', -1), nav('pp.next', 1)), ul]; };
    const was = seen.get().filter(i => i !== p.id).map(i => DATA.find(x => x.id === i)).filter(Boolean).slice(0, 8); $('#ppAlso').replaceChildren(...row(t('pp.also'), more.slice(0, 10)), ...(was.length ? row(t('pp.seen'), was) : []));
  }

  function open(q, how = 'push') {
    const fresh = !dlg.open; p = q; colour = 0; turn.classList.remove('free'); tools.classList.remove('hide'); steps = [hero]; at = -1; copy.replaceChildren(hero); dots.replaceChildren(); turn.style.setProperty('--n', 0);
    flat.src = large(p.id, shots(p)[0]); flat.classList.remove('off'); view.classList.remove('on'); fill(); if (fresh) { dlg.showModal(); ctx.dock(dlg); } pp.scrollTop = 0; actLabel(); $('#ppAct').hidden = $('#ppCols').hidden = true;
    try { if (how === 'push') { history[fresh ? 'pushState' : 'replaceState']({ p: p.id }, '', '#p-' + p.id); if (fresh) pushed = true; } } catch {}
    $('#shName').focus({ preventScroll: true }); setTimeout(() => { seen.add(p.id); ctx.seen(); }, 0);
    if (!viewer && !none) try { if (location.search.includes('no3d')) throw 0; viewer = createViewer(view, { reduced }); viewer.touched = () => $('#thint').classList.add('off'); } catch { none = true; dlg.classList.add('flatonly'); }
    const me = p; if (viewer) requestAnimationFrame(() => setTimeout(() => { if (me !== p || !dlg.open) return; viewer.setBrand(brand); viewer.load(p, s => !!fact(s)); build(); viewer.size(view.clientWidth, view.clientHeight, region()); viewer.frame(.016, 0); setTimeout(() => { if (me === p) { view.classList.add('on'); flat.classList.add('off'); } }, 180); }, 30)); else build();
    $('#thint').classList.remove('off'); if (!raf) { last = 0; raf = requestAnimationFrame(loop); }
  }
  function shut() { if (!dlg.open) return; dlg.close(); }
  function leave() { if (turn.classList.contains('free')) return full(false); if (pushed) { pushed = false; try { history.back(); return setTimeout(shut, 120); } catch {} } try { history.replaceState(null, '', location.pathname + location.search); } catch {} shut(); }
  dlg.addEventListener('close', () => { for (const x of ['#room', '#sample']) if ($(x).open) $(x).close(); cancelAnimationFrame(raf); raf = 0; pushed = false; viewer?.drop(); document.title = t('title'); ctx.dock(document.body); ctx.refresh(); });
  dlg.addEventListener('cancel', e => { e.preventDefault(); leave(); }); $('#shX').onclick = leave;
  const route = () => { const m = location.hash.match(/^#p-(\d+)$/), q = m && DATA.find(x => x.id === +m[1]); if (q) { if (!dlg.open || p !== q) open(q, 'none'); } else if (dlg.open) { pushed = false; shut(); } }; addEventListener('popstate', route); addEventListener('hashchange', route);
  dlg.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); pushed = false; shut(); try { history.replaceState(null, '', a.getAttribute('href')); } catch {} document.querySelector(a.getAttribute('href'))?.scrollIntoView(); } });

  function full(o) { turn.classList.toggle('free', o); viewer && (viewer.free = o); const b = $('#zFull'); b.setAttribute('aria-pressed', o); b.setAttribute('aria-label', t(o ? 'pp.exit' : 'pp.full')); b.title = b.getAttribute('aria-label'); if (o) go(0); }
  $('#ppRoom').onclick = () => { ctx.more.room(p, brand); }; $('#ppSample').onclick = () => ctx.more.sample(p);
  $('#zFull').onclick = () => full(!turn.classList.contains('free')); $('#zIn').onclick = () => viewer?.zoom(1.3); $('#zOut').onclick = () => viewer?.zoom(1 / 1.3);
  view.addEventListener('wheel', e => { if (e.ctrlKey || turn.classList.contains('free')) { e.preventDefault(); viewer?.zoom(Math.exp(-e.deltaY * .0022)); } }, { passive: false }); view.addEventListener('dblclick', () => viewer?.zoom(viewer.zoomed > 1.2 ? 1 / viewer.zoomed : 1.8));
  view.addEventListener('keydown', e => { const k = { ArrowLeft: [-.35, 0], ArrowRight: [.35, 0], ArrowUp: [0, .2], ArrowDown: [0, -.2] }[e.key]; if (k) { e.preventDefault(); viewer?.turn(...k); } else if (e.key === '+' || e.key === '=') viewer?.zoom(1.25); else if (e.key === '-') viewer?.zoom(.8); });
  const setB = v => { brand = v; viewer?.setBrand(v); }; $('#ppBrand').oninput = e => { setB(e.target.value.trim()); ctx.brand(brand); }; $('#ppBrand').onkeydown = e => { if (e.key === 'Enter') e.target.blur(); };
  const zoom = $('#zoom'); zoom.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = zoom.getBoundingClientRect(); zoom.style.setProperty('--x', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%'); zoom.style.setProperty('--y', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%'); zoom.classList.add('in'); }); zoom.addEventListener('pointerleave', () => zoom.classList.remove('in')); zoom.addEventListener('click', e => { if (e.pointerType && e.pointerType !== 'mouse') { const r = zoom.getBoundingClientRect(); zoom.style.setProperty('--x', ((e.clientX - r.left) / r.width * 100) + '%'); zoom.style.setProperty('--y', ((e.clientY - r.top) / r.height * 100) + '%'); zoom.classList.toggle('in'); } });
  $('#ppCopy').onclick = async () => { const u = location.href.replace(/#.*$/, '') + '#p-' + p.id; try { await navigator.clipboard.writeText(u); toast(t('pp.copied')); } catch { const a = el('textarea', { value: u }); dlg.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); toast(ok ? t('pp.copied') : u); } };
  $('#ppPrint').onclick = () => { const w = $('.logo svg').cloneNode(true); $('#paper').replaceChildren(el('header', {}, w, el('span', { textContent: 'sales@jaynics.com   +886 (2) 8698 2088' })), el('div', { className: 'ph' }, el('div', {}, el('h1', { textContent: label(p) }), el('p', { textContent: sub(p) })), el('img', { src: large(p.id, shots(p)[0]), alt: '' })), el('div', { className: 'ps' }, ...ctx.table(p))); try { print(); } catch {} };

  /* scene picture inside the page: same drifting camera as on the front page */
  const box = $('#ppScene'), sCan = box.querySelector('canvas'); let deadScene = false;
  box.addEventListener('pointermove', e => { const r = box.getBoundingClientRect(); scenic?.look((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height * 2 - 1)); });
  function sceneFrame(dt) {
    const sc = SCENE[p.id]; if (!sc || deadScene) return; const r = box.getBoundingClientRect(), h = pp.clientHeight; if (r.top > h * 1.6 || r.bottom < -60) return;
    if (!scenic) try { scenic = createScenic(sCan, { url: k => sceneUrl(...k.split('|')), reduced }); } catch { deadScene = true; return; }
    const o = r.width / r.height < .95 ? 't' : 'l'; box.style.setProperty('--in', clamp((h - r.top) / h).toFixed(3)); if (r.top < h && scenic.frame(dt, { a: `${p.id}|${o}`, push: clamp((h * .5 - r.top) / h, -.4, 1.4), kind: sc.air })) sCan.classList.add('on'); else scenic.need(`${p.id}|${o}`);
  }

  function loop(now) {
    raf = requestAnimationFrame(loop); if (ctx.more.roomOpen) { last = 0; return; } const raw = last ? (now - last) / 1000 : .016, dt = Math.min(raw, .05); last = now; const top = pp.scrollTop, on = top < turn.offsetHeight; pp.classList.toggle('past', top > pp.clientHeight * .4);
    if (on) {
      const f = tour(), i = Math.round(f); if (i !== at) { at = i; steps.forEach((s, j) => s.classList.toggle('on', j === i)); copy.classList.toggle('deep', i > 0); }
      if (viewer?.model) { viewer.size(view.clientWidth, view.clientHeight, region()); viewer.frame(dt, f); viewer.pace(raw); const P = viewer.spots(), free = turn.classList.contains('free'); [...dots.children].forEach((b, j) => { const s = P[j]; if (!s) return; b.style.transform = `translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px)`; b.classList.toggle('on', s.on && !free && (i === 0 ? view.classList.contains('on') : j === i - 1)); b.classList.toggle('sel', j === i - 1); }); }
    }
    sceneFrame(dt);
  }
  return { open, route, build() { if (p && dlg.open) { fill(); if (viewer?.model) build(); } full(false); }, brand(v) { brand = v; $('#ppBrand').value = v; }, get isOpen() { return dlg.open; }, get viewer() { return viewer; }, get p() { return p; } };
}
