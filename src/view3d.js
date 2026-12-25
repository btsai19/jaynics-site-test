// The product page's 3D product: turn it, zoom it, walk around it while the page scrolls. One renderer, reused for every product.
import * as THREE from 'three';
import { model, setBrand } from './product3d.js';

const { PI, sin, cos, tan, abs, hypot, atan2, asin, max, min, exp, round, floor } = Math, clamp = (x, a = 0, b = 1) => min(b, max(a, x)), mix = (a, b, k) => a + (b - a) * k, ease = x => x * x * (3 - 2 * x);

function studio(r) { // soft boxes all around, so metal and glass have something to reflect
  const env = new THREE.Scene(); env.background = new THREE.Color(0x6a6a70);
  const soft = (w, h, x, y, z, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
  soft(10, 5, 0, 8, 1, 6); soft(2.4, 9, -8, 2, 3, 7); soft(2.4, 9, 8.5, 2, 1, 6); soft(14, 3, 0, 3, -9, 4); soft(5, 2, 2, 2.4, 10, 1.5); soft(30, 30, 0, -9, 0, .9);
  const pm = new THREE.PMREMGenerator(r), t = pm.fromScene(env, .03).texture; pm.dispose(); env.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); return t;
}

/* the soft shadow under the product: its outline from below, blurred twice */
function shadow(r, scene) {
  const N = 384, o = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }, A = new THREE.WebGLRenderTarget(N, N, o), B = new THREE.WebGLRenderTarget(N, N, o), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const depth = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: 'varying float d; void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); d=gl_Position.z*.5+.5; }', fragmentShader: 'varying float d; void main(){ gl_FragColor=vec4(0.,0.,0.,pow(clamp(1.-d,0.,1.),1.6)); }' });
  const blur = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: null }, s: { value: new THREE.Vector2() } }, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: 'varying vec2 u; uniform sampler2D t; uniform vec2 s; void main(){ float a=0.,w=0.; for(int i=-9;i<=9;i++){ float k=exp(-float(i*i)/32.); a+=texture2D(t,u+s*float(i)).a*k; w+=k; } gl_FragColor=vec4(0.,0.,0.,a/w); }' });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), blur), qs = new THREE.Scene(); quad.frustumCulled = false; qs.add(quad);
  const floorM = new THREE.MeshBasicMaterial({ map: A.texture, transparent: true, opacity: .62, depthWrite: false, toneMapped: false, color: 0x000000 }), plane = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), floorM); plane.rotation.x = -PI / 2; plane.renderOrder = -1; plane.position.y = -.02; scene.add(plane);
  return (box, group) => {
    const c = box.getCenter(new THREE.Vector3()), z = box.getSize(new THREE.Vector3()), w = max(z.x, z.z) * .5 + max(z.x, z.z) * .32, h = max(z.y * .34, .8); // floor picture is a little wider than the product
    cam.left = cam.bottom = -w; cam.right = cam.top = w; cam.near = 0; cam.far = h; cam.position.set(c.x, -.02, c.z); cam.up.set(0, 0, 1); cam.lookAt(c.x, 1, c.z); cam.updateProjectionMatrix();
    plane.visible = false; const env = scene.environment; scene.environment = null; scene.overrideMaterial = depth; const hid = []; group.traverse(k => { if (k.isLight || /decal|glow|glass/.test(k.material?.name || '')) { if (k.visible) { hid.push(k); k.visible = false; } } });
    const cc = r.getClearColor(new THREE.Color()), ca = r.getClearAlpha(); r.setClearColor(0, 0); r.setRenderTarget(A); r.clear(); r.render(scene, cam); scene.overrideMaterial = null; hid.forEach(k => { k.visible = true; });
    for (const k of [2.4, 1]) { blur.uniforms.t.value = A.texture; blur.uniforms.s.value.set(k / N, 0); r.setRenderTarget(B); r.clear(); r.render(qs, cam); blur.uniforms.t.value = B.texture; blur.uniforms.s.value.set(0, k / N); r.setRenderTarget(A); r.clear(); r.render(qs, cam); }
    r.setRenderTarget(null); r.setClearColor(cc, ca); scene.environment = env; plane.visible = true; plane.scale.set(w * 2, w * 2, 1); plane.position.x = c.x; plane.position.z = c.z; plane.scale.x *= -1;
  };
}

export function createViewer(canvas, { reduced = false } = {}) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); r.toneMapping = THREE.NeutralToneMapping; r.setClearColor(0xffffff, 0);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, .1, 1000), key = new THREE.DirectionalLight(0xffffff, 1.6); scene.environment = studio(r); key.position.set(-3, 7, 6); scene.add(key); const cast = shadow(r, scene);
  let tall = false, still = false, M = null, box = new THREE.Box3(), C = new THREE.Vector3(), S = new THREE.Vector3(), poses = [], W = 1, H = 1, reg = { x: 0, y: 0, w: 1, h: 1 }, regTo = null, ratio = 1, slow = 0, frames = 0;
  const v = new THREE.Vector3(), tgt = new THREE.Vector3(), now = { yaw: 0, pitch: .2, zoom: 1, t: new THREE.Vector3() };
  const hand = { yaw: 0, pitch: 0, zoom: 1, vy: 0, vp: 0, on: false, idle: 9, at: 0, used: false }; let step = 0, stepNow = 0, free = false, intro = 1, zoomTo = 1;
  const wrap = a => a - round(a / (2 * PI)) * 2 * PI;

  function drop() { if (!M) return; scene.remove(M.g); const seen = new Set(); M.g.traverse(o => { o.geometry?.dispose(); if (o.material && !seen.has(o.material)) { seen.add(o.material); for (const k of ['map', 'emissiveMap', 'normalMap', 'alphaMap']) o.material[k]?.dispose(); o.material.dispose(); } }); M = null; }
  function load(p, keep = () => true) {
    drop(); M = model(p); M.spots = M.spots.filter(keep); scene.add(M.g); M.tick?.(.016); M.g.traverse(o => { if (o.material?.name === 'screen') { o.material.polygonOffset = true; o.material.polygonOffsetFactor = o.material.polygonOffsetUnits = -2; } });
    box.setFromObject(M.g); box.getCenter(C); box.getSize(S); cast(box, M.g);
    const flat = S.y < max(S.x, S.z) * .4 && S.z > S.x * .5, long = !M.W && S.x > S.y * 2.6 && !flat; // robots: look down on them; soundbars: stay clear of the text
    poses = [{ yaw: M.wear ? -.5 : -.42, pitch: flat ? .52 : .17, zoom: M.wear ? 1.12 : 1.04, t: C.clone() }]; let last = poses[0].yaw;
    for (const s of M.spots) { const [x, y, z] = s.n, side = hypot(x, z) < .3 ? last : atan2(x, z), a = side + (hypot(x, z) < .3 ? .3 : (side > .1 ? -.34 : .34)); let yaw = last + wrap(a - last); last = yaw; const at = new THREE.Vector3(...s.at); s.p = at; s.v = new THREE.Vector3(...s.n).normalize(); poses.push({ yaw, pitch: clamp(asin(clamp(s.v.y, -1, 1)) * .72 + .14, -.05, .95), zoom: M.W ? 1.34 : M.W === undefined && M.scr ? 1.24 : long ? 1.16 : 1.42, t: C.clone().lerp(at, long ? .22 : .52) }); }
    Object.assign(hand, { yaw: 0, pitch: 0, zoom: 1, vy: 0, vp: 0, on: false, idle: 9, used: false }); zoomTo = 1; step = stepNow = 0; intro = reduced ? 0 : 1; free = false; return M;
  }
  /* how far away the camera must be for the whole product to fit the free part of the stage, from any side */
  function reach() { const half = tan(cam.fov * PI / 360), tv = half * reg.h / H, th = half * reg.w / H, rad = hypot(S.x, S.z) / 2, flatW = S.x / 2; const side = M.W ? flatW * .98 : rad; return max((S.y * .54 + rad * .16) / tv, side * 1.04 / th) + rad * .45; }
  function size(w, h, region) { regTo = region; if (!reg.set) { Object.assign(reg, region, { set: 1 }); } if (w === W && h === H) return; W = w; H = h; Object.assign(reg, region); r.setPixelRatio(ratio = min(devicePixelRatio || 1, 2) * (slow ? .75 : 1)); r.setSize(w, h, false); cam.aspect = w / h; tall = h > w; }
  function pose(f) { const i = clamp(floor(f), 0, poses.length - 1), j = min(i + 1, poses.length - 1), k = ease(clamp((f - i - .22) / .56)), a = poses[i], b = poses[j]; return { yaw: mix(a.yaw, b.yaw, k), pitch: mix(a.pitch, b.pitch, k), zoom: mix(a.zoom, b.zoom, k) - .10 * sin(k * PI), t: tgt.copy(a.t).lerp(b.t, k) }; }
  function frame(dt, f) {
    if (!M) return; if (!free) step = f; if (abs(step - hand.at) > .16 && !hand.on && !free) { const k = exp(-dt * 5); hand.yaw = wrap(hand.yaw) * k; hand.pitch *= k; zoomTo = mix(zoomTo, 1, 1 - k); hand.vy = 0; if (abs(hand.yaw) < .01) hand.at = step; }
    stepNow += (step - stepNow) * (reduced ? 1 : 1 - exp(-dt * 6)); const P = pose(free ? 0 : stepNow);
    hand.idle += dt; if (!hand.on) { hand.yaw += hand.vy * dt; hand.vy *= exp(-dt * 3.2); hand.pitch += hand.vp * dt; hand.vp *= exp(-dt * 5); if (!reduced && !still && step < .12 && hand.idle > (hand.used ? 5 : .4)) { hand.yaw += dt * .32 * clamp((hand.idle - (hand.used ? 5 : .4)) / 1.2); hand.at = step; } }
    hand.zoom += (zoomTo - hand.zoom) * (1 - exp(-dt * 9)); intro *= exp(-dt * 3.4); if (regTo) for (const k of ['x', 'y', 'w', 'h']) reg[k] += (regTo[k] - reg[k]) * (reduced ? 1 : 1 - exp(-dt * (still ? 26 : 7)));
    const pitch = clamp(P.pitch + hand.pitch, -.32, 1.45), yaw = P.yaw + hand.yaw - intro * 1.5, z = (tall ? 1 + (P.zoom - 1) * .28 : P.zoom) * hand.zoom * (1 - intro * .22), D = reach() / z; now.t.copy(P.t).lerp(C, clamp(1 - 1 / hand.zoom) * .0);
    cam.position.set(now.t.x + D * sin(yaw) * cos(pitch), now.t.y + D * sin(pitch), now.t.z + D * cos(yaw) * cos(pitch)); cam.lookAt(now.t); const R = S.length() / 2; cam.near = max(D - R * 1.7, D * .04); cam.far = D + R * 4; cam.setViewOffset(W, H, W / 2 - (reg.x + reg.w / 2), H / 2 - (reg.y + reg.h / 2), W, H);
    M.tick?.(dt); r.render(scene, cam);
  }
  const spots = () => { if (!M) return []; return M.spots.map(s => { v.copy(s.p).project(cam); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H, d = cam.position.clone().sub(s.p).normalize().dot(s.v); return { x, y, on: d > .12 }; }); };

  /* hands: drag turns, two fingers or the buttons zoom. On touch the page keeps the up-down swipe for scrolling. */
  const pts = new Map(), host = canvas.parentElement; let gap = 0, t0 = 0; // a drag may also start on one of the markers; a tap there is still a tap
  host.addEventListener('pointerdown', e => { const own = e.target === canvas; if (!M || !(own || e.target.closest('#dots')) || (e.pointerType === 'mouse' && e.button)) return; pts.set(e.pointerId, [e.clientX, e.clientY, own ? 99 : 0]); if (own) try { canvas.setPointerCapture(e.pointerId); } catch {} hand.on = hand.used = true; hand.vy = hand.vp = 0; hand.at = step; t0 = performance.now(); canvas.classList.add('held'); if (pts.size === 2) { const [a, b] = [...pts.values()]; gap = hypot(a[0] - b[0], a[1] - b[1]); } api.touched?.(); });
  host.addEventListener('pointermove', e => { const q = pts.get(e.pointerId); if (!q) return; const dx = e.clientX - q[0], dy = e.clientY - q[1]; if (q[2] < 99 && (q[2] += abs(dx) + abs(dy)) > 7) { q[2] = 99; try { canvas.setPointerCapture(e.pointerId); } catch {} } q[0] = e.clientX; q[1] = e.clientY; if (pts.size === 2) { const [a, b] = [...pts.values()], g = hypot(a[0] - b[0], a[1] - b[1]); zoomTo = clamp(zoomTo * g / (gap || g), .7, 3.2); gap = g; return; }
    const k = 5.2 / min(max(reg.w, 260), 900), n = performance.now(), s = max((n - t0) / 1000, .008); t0 = n; hand.yaw -= dx * k; hand.pitch = clamp(hand.pitch + dy * k * .8, -1.4, 1.4); hand.vy = mix(hand.vy, clamp(-dx * k / s, -9, 9), .4); hand.vp = mix(hand.vp, clamp(dy * k * .8 / s, -4, 4), .3); });
  const up = e => { if (!pts.delete(e.pointerId)) return; if (!pts.size) { hand.on = false; hand.idle = 0; if (performance.now() - t0 > 90) hand.vy = hand.vp = 0; if (reduced) hand.vy = hand.vp = 0; canvas.classList.remove('held'); } }; for (const n of ['pointerup', 'pointercancel']) host.addEventListener(n, up); canvas.addEventListener('lostpointercapture', up);
  const api = { load, size, frame, spots, drop, setBrand, zoom(k) { zoomTo = clamp(zoomTo * k, .7, 3.2); hand.idle = 0; hand.used = true; hand.at = step; }, turn(a, b = 0) { hand.yaw += a; hand.pitch = clamp(hand.pitch + b, -1.4, 1.4); hand.idle = 0; hand.used = true; hand.at = step; }, reset() { hand.yaw = wrap(hand.yaw); hand.vy = 0; hand.at = -9; zoomTo = 1; },
    set still(o) { still = o; }, set free(o) { free = o; if (!o) { hand.at = -9; zoomTo = 1; } hand.idle = 0; }, get free() { return free; }, get model() { return M; }, get zoomed() { return zoomTo; }, get state() { return { yaw: now.yaw, hand: { ...hand }, step, stepNow }; }, recast() { cast(box, M.g); },
    pace(raw) { if (slow || raw > .25) return; frames++; if (frames < 20) return; this.sum = (this.sum || 0) + raw; if (frames < 60) return; if (this.sum / 40 > .030) { slow = 1; W = 0; } frames = -400; this.sum = 0; } };
  return api;
}
