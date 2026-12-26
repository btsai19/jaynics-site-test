// The scenes on the front page: a full-screen picture that passes from place to place while you scroll.
import { createScenic } from './scenic.js';

export function places({ $, el, t, DATA, SCENE, ORDER, sceneUrl, label, reduced, open, split }) {
  const sec = $('#places'), box = $('#plBox'), img = $('#plImg'), can = $('#plView'), copy = $('#plCopy'), rail = $('#rail'), n = ORDER.length, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  let near = false, sc = null, dead = reduced, at = -1, pos = 0, ori = '', live = false; const pin = sec.firstElementChild;
  rail.append(...ORDER.map((id, i) => { const b = el('button', { type: 'button' }, el('img', { src: sceneUrl(id, 'q'), alt: '', loading: 'lazy' })); b.onclick = () => { const [a, l] = bounds(); scrollTo({ top: a + l * (i + .02) / n + (i === n - 1 ? l / n * .4 : 0), behavior: Math.abs(i - at) > 2 || reduced ? 'auto' : 'smooth' }); if (Math.abs(i - at) > 2) pos = i; }; return b; }));
  const bounds = () => { const y = sec.getBoundingClientRect().top + scrollY; return [y, Math.max(1, sec.offsetHeight - pin.offsetHeight)]; };
  $('#plGo').onclick = () => open(DATA.find(p => p.id === ORDER[at])); new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near) can.style.display = ''; }, { rootMargin: '120% 0px' }).observe(sec);
  pin.addEventListener('pointermove', e => sc?.look(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight * 2 - 1)));
  function text() { if (at < 0) return; const p = DATA.find(x => x.id === ORDER[at]); const H = $('#plH'); split(H, t('place.' + p.id)); H.classList.remove('on'); H.offsetWidth; H.classList.add('on'); $('#plP').textContent = label(p) + (p.size ? '' : `, ${p.name}`); [...rail.children].forEach((b, i) => { b.setAttribute('aria-label', label(DATA.find(x => x.id === ORDER[i]))); b.toggleAttribute('aria-current', i === at); }); }
  function step(dt) {
    if (!near) return; const r = sec.getBoundingClientRect(), vh = innerHeight, len = Math.max(1, sec.offsetHeight - pin.offsetHeight), g = clamp(-r.top / len), goal = clamp(g * n, 0, n - .001); // one equal share of the scroll for every scene
    pos += (goal - pos) * (reduced || Math.abs(goal - pos) > 2.5 ? 1 : 1 - Math.exp(-dt * 7)); const i = Math.min(Math.floor(pos), n - 1), f = pos - i, m = i < n - 1 ? clamp((f - .56) / .44) : 0, k = m * m * (3 - 2 * m), now = m > .5 ? i + 1 : i;
    const grow = clamp((vh - r.top) / vh), out = clamp((r.bottom - vh * .1) / (vh * .9)); box.style.setProperty('--g', (reduced ? 0 : 1 - Math.min(grow, out)).toFixed(3));
    const o = innerWidth / innerHeight < .95 ? 't' : 'l'; if (now !== at || o !== ori) { at = now; ori = o; const s = SCENE[ORDER[at]]; pin.dataset.ink = s.ink; img.src = sceneUrl(ORDER[at], o); text(); const b = rail.children[at]; rail.scrollTo({ left: b.offsetLeft - (rail.clientWidth - b.offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' }); }
    pin.style.setProperty('--o', reduced ? 1 : clamp(Math.abs(m - .5) * 2.6 - .3).toFixed(3)); if (dead || r.top > vh * 1.9 || r.bottom < -vh * .5) return;
    if (!sc) try { sc = createScenic(can, { url: q => sceneUrl(...q.split('|')), reduced }); } catch { dead = true; return; }
    const key = j => `${ORDER[clamp(j, 0, n - 1)]}|${o}`; if (r.top < vh && r.bottom > 0) { const w = SCENE[ORDER[m > .5 ? i + 1 : i]]; const ok = sc.frame(dt, { a: key(i), b: m > 0 ? key(i + 1) : null, m: k, push: f * .8, kind: w.air, amt: clamp(Math.abs(m - .5) * 2) }); if (ok !== live) { live = ok; can.classList.toggle('on', ok); } if (f > .15) sc.need(key(i + 1)); if (f < .3 && i) sc.need(key(i - 1)); } else sc.need(key(i));
  }
  return { step, text, get at() { return at; }, get sc() { return sc; }, goto(i) { const [a, l] = bounds(); scrollTo({ top: a + l * (i + .2) / n, behavior: 'instant' }); pos = i + .2; } };
}
