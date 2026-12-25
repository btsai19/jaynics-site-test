// What buyers expect from a supplier's website: order planner, papers per market, customer quotes, chat, newsletter, sample request, "in your room".
// Figures in PLAN and the customer quotes are examples and are marked as such on the page. Replace them with the real ones.
import { createViewer } from './view3d.js';

const PLAN = { tv: { min: 200, base: 5, per: 1600 }, tablet: { min: 500, base: 4, per: 3000 }, wear: { min: 500, base: 4, per: 4000 }, speaker: { min: 300, base: 4, per: 3000 }, home: { min: 300, base: 5, per: 2000 } };
const STEPS = [100, 200, 300, 500, 800, 1000, 1500, 2000, 3000, 5000, 8000, 10000];
export const PAPERS = { eu: ['ce', 'rohs', 'label', 'weee'], uk: ['ukca', 'ukrohs', 'uklabel'], us: ['fcc', 'ul', 'guide'], tw: ['bsmi', 'ncc'] };
const CODE = { ce: 'CE', rohs: 'RoHS', label: 'A–G', weee: 'WEEE', ukca: 'UKCA', ukrohs: 'RoHS', uklabel: 'A–G', fcc: 'FCC', ul: 'UL / ETL', guide: 'Energy\nGuide', bsmi: 'BSMI', ncc: 'NCC' };

export function extras(ctx) {
  const { $, el, t, DATA, label, shots, src, icon, reduced, group } = ctx, jump = s => $(s).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  const loc = () => ({ en: 'en-GB', zh: 'zh-TW', de: 'de-DE' })[ctx.lang()], num = n => n.toLocaleString(loc());

  /* ---------- how many, by when ---------- */
  let kind = 'tv', qty = 5; const PH = ['art', 'make', 'check', 'ship'];
  const weeks = (k, n) => [2, Math.round(PLAN[k].base + n / PLAN[k].per), 1, 5];
  $('#plBar').replaceChildren(...PH.map(p => el('li', {}, el('i'), el('strong', { 'data-t': 'plan.' + p }), el('span'))));
  function plan() {
    $('#plKind').replaceChildren(...Object.keys(PLAN).map(k => { const b = el('button', { type: 'button', textContent: t('cat.' + (k === 'tv' ? 'tvs' : k)), 'aria-pressed': k === kind }); b.onclick = () => { kind = k; plan(); }; return b; }));
    const n = STEPS[qty], w = weeks(kind, n), all = w.reduce((a, b) => a + b), low = n < PLAN[kind].min, d = new Date(Date.now() + all * 6048e5);
    $('#plQty').value = qty; $('#plQty').setAttribute('aria-valuetext', num(n)); $('#plQty').style.setProperty('--f', qty / (STEPS.length - 1)); $('#plN').textContent = num(n); $('#plMin').textContent = t(low ? 'plan.low' : 'plan.min', { n: num(PLAN[kind].min) }); $('#plMin').classList.toggle('low', low);
    $('#plWhen').textContent = t('plan.when', { d: d.toLocaleDateString(loc(), { day: 'numeric', month: 'long', year: 'numeric' }) }); $('#plAll').textContent = t('plan.weeks', { n: all });
    [...$('#plBar').children].forEach((li, i) => { li.style.flexGrow = w[i]; li.style.setProperty('--w', w[i] / all); li.style.setProperty('--o', w.slice(0, i).reduce((a, b) => a + b, 0) / all); li.lastChild.textContent = t(w[i] === 1 ? 'plan.w1' : 'plan.w', { n: w[i] }); });
  }
  $('#plQty').max = STEPS.length - 1; $('#plQty').oninput = e => { qty = +e.target.value; plan(); };
  $('#plUse').onclick = () => { $('#f-qty').value = `${num(STEPS[qty])} (${t('cat.' + (kind === 'tv' ? 'tvs' : kind))})`; jump('#quote'); ctx.toast(t('plan.used')); };

  /* ---------- papers per market ---------- */
  let market = 'eu';
  function papers() {
    $('#paChips').replaceChildren(...Object.keys(PAPERS).map(k => { const b = el('button', { type: 'button', textContent: t('mk.' + k), 'aria-pressed': k === market }); b.onclick = () => { market = k; papers(); }; return b; }));
    $('#paList').replaceChildren(...PAPERS[market].map((c, i) => { const li = el('li', {}, el('b', { textContent: CODE[c] }), el('p', { textContent: t('pa.' + c) })); li.style.setProperty('--i', i); return li; }));
  }
  $('#paAsk').onclick = () => { const m = $('#f-msg'), line = t('pa.line', { x: `${PAPERS[market].map(c => CODE[c].replace('\n', '')).join(', ')} (${t('mk.' + market)})` }); if (!m.value.includes(line)) m.value = (m.value.trim() ? m.value.trim() + '\n' : '') + line; jump('#quote'); ctx.toast(t('pa.used')); };

  /* ---------- customer quotes ---------- */
  let say = 0; const said = d => { say = (say + d + 3) % 3; words(); };
  function words() { [...$('#reList').children].forEach((e, i) => { e.classList.toggle('on', i === say); e.inert = i !== say; }); $('#reN').textContent = `${say + 1} / 3`; }
  $('#reList').replaceChildren(...[0, 1, 2].map(i => el('li', {}, el('blockquote', { 'data-t': `re.${i}` }), el('p', { 'data-t': 're.by' })))); $('#rePrev').onclick = () => said(-1); $('#reNext').onclick = () => said(1);

  /* ---------- chat with ready-made answers ---------- */
  const card = $('#helpCard'), log = $('#chLog'), talk = []; let typing = 0;
  const ANS = { brand: ['faq.0.a'], box: ['faq.1.a'], check: ['faq.2.a', '#papers'], menu: ['faq.3.a'], price: ['faq.5.a', '#quote'], time: ['ch.time', '#plan'], sample: ['ch.sample', '#catalogue'], cert: ['ch.cert', '#papers'], none: ['ch.none', '#quote'] };
  const WORDS = [['sample', /sampl|muster|probe|樣品|打樣/], ['cert', /certif|\bce\b|fcc|rohs|zertif|認證|證書|文件/], ['time', /minimum|moq|how (long|many)|lead|deliver|ship|mindest|liefer|dauer|wie lange|最低|起訂|交期|多久|出貨/], ['price', /pric|cost|quote|\$|preis|kost|angebot|價|报|報|多少錢/], ['box', /box|manual|packag|karton|verpack|anleitung|包裝|說明書/], ['menu', /langu|menu|sprach|menü|語言|選單/], ['check', /quali|inspect|test|prüf|品質|檢驗|測試/], ['brand', /brand|logo|oem|odm|marke|品牌|商標/]];
  const ASK = ['brand', 'time', 'sample', 'price'];
  function chat() {
    log.replaceChildren(el('p', { className: 'you', textContent: t('ch.hi') }), ...talk.map(m => { if (m.me) return el('p', { className: 'me', textContent: m.k ? t('ch.q.' + m.k) : m.me }); const [a, to] = ANS[m.k], p = el('p', { className: 'you', textContent: t(a) }); if (to) { const b = el('button', { type: 'button', className: 'link', textContent: t('ch.go' + to) }); b.onclick = () => { ctx.help(false); jump(to); }; p.append(b); } return p; }), ...(typing ? [el('p', { className: 'you dots', 'aria-label': t('ch.wait') }, el('i'), el('i'), el('i'))] : []));
    $('#chAsk').replaceChildren(...ASK.filter(k => !talk.some(m => m.me && m.k === k)).map(k => { const b = el('button', { type: 'button', textContent: t('ch.q.' + k) }); b.onclick = () => put('x', k); return b; })); log.scrollTop = 1e5;
  }
  function put(me, k) { talk.push({ me, k }); const a = k || (WORDS.find(([, r]) => r.test(me.toLowerCase())) || ['none'])[0]; typing++; chat(); setTimeout(() => { typing--; talk.push({ k: a }); chat(); }, reduced ? 0 : 750); }
  $('#chForm').onsubmit = e => { e.preventDefault(); const i = $('#chIn'), v = i.value.trim(); if (!v) return; i.value = ''; put(v); };

  /* ---------- newsletter ---------- */
  $('#news').onsubmit = e => { e.preventDefault(); const i = $('#nwIn'), ok = i.value.trim() && i.checkValidity(); i.setAttribute('aria-invalid', !ok); $('#nwSt').textContent = t(ok ? 'nw.ok' : 'nw.err'); if (ok) i.value = ''; else i.focus(); };

  /* ---------- ask for a sample ---------- */
  const sd = $('#sample'), sf = $('#saForm'); let sp = null;
  function sample(p) { sp = p; $('#saImg').src = src(p.id, shots(p)[0]); $('#saName').textContent = label(p); $('#saModel').textContent = p.name; sd.classList.remove('done'); $('#saSt').textContent = ''; for (const [a, b] of [['s-name', 'f-name'], ['s-mail', 'f-email']]) if (!$('#' + a).value) $('#' + a).value = $('#' + b).value; sd.showModal(); }
  sf.onsubmit = e => { e.preventDefault(); let bad = null; for (const id of ['s-name', 's-mail', 's-addr']) { const i = $('#' + id), no = !i.value.trim() || !i.checkValidity(); i.setAttribute('aria-invalid', no); if (no) bad ??= i; } if (bad) { $('#saSt').textContent = t('sa.err'); return bad.focus(); } sd.classList.add('done'); $('#saOk').focus(); };
  $('#saX').onclick = $('#saOk').onclick = () => sd.close(); sd.onclick = e => { if (e.target === sd) sd.close(); };

  /* ---------- in your room: the 3D product over the camera picture, or over a photo ---------- */
  const rd = $('#room'), vid = $('#roVid'), pic = $('#roPic'), can = $('#roView'), pad = $('#roPad'); let viewer = null, raf = 0, last = 0, stream = null, rp = null, P = { x: .5, y: .58, s: .5 }, dead = false, asked = 0;
  const msg = k => { const m = $('#roMsg'); m.hidden = !k; if (k) m.firstElementChild.textContent = t(k); };
  function stop() { stream?.getTracks().forEach(x => x.stop()); stream = null; vid.srcObject = null; }
  async function camera() {
    const n = ++asked; msg('ro.wait'); try { const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false }); if (!rd.open || n !== asked) return s.getTracks().forEach(x => x.stop()); stream = s; vid.srcObject = s; rd.dataset.on = 'cam'; await vid.play().catch(() => {}); msg(''); hint(); }
    catch { if (rd.open && n === asked) { rd.dataset.on = ''; msg('ro.no'); } }
  }
  const hint = () => { const h = $('#roHint'); h.classList.add('on'); clearTimeout(hint.t); hint.t = setTimeout(() => h.classList.remove('on'), 5000); };
  function room(p, brand) {
    rp = p; P = { x: .5, y: .58, s: p.size ? .62 : .46 }; rd.dataset.on = ''; rd.showModal(); $('#roName').textContent = label(p);
    if (!viewer && !dead) try { viewer = createViewer(can, { reduced }); viewer.still = true; } catch { dead = true; }
    viewer?.setBrand(brand); viewer?.load(p, () => false); camera(); last = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  const area = () => { const w = can.clientWidth, h = can.clientHeight, s = P.s * Math.min(w, h) * 1.5; return { x: P.x * w - s / 2, y: P.y * h - s / 2, w: s, h: s }; };
  function draw(dt) { viewer.size(can.clientWidth, can.clientHeight, area()); viewer.frame(dt, 0); }
  function loop(now) { raf = requestAnimationFrame(loop); const dt = Math.min(last ? (now - last) / 1000 : .016, .05); last = now; if (viewer?.model) draw(dt); }
  const pts = new Map(); let two = null; const pair = () => { const [a, b] = [...pts.values()]; return { d: Math.hypot(a[0] - b[0], a[1] - b[1]), r: Math.atan2(b[1] - a[1], b[0] - a[0]) }; };
  pad.addEventListener('pointerdown', e => { pts.set(e.pointerId, [e.clientX, e.clientY]); try { pad.setPointerCapture(e.pointerId); } catch {} two = pts.size === 2 ? pair() : null; $('#roHint').classList.remove('on'); });
  pad.addEventListener('pointermove', e => { const q = pts.get(e.pointerId); if (!q) return; const dx = e.clientX - q[0], dy = e.clientY - q[1]; q[0] = e.clientX; q[1] = e.clientY; if (pts.size === 2 && two) { const n = pair(); size(n.d / (two.d || 1)); let a = n.r - two.r; a -= Math.round(a / (2 * Math.PI)) * 2 * Math.PI; viewer?.turn(-a); two = n; } else if (e.shiftKey) viewer?.turn(-dx * .01); else { P.x = Math.min(1, Math.max(0, P.x + dx / pad.clientWidth)); P.y = Math.min(1, Math.max(0, P.y + dy / pad.clientHeight)); } });
  for (const n of ['pointerup', 'pointercancel']) pad.addEventListener(n, e => { pts.delete(e.pointerId); two = null; });
  const size = k => { P.s = Math.min(1.6, Math.max(.12, P.s * k)); }; pad.addEventListener('wheel', e => { e.preventDefault(); size(Math.exp(-e.deltaY * .0016)); }, { passive: false });
  $('#roL').onclick = () => viewer?.turn(-.4); $('#roR').onclick = () => viewer?.turn(.4); $('#roIn').onclick = () => size(1.18); $('#roOut').onclick = () => size(1 / 1.18); $('#roCam').onclick = () => { stop(); camera(); };
  const file = $('#roFile'); for (const b of ['#roUse', '#roUse2']) $(b).onclick = () => file.click();
  file.onchange = () => { const f = file.files[0]; file.value = ''; if (!f) return; asked++; const u = URL.createObjectURL(f); pic.onload = () => { stop(); rd.dataset.on = 'pic'; msg(''); hint(); URL.revokeObjectURL(pic._u); pic._u = u; }; pic.onerror = () => { URL.revokeObjectURL(u); msg('ro.bad'); }; pic.src = u; };
  $('#roShot').onclick = () => { // the picture you see, saved as a file; it never leaves the device
    const on = rd.dataset.on, m = on === 'cam' ? vid : on === 'pic' ? pic : null, w = can.width, h = can.height, c = el('canvas', { width: w, height: h }), g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
    if (m) { const a = m.videoWidth || m.naturalWidth, b = m.videoHeight || m.naturalHeight, k = Math.max(w / a, h / b); g.drawImage(m, (w - a * k) / 2, (h - b * k) / 2, a * k, b * k); } if (viewer?.model) { draw(0); g.drawImage(can, 0, 0); }
    c.toBlob(b => { const a = el('a', { href: URL.createObjectURL(b), download: `jaynics-${rp.id}.jpg` }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); ctx.toast(t('ro.saved')); }, 'image/jpeg', .92); };
  $('#roX').onclick = () => rd.close(); rd.addEventListener('close', () => { asked++; stop(); cancelAnimationFrame(raf); viewer?.drop(); pts.clear(); });

  return { sample, room, chat, get roomOpen() { return rd.open; }, get place() { return P; }, plan: p => { const k = group(p); return PLAN[k] && { n: num(PLAN[k].min), w: weeks(k, PLAN[k].min).reduce((a, b) => a + b) }; }, text() { plan(); papers(); words(); chat(); } };
}
