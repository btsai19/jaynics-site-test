// Scroll position is the timeline. T runs 0..10: even→odd = inside a section, odd→even = the hand-over to the next one.
import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import * as B from './models.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const track = (T, k) => { // [[t, v|[...]], ...] eased between keys
  if (T <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (T < k[i][0]) { const [a, u] = k[i - 1], [b, v] = k[i], s = ss(a, b, T); return Array.isArray(u) ? u.map((x, j) => mix(x, v[j], s)) : mix(u, v, s); }
  return k[k.length - 1][1];
};
export const SIZES = [18.5, 21.5, 24, 25, 32, 40, 43, 50, 55, 58, 65, 70, 75, 82];
export const PARTS = ['panel', 'light', 'board', 'ports', 'sound', 'cover'];
const TX = 0, TAB = 8.5, WAT = 15.5, AUD = 23, VAC = 32, FAM = 46;   // where each set stands on the long floor

export function createScene(canvas, { reduced = false } = {}) {
  const small = Math.min(innerWidth, innerHeight) < 600 || matchMedia('(pointer:coarse)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xffffff); scene.fog = new THREE.Fog(0xffffff, 14, 30);
  const camera = new THREE.PerspectiveCamera(26, 1, .1, 260);

  /* studio: soft boxes, only visible as reflections */
  {
    const env = new THREE.Scene(); const soft = (w, h, x, y, z, c, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
    env.background = new THREE.Color(0x55555a);
    soft(10, 5, 0, 8, 1, 0xffffff, 5); soft(2.4, 9, -8, 2, 3, 0xffffff, 6); soft(2.4, 9, 8.5, 2, 1, 0xffffff, 5); soft(14, 3, 0, 3, -9, 0xffffff, 3); soft(5, 2, 2, 2.4, 10, 0xffffff, 1.4); soft(30, 30, 0, -9, 0, 0xffffff, .9);
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(env, .035).texture; scene.environmentIntensity = 1.0; pm.dispose();
  }
  const key = new THREE.DirectionalLight(0xffffff, 1.7); key.position.set(-3, 7, 6); scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(0xffffff, 1.0); rim.position.set(5, 4, -6); scene.add(rim, rim.target);

  /* wet black floor */
  const floor = new Reflector(new THREE.PlaneGeometry(90, 40), {
    textureWidth: small ? 384 : 900, textureHeight: small ? 512 : 560, clipBias: .002, multisample: small ? 0 : 4,
    shader: {
      name: 'WetFloor', uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, uF: { value: 26 }, uK: { value: .26 } },
      vertexShader: 'uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW; void main(){ vUv=textureMatrix*vec4(position,1.); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `uniform sampler2D tDiffuse; uniform vec3 color; uniform float uK,uF; varying vec4 vUv; varying vec3 vW;
        void main(){ vec2 u=vUv.xy/vUv.w; vec3 c=vec3(0.); float s=0.;
          for(int i=-5;i<=5;i++){ float f=float(i), k=exp(-f*f*.09); c+=texture2D(tDiffuse,u+vec2(f*.0011,f*.0062)).rgb*k; c+=texture2D(tDiffuse,u+vec2(-f*.0024,f*.0030)).rgb*k; s+=2.*k; }
          c=min(c/s,1.); float d=length(vW-cameraPosition); c=mix(vec3(1.),c,uK*smoothstep(uF,uF*.42,d));
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`,
    },
  });
  floor.rotation.x = -Math.PI / 2; floor.position.set(22, 0, 0); scene.add(floor);

  /* ---------- pictures that carry the visitor's brand ---------- */
  let brand = ''; // empty: the Jaynics logo
  const mask = B.canvasTex(small ? 1600 : 2560, small ? 900 : 1440, (g, w, h, name = '') => { B.brandText(g, name, w / 2, h * .42, w * (name ? .78 : .62), h * .24, { weight: 700, stretch: 'ultra-expanded' }); });
  const badge = B.canvasTex(1024, 96, (g, w, h, name = '') => { B.brandText(g, name, w / 2, h * .54, w * .94, name ? 74 : 60, { dark: '#f1f1f4', red: '#ff2433', weight: 700, stretch: 'expanded' }); });
  const tabT = B.canvasTex(1280, 800, (g, w, h, name = '') => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) { const f = i / 25, y = x => h * (.70 + .07 * Math.sin(x * .0026 + i * .10) + (f - .5) * (-.10 - .62 * Math.pow(x / w, 2.6))); g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 16) g.lineTo(x, y(x)); g.lineTo(w, h); g.fillStyle = `rgba(${200 + 50 * f},${20 * f},${18 + 22 * f},.085)`; g.fill(); g.beginPath(); for (let x = 0; x <= w; x += 16) g.lineTo(x, y(x)); g.lineWidth = 2; g.strokeStyle = `rgba(${200 + 40 * f},0,20,.4)`; g.stroke(); }
    g.fillStyle = '#0b0b0c'; B.fitText(g, '10:09', 74, 150, 460, 190, { weight: 600, align: 'left', stretch: 'normal' });
    B.brandText(g, name, w - (name ? 350 : 300), 152, name ? 560 : 440, name ? 110 : 120, { weight: 700 });
    g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.roundRect(w / 2 - 440, h - 196, 880, 164, 50); g.fill();
    ['#0b0b0c', '#e60012', '#ffffff', '#0b0b0c', '#e60012', '#ffffff'].forEach((c, i) => { const x = w / 2 - 402 + i * 139, y = h - 168, on = c === '#ffffff' ? '#e60012' : '#fff'; g.fillStyle = c; g.beginPath(); g.roundRect(x, y, 108, 108, 30); g.fill(); g.fillStyle = on; g.beginPath(); if (i % 3 === 0) g.arc(x + 54, y + 54, 22, 0, 7); else if (i % 3 === 1) { g.moveTo(x + 42, y + 32); g.lineTo(x + 76, y + 54); g.lineTo(x + 42, y + 76); } else g.roundRect(x + 32, y + 32, 44, 44, 10); g.fill(); });
  });
  const watchT = B.canvasTex(1024, 1024, (g, w, h, name = '') => {
    const c = 320; g.save(); g.scale(w / 640, h / 640); g.fillStyle = '#060607'; g.beginPath(); g.arc(c, c, c, 0, 7); g.fill(); g.lineCap = 'round'; g.lineWidth = 22;
    [['#ff1a2c', .78, 294], ['#ffffff', .58, 263], ['#85858d', .86, 232]].forEach(([k, v, r]) => { g.strokeStyle = k + '33'; g.beginPath(); g.arc(c, c, r, 0, 7); g.stroke(); g.strokeStyle = k; g.beginPath(); g.arc(c, c, r, -Math.PI / 2, -Math.PI / 2 + v * Math.PI * 2); g.stroke(); });
    g.fillStyle = '#fff'; B.fitText(g, '10:09', c, c - 34, 340, 150, { weight: 600, stretch: 'normal' }); B.brandText(g, name, c, c + 84, name ? 290 : 240, name ? 46 : 60, { dark: name ? '#ff3b46' : '#fff', red: '#ff2433', weight: 650 }); g.restore();
  });
  const ledT = B.canvasTex(192, 64, (g, w, h, s = 'bt') => { g.fillStyle = '#ff2a2a'; const seg = (x, m) => { const p = [[4, 0, 22, 5], [24, 4, 5, 22], [24, 30, 5, 22], [4, 51, 22, 5], [0, 30, 5, 22], [0, 4, 5, 22], [4, 25, 22, 5]]; m.split('').forEach((b, i) => { if (b === '1') g.fillRect(x + p[i][0], 4 + p[i][1], p[i][2], p[i][3]); }); }; const F = { b: '0011111', t: '0001111', 4: '0110011', 0: '1111110', ' ': '0000000' }; (' ' + s + ' ').slice(0, 4).split('').forEach((c, i) => seg(8 + i * 45, F[c] || F[' '])); });
  const cubeT = B.canvasTex(768, 192, (g, w, h, name = '') => { B.brandText(g, name, w / 2, h / 2, w * .96, name ? 140 : 112, { dark: '#fff', red: '#fff', weight: 700 }); }); // on dark and coloured shells
  const markT = B.canvasTex(1024, 256, (g, w, h, name = '') => { B.brandText(g, name, w / 2, h / 2, w * .96, name ? 190 : 150, { weight: 700 }); }); // on light shells, in the logo's own colours
  const kraftBase = (g, w, h) => { g.fillStyle = '#b98a59'; g.fillRect(0, 0, w, h); let s = 11; for (let i = 0; i < 2600; i++) { s = (s * 16807) % 2147483647; const x = s % w, y = (s >> 9) % h; g.fillStyle = i % 2 ? 'rgba(70,40,15,.10)' : 'rgba(255,230,190,.10)'; g.fillRect(x, y, 14, 1.4); } };
  const INK = '#1c130b';
  const marks = (g, x, y, s) => { g.strokeStyle = g.fillStyle = INK; g.lineWidth = s * .05; const b = i => x + i * s * 1.25;
    for (let i = 0; i < 3; i++) g.strokeRect(b(i), y, s, s);
    for (const d of [.3, .7]) { g.beginPath(); g.moveTo(b(0) + s * d, y + s * .14); g.lineTo(b(0) + s * (d + .16), y + s * .4); g.lineTo(b(0) + s * (d - .16), y + s * .4); g.fill(); g.fillRect(b(0) + s * (d - .05), y + s * .38, s * .1, s * .36); } g.fillRect(b(0) + s * .12, y + s * .8, s * .76, s * .06);
    g.beginPath(); g.moveTo(b(1) + s * .28, y + s * .14); g.lineTo(b(1) + s * .72, y + s * .14); g.quadraticCurveTo(b(1) + s * .72, y + s * .56, b(1) + s * .54, y + s * .58); g.lineTo(b(1) + s * .54, y + s * .8); g.lineTo(b(1) + s * .7, y + s * .86); g.lineTo(b(1) + s * .3, y + s * .86); g.lineTo(b(1) + s * .46, y + s * .8); g.lineTo(b(1) + s * .46, y + s * .58); g.quadraticCurveTo(b(1) + s * .28, y + s * .56, b(1) + s * .28, y + s * .14); g.fill();
    g.beginPath(); g.arc(b(2) + s * .5, y + s * .5, s * .36, Math.PI, 0); g.fill(); g.fillRect(b(2) + s * .47, y + s * .45, s * .06, s * .36); };
  const frontT = B.canvasTex(1440, 920, (g, w, h, name = '') => { kraftBase(g, w, h); B.brandText(g, name, w / 2, h * .37, w * (name ? .82 : .74), 250, { dark: INK, weight: 800, stretch: 'ultra-expanded' }); g.fillStyle = INK; g.fillRect(90, h * .66, w - 180, 5); B.fitText(g, '55″  4K UHD LED TV', 90, h * .78, 720, 62, { weight: 700, align: 'left' }); g.font = '500 28px "Hanken Grotesk",sans-serif'; g.fillText('3840 x 2160   DVB-T2/C/S2   CI+', 92, h * .865); marks(g, w - 470, h * .72, 108); });
  const sideT = B.canvasTex(256, 920, (g, w, h, name = '') => { kraftBase(g, w, h); g.fillStyle = INK; g.save(); g.translate(w * .5, h * .36); g.rotate(-Math.PI / 2); B.brandText(g, name, 0, 0, h * .56, 110, { dark: INK, weight: 800, stretch: 'expanded' }); g.restore(); g.fillStyle = INK; let x = 34; let s = 5; while (x < w - 34) { s = (s * 16807) % 2147483647; const k = 2 + s % 6; g.fillRect(x, h * .74, k, 150); x += k + 2 + (s >> 5) % 5; } });
  const topT = B.canvasTex(1440, 256, (g, w, h) => { kraftBase(g, w, h); g.fillStyle = 'rgba(224,192,146,.9)'; g.fillRect(0, h / 2 - 30, w, 60); g.fillStyle = 'rgba(60,35,12,.6)'; g.fillRect(0, h / 2 - 1.5, w, 3); });
  const branded = [mask, badge, tabT, watchT, cubeT, markT, frontT, sideT];

  /* ---------- the cast ---------- */
  const screen = B.screenMaterial(mask), S = screen.uniforms;
  const tv = B.buildTV(screen, badge, small), L = tv.L; const TVY = B.H / 2 + .36; scene.add(tv.group);
  const body = new THREE.Group(); // panel centre sits at TVY above the floor
  tv.group.children.slice().forEach(c => body.add(c)); body.position.y = TVY; tv.group.add(body);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(9, 5.6), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, uniforms: { uK: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u; uniform float uK; void main(){ float d=length(u*vec2(1.,1.05)); float a=pow(clamp(1.-d,0.,1.),2.2); vec3 c=mix(vec3(.10,.09,.50),vec3(.42,.05,.30),smoothstep(-.6,.7,u.x)); gl_FragColor=vec4(c*a*uK,1.);} ' }));
  halo.visible = false;

  const ghosts = SIZES.map(s => { const k = s / 55, w = (B.W + .07) * k, h = (B.H + .07) * k, t = .011, m = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, toneMapped: false }), g = new THREE.Group(); const e = (a, b, x, y) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(a, b), m); q.position.set(x, y, 0); g.add(q); }; e(w, t, 0, 0); e(w, t, 0, h); e(t, h, -w / 2, h / 2); e(t, h, w / 2, h / 2); g.position.set(0, .3 * k, -.12); g.userData.m = m; scene.add(g); return g; });

  const tablet = B.buildTablet(tabT), watch = B.buildWatch(watchT), audio = B.buildAudio(ledT, cubeT, markT), vac = B.buildVac(markT), bin = B.buildBin(markT), pur = B.buildPurifier(cubeT);
  for (const o of [tablet, watch, audio, vac, bin, pur]) scene.add(o.group);

  /* soft contact shadows: what keeps things standing on a white floor */
  const shT = B.canvasTex(256, 256, g => { const r = g.createRadialGradient(128, 128, 0, 128, 128, 128); for (let i = 0; i <= 10; i++) r.addColorStop(i / 10, `rgba(0,0,0,${Math.pow(1 - i / 10, 1.7)})`); g.fillStyle = r; g.fillRect(0, 0, 256, 256); });
  const shadow = () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shT, transparent: true, depthWrite: false, toneMapped: false, fog: false })); m.rotation.order = 'YXZ'; m.rotation.x = -Math.PI / 2; m.position.y = .004; m.renderOrder = 1; scene.add(m); return m; };
  const sh = Object.fromEntries(['tv', 'tab', 'wat', 'bar', 'sub', 'vac', 'bin', 'pur', 'box'].map(k => [k, shadow()])), shC = [0, 1, 2, 3].map(shadow);
  const cast = (m, on, x, z, w, d, o, ry = 0) => { m.visible = on && o > .01; if (!m.visible) return; m.position.x = x; m.position.z = z; m.scale.set(w, d, 1); m.rotation.y = ry; m.material.opacity = o; };

  /* floor dust: jumps to the sound, gets cleaned by the robot */
  const X0 = 19, X1 = 36.4, Z0 = -2.6, Z1 = 2.08, DX = small ? .15 : .115; const dp = [];
  for (let z = Z0; z <= Z1; z += DX) for (let x = X0 + ((z / DX) & 1 ? DX / 2 : 0); x <= X1; x += DX) dp.push(x + (Math.random() - .5) * .03, .012, z + (Math.random() - .5) * .03);
  const LANE = { x0: 29.6, x1: 34.3, z0: 1.5, dz: -1.22, n: 3 }; LANE.len = LANE.x1 - LANE.x0;
  const dustU = { uT: { value: 0 }, uAmp: { value: 0 }, uS: { value: -1 }, uK: { value: 1 }, uPx: { value: 1 } };
  const dustG = new THREE.BufferGeometry(); dustG.setAttribute('position', new THREE.Float32BufferAttribute(dp, 3));
  const dust = new THREE.Points(dustG, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, toneMapped: false, uniforms: dustU,
    vertexShader: `uniform float uT,uAmp,uS,uPx; varying float vA; varying vec3 vC;
      void main(){ vec3 p=position; vec2 d=p.xz-vec2(${AUD.toFixed(1)}+.0,.0); float r=length(d*vec2(.72,1.)); float w=sin(r*7.-uT*6.5)*exp(-r*.32);
        float near=smoothstep(7.5,3.5,abs(p.x-${AUD.toFixed(1)}-.3)); p.y+=max(w,0.)*.30*uAmp*near;
        vA=.46+.54*max(w,0.)*uAmp*near; vC=mix(vec3(.42),vec3(.90,.0,.07),smoothstep(.02,.45,max(w,0.)*uAmp*near));
        float row=floor((p.z-${LANE.z0.toFixed(2)})/(${LANE.dz.toFixed(2)})+.5); float inside=step(-.5,row)*step(row,${(LANE.n - 1).toFixed(1)}+.5)*step(${(LANE.x0 - .8).toFixed(2)},p.x)*step(p.x,40.);
        float dir=mod(row,2.); float s=row*${LANE.len.toFixed(2)}+(dir<.5? p.x-${LANE.x0.toFixed(2)} : ${LANE.x1.toFixed(2)}-p.x);
        if(row<.5) s=p.x-${LANE.x0.toFixed(2)};
        vA*=1.-step(abs(p.x-23.),1.95)*step(-1.85,p.z)*step(p.z,.42); vA*=1.-inside*smoothstep(s-.05,s+.25,uS);
        vA*=smoothstep(${X0.toFixed(1)},${(X0 + 2).toFixed(1)},p.x)*smoothstep(${X1.toFixed(1)},${(X1 - 1.6).toFixed(1)},p.x);
        vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=uPx*(.038+.03*max(w,0.)*uAmp*near)/-m.z; }`,
    fragmentShader: 'varying float vA; varying vec3 vC; uniform float uK; void main(){ vec2 q=abs(gl_PointCoord-.5); float d=q.x+q.y; if(d>.5) discard; gl_FragColor=vec4(vC,vA*uK); }',
  }));
  dust.frustumCulled = false; scene.add(dust);

  /* cartons */
  const carton = B.buildCarton(frontT, sideT, topT); scene.add(carton.group);
  const NC = small ? 44 : 74, cartons = new THREE.InstancedMesh(new THREE.BoxGeometry(B.CW, B.CH, B.CD), carton.solid, NC); cartons.frustumCulled = false; scene.add(cartons);
  const gate = new THREE.Group(); { const m = new THREE.MeshBasicMaterial({ color: 0xe60012, toneMapped: false, transparent: true }); gate.userData.m = m; const b = (w, h, x, y) => gate.add(new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), m).translateX(x).translateY(y)); b(.05, 3.1, -1.05, 1.55); b(.05, 3.1, 1.05, 1.55); b(2.15, .05, 0, 3.1); }
  scene.add(gate); const sweep = new THREE.PointLight(0xff2030, 0, 5, 1.6); scene.add(sweep);

  /* ---------- camera: a target, an angle, and how much world must fit in the stage ---------- */
  const VIEW = [ // T, [x,y,z, yaw,pitch, width,height]
    [0, [TX, 1.04, 0, 0, .10, 9.15, 2.7]], [.25, [TX, 1.04, 0, 0, .10, 9.15, 2.7]], [1, [TX, 1.2, 0, 0, .09, 4.0, 3.0]],
    [2, [TX, 1.25, 0, .0, .15, 4.6, 3.3]], [3, [TX, 1.25, 0, 0, .12, 4.4, 3.2]],
    [3.8, [TX, 1.42, 0, 0, .035, 5.5, 3.5]], [5, [TX, 1.42, 0, 0, .035, 5.5, 3.5]],
  ];
  const EX = [ // teardown, in the TV's own space, by part 0..6
    [-1, [0, 0, 0, 0, .15, 4.6, 3.3]], [-.35, [0, .02, -.2, .0, .2, 5.3, 3.5]], [.12, [0, .02, -.2, .02, .2, 5.2, 3.5]], [.55, [0, .05, .9, .06, .10, 3.9, 2.6]], [.9, [0, .05, .8, .06, .10, 3.8, 2.6]],
    [1.4, [0, .02, .1, .10, .12, 3.8, 2.6]], [1.9, [0, .02, .1, .06, .12, 3.7, 2.5]], [2.4, [.08, -.02, -.6, .06, .10, 3.0, 2.1]], [2.85, [.15, -.05, -.6, -.02, .08, 2.6, 1.9]],
    [3.3, [.55, -.42, -.5, -.34, .12, 1.5, 1.0]], [3.85, [.62, -.42, -.5, -.02, .14, 1.45, .95]], [4.35, [0, -.42, -.6, .05, .03, 3.4, 1.9]], [4.85, [0, -.42, -.6, .16, .03, 3.3, 1.9]],
    [5.45, [.12, -.80, .05, .16, .05, 1.35, .9]], [6.1, [.10, -.80, .05, -.02, .05, 1.3, .86]], [7, [0, 0, 0, 0, .12, 4.4, 3.2]],
  ];
  const RV = [ // the long dolly through the range
    [0, [TAB, 1.12, 0, .0, .09, 3.0, 2.3]], [.8, [TAB, 1.12, 0, -.08, .09, 2.9, 2.25]],
    [1.12, [WAT, 1.18, -.3, .0, .06, 2.5, 2.4]], [1.8, [WAT, 1.18, -.3, .06, .06, 2.4, 2.3]],
    [2.12, [AUD, .75, -.4, .14, .22, 4.6, 2.9]], [2.8, [AUD, .75, -.4, -.12, .24, 4.4, 2.8]],
    [3.14, [VAC, .55, 0, .10, .42, 5.6, 3.6]], [4, [VAC, .55, 0, -.06, .40, 5.6, 3.6]],
  ];
  const PV = [ // process, by step 0..6
    [-.6, [FAM + .1, 1.05, 0, 0, .13, 7.0, 3.7]], [.55, [FAM + .1, 1.05, 0, 0, .13, 6.6, 3.6]], [1.05, [FAM, 1.2, 0, 0, .08, 4.1, 3.0]], [1.7, [FAM, 1.2, 0, .05, .08, 4.0, 2.9]],
    [2.05, [FAM, 2.0, 0, .30, .22, 5.0, 5.0]], [2.45, [FAM, 1.9, 0, .32, .26, 5.0, 5.0]], [2.95, [FAM, 1.2, 0, .22, .16, 4.7, 3.3]],
    [3.35, [FAM + 1.2, 1.1, 0, -.85, .30, 8.2, 5.2]], [4.05, [FAM + .6, 1.1, 0, -.95, .28, 7.4, 4.8]], [4.8, [FAM + .4, 1.2, 0, -.80, .22, 6.4, 4.3]],
    [5.25, [FAM, 4.2, 0, -.34, .14, 16, 10.6]], [6, [FAM, 4.4, 0, -.16, .10, 21, 11.6]],
  ];

  let level = 0, moving = false, turn = 0, w = 1, h = 1, stage = [0, 0, 1, 1];
  /* where products may live, as x, y, w, h of the canvas: whatever the text of the current section leaves free */
  let rooms = null, tall = false, snug = false; // per section: x, y, width, height in px of its empty box
  const place = T => {
    tall = w < h && w <= 1100; // same rule as the portrait layout in style.css
    snug = tall || w <= 900; // small stage: a tighter line-up
    const n = rooms ? rooms.length : 0, a = Math.min(Math.floor(Math.max(T, 0) / 2), n - 1), b = Math.min(a + 1, n - 1), k = ss(2 * a + 1, 2 * a + 2, T), mid = q => rooms[a][q] + (rooms[b][q] - rooms[a][q]) * k; // each hand-over also slides the stage from one box to the next
    stage = n ? [mid(0) / w, mid(1) / h, Math.max(.2, mid(2) / w), Math.max(.15, mid(3) / h)] : [0, .3, 1, .6];
  };
  const resize = () => {
    w = canvas.clientWidth || innerWidth; h = canvas.clientHeight || innerHeight;
    const screenPx = devicePixelRatio || 1, sharp = clamp(screenPx, 1.5, 2), least = screenPx > 1.4 ? 1.35 : 1; // never fewer dots than the screen needs to look sharp
    const dpr = moving && level ? Math.max(least, sharp * [1, .82, .66][level]) : sharp; renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
    place(0);
    camera.aspect = w / h; dustU.uPx.value = h * dpr / (2 * Math.tan(camera.fov * Math.PI / 360));
  };
  resize(); addEventListener('resize', resize);
  const reflect = floor.onBeforeRender; floor.onBeforeRender = (...a) => { if (!level || !moving || turn++ % 2 === 0) reflect.apply(floor, a); }; // lighter: mirror every other frame

  const aim = v => {
    const [x, y, z, yaw, pitch, vw, vh] = v, tan = Math.tan(camera.fov * Math.PI / 360);
    const d = Math.max(vh / (2 * tan * stage[3]), vw / (2 * tan * camera.aspect * stage[2]));
    camera.position.set(x + Math.sin(yaw) * Math.cos(pitch) * d, y + Math.sin(pitch) * d, z + Math.cos(yaw) * Math.cos(pitch) * d);
    if (camera.position.y < .12) camera.position.y = .12; camera.lookAt(x, y, z);
    const ox = stage[0] + stage[2] / 2 - .5, oy = stage[1] + stage[3] / 2 - .5; camera.setViewOffset(w, h, -ox * w, -oy * h, w, h); camera.updateMatrixWorld();
    scene.fog.near = d + 5; scene.fog.far = d + 22; floor.material.uniforms.uF.value = d * 1.9; key.position.set(x - 3, 7, 6); key.target.position.set(x, .8, 0); rim.position.set(x + 5, 4, -6); rim.target.position.set(x, .8, 0);
  };
  const bright = (g, k, e = k) => { for (const m of g.userData.mats) { m.color.copy(m.userData.c).multiplyScalar(k); m.envMapIntensity = m.userData.env * k; if (m.userData.e !== undefined && m.emissive) m.emissiveIntensity = m.userData.e * e; } };

  let pulseAt = -9, onAt = -1, clock = 0; const M4 = new THREE.Matrix4(), V = new THREE.Vector3(), Q = new THREE.Quaternion(), ONE = new THREE.Vector3(1, 1, 1);
  const api = {
    renderer, camera, scene,
    setBrand(n, pulse = true) { brand = n; branded.forEach(t => t.redraw(brand)); if (pulse) pulseAt = clock; },
    powerOn() { onAt = clock; },
    /* 0 = best. Slower machines get a lighter picture only while it moves; it is drawn in full again as soon as the scroll rests */
    get level() { return level; }, set level(n) { level = clamp(n, 0, 2); resize(); },
    motion(on) { if (on !== moving) { moving = on; if (level) resize(); } },
    fit(r) { rooms = r; },
    frame(T, dt) {
      place(T);
      clock += reduced ? 0 : dt; const t = clock;
      S.uT.value = t + 4; S.uPulse.value = reduced ? 9 : (t - pulseAt); S.uOn.value = reduced ? 1 : onAt < 0 ? 0 : clamp((t - onAt) * .9, 0, 3);

      /* camera */
      const r = T < 5 ? -1 : T < 6 ? mix(-.9, 0, T - 5) : clamp(T - 6) * 4, p = T < 7 ? -1 : T < 8 ? mix(-.95, 0, T - 7) : clamp(T - 8) * 6;
      let v = T <= 5 ? track(T, VIEW) : null; if (snug && T < 1) { v = v.slice(); v[5] *= mix(.60, 1, ss(.25, 1, T)); }
      if (T > 5 && T < 7) { const a = VIEW[VIEW.length - 1][1], b = track(Math.max(r, 0), RV), k = ss(5, 5.95, T); v = T < 6 ? a.map((x, i) => mix(x, b[i], k)) : b; }
      if (T >= 7) { const b = track(p, PV).slice(); if (tall) b[5] *= mix(1.2, 1, ss(.6, 1, p)); const a = RV[RV.length - 1][1], k = ss(7, 7.95, T); v = T < 8 ? a.map((x, i) => mix(x, b[i], k)) : b; }

      /* TV */
      const inProc = T > 6.4, x = clamp(T - 2), segR = (x - .13) / .125, seg = clamp(segR, 0, 6), ex = ss(-.85, -.2, segR) * (1 - ss(4.85, 5.4, segR));
      const G = tv.group; G.visible = T < 6 || inProc; G.position.x = inProc ? FAM : TX;
      const size = T > 3 && T < 6.4 ? track(T, [[3, 55], [3.75, 18.5], [4.05, 18.5], [4.9, 82], [5, 82]]) : 55;
      const step = SIZES.length; let sz = size; if (T > 4 && T < 5) { const q = clamp((T - 4.04) / .84) * (step - 1), i = Math.floor(q), f = q - i; sz = mix(SIZES[i], SIZES[Math.min(i + 1, step - 1)], ss(.35, .95, f)); }
      const k = sz / 55; G.scale.setScalar(k);
      const lift = p > 0 ? track(p, [[1.6, 0], [1.98, 2.42], [2.08, 2.42], [2.46, .0]]) : 0;
      const float = inProc ? 0 : ex * .12; G.position.y = lift + float;
      G.rotation.y = inProc ? track(p, [[.6, 0], [1.05, -.42], [1.6, .34], [1.92, 0]]) : track(T, [[0, 0], [.25, 0], [1, -.42], [2, -.80], [2.14, -.86], [2.21, -.52], [2.32, -.42], [2.5, -.30], [2.62, -.34], [2.72, -.26], [2.82, -.40], [2.88, -.44], [3, -.55], [3.7, 0]]);
      if (T > 2 && T < 3) { v = track(segR, EX); V.set(v[0], v[1] + TVY, v[2]).applyAxisAngle(THREE.Object3D.DEFAULT_UP, G.rotation.y); v = [V.x + G.position.x, V.y + G.position.y, V.z, ...v.slice(3)]; v[3] += track(segR, [[-.35, 0], [.55, -.12], [6.1, -.12], [7, 0]]); }
      aim(v);
      const foc = PARTS.map((_, i) => ss(i - .08, i + .3, segR) * (1 - ss(i + .85, i + 1.15, segR)));
      const f = { panel: foc[0], light: foc[1], board: Math.max(foc[2], foc[3]), sound: foc[4], cover: foc[5] };
      const set = (n, z, dy = 0, dx = 0) => { const o = L[n]; o.position.set(dx, dy, z); };
      const back = 1 - ss(4.8, 5.35, segR), up = i => ss(i, i + .42, segR) * back, pz = 1 - .45 * ss(.2, .6, segR) * back; // parts that have had their moment fly up and out
      set('frame', ex * 1.5 * pz, up(.88) * 4.2); set('panel', -.012 + ex * 1.05, up(.95) * 4.0);
      set('diffuser', -.03 + ex * .45, up(1.30) * 3.6); set('light', -.045 + ex * -.02, up(1.92) * 3.6);
      set('board', -.075 + ex * -.70, 0); set('sound', -.075 + ex * mix(-1.12, -.62, up(3.95)), 0); set('cover', -.09 + ex * -1.62, 0);
      L.board.scale.z = mix(.1, 1, ex); for (const n of ['diffuser', 'light', 'board', 'sound']) L[n].visible = ex > .004;
      const over = 1 - ss(.1, .5, segR), base = 1 - .55 * ex * (1 - over * .75); for (const n of ['frame', 'diffuser', 'light', 'board', 'sound', 'cover']) { const q = n === 'diffuser' ? f.light : n === 'frame' ? f.cover : f[n]; bright(L[n], mix(base, n === 'sound' ? 5.5 : 1.1, q), mix(ex < .01 ? .0 : .16 + .5 * over, 1, q)); }
      L.glowMat.color.setHex(0xffffff).multiplyScalar(ex * (.10 + .4 * over + .8 * f.light)); L.board.userData.portMat.emissiveIntensity = foc[3] * (.24 + .12 * Math.sin(t * 5)); S.uDim.value = 1;
      S.uPix.value = ss(.28, .5, segR) * (1 - ss(.78, .95, segR)); L.board.userData.main.position.z = .03 + f.board * .10; L.feet.position.y = -ex * .0;
      const beat = Math.pow(Math.max(0, Math.sin(t * 7.2)), 3); L.cones.forEach((c, i) => c.scale.setY(.7 + f.sound * beat * .5));
      S.uHome.value = 0; halo.material.uniforms.uK.value = (1 - ex * .8) * clamp(S.uOn.value * 1.4) * (inProc ? track(p, [[1.6, 1], [2.1, 0]]) : 1);
      const gk = ss(3.55, 3.95, T) * (1 - ss(4.98, 5.25, T)); ghosts.forEach((g, i) => { g.visible = gk > .01; g.userData.m.opacity = gk * (SIZES[i] > sz + .2 ? .30 : 0); });

      /* tablet */
      const open = T < 1.95, fam = p > -.62 || open, q = r; const tb = tablet.group; tb.visible = T > 5 && (q < 1.7 || fam);
      if (!fam) { const a = clamp((q + .55) / 1.05); tb.position.set(TAB, 1.12 + Math.sin(t * .9) * .025, 0); tb.scale.setScalar(1); tb.rotation.set(mix(.55, -.06, ss(0, 1, a)), mix(-3.0, -.42, ss(0, 1, a)) + ss(.6, 1.1, q) * .5, mix(-.75, .06, ss(0, 1, a))); tablet.scr.color.setScalar(ss(.02, .30, q)); }
      /* watch */
      const wt = watch.group; wt.visible = T > 5.4 && ((q > .3 && q < 2.6) || fam);
      if (!fam) { const a = clamp((q - .55) / .85); wt.position.set(WAT, 1.18 + Math.sin(t * .8 + 1) * .025, 0); wt.scale.setScalar(1.18); wt.rotation.set(mix(-.5, .10, ss(0, 1, a)), mix(2.35, -.50, ss(0, 1, a)) + ss(1.55, 2.1, q) * .4, mix(.4, -.10, ss(0, 1, a))); watch.scr.opacity = ss(.95, 1.25, q); }
      /* audio */
      const au = audio.group, amp = ss(1.85, 2.2, q) * (1 - ss(2.75, 3.05, q)); au.visible = (T > 5.4 && q > 1.2 && !fam) || fam; if (!fam) { au.position.set(AUD, 0, 0); au.scale.setScalar(1); }
      const b2 = amp * Math.pow(Math.max(0, Math.sin(t * 6.5)), 4); audio.cone.scale.y = .55 + b2 * .35; audio.cubes.forEach((c, i) => { const hh = fam ? 0 : amp * Math.pow(Math.max(0, Math.sin(t * 6.5 - i * .9)), 2); c.position.y = hh * .16; c.scale.set(1 - hh * .03, 1 + hh * .05, 1 - hh * .03); });
      dust.visible = T > 5.4 && T < 7.7; dustU.uT.value = t; dustU.uAmp.value = amp; dustU.uK.value = 1 - ss(7.2, 7.6, T);
      /* robot, bin, purifier */
      const va = vac.group, tot = LANE.len * LANE.n; const s = track(q, [[2.95, -3.2], [3.12, 0], [3.95, tot - 1.2], [4, tot]]) + (T > 7 ? (T - 7) * 14 : 0);
      if (!fam) { let row = clamp(Math.floor(s / LANE.len), 0, LANE.n - 1), u = s - row * LANE.len, d = row % 2, px = d ? LANE.x1 - u : LANE.x0 + u, pz = LANE.z0 + row * LANE.dz, head = d ? Math.PI / 2 : -Math.PI / 2;
        const turn = .42; if (row < LANE.n - 1 && u > LANE.len - turn) { const e = (u - LANE.len + turn) / (2 * turn); pz += LANE.dz * ss(0, 1, e) ; head += (d ? -1 : 1) * Math.PI * ss(0, 1, e); } if (row > 0 && u < turn) { const e = .5 + u / (2 * turn); pz -= LANE.dz * (1 - ss(0, 1, e)); head -= (d ? 1 : -1) * Math.PI * (1 - ss(0, 1, e)) * -1; }
        va.position.set(px, 0, pz); va.rotation.y = head; va.scale.setScalar(.82); }
      va.visible = T > 5.8 && (q > 2.4 || fam); dustU.uS.value = q > 2.7 ? s : -5; vac.brushes.forEach((b, i) => { b.rotation.y = (i ? 1 : -1) * (s * 4 + t * 3); });
      bin.group.visible = pur.group.visible = q > 2.2 && T < 7.8; bin.group.position.set(VAC + 1.9, 0, -2.75); pur.group.position.set(VAC - .3, 0, -2.85); pur.group.scale.setScalar(.92); bin.group.scale.setScalar(.92); bin.lid.rotation.x = -1.25 * ss(3.45, 3.62, q) * (1 - ss(3.86, 3.98, q));

      /* the family photo that opens "how it works" */
      if (fam) { const FAMX = open ? TX : FAM, near = open && snug ? .62 : open ? 1.12 : 1, out = open ? ss(.22, .95, T) : ss(.62, 1.05, p), so = out * out; const on = open ? T < .97 : p < 1.1; for (const o of [tablet, watch, audio, vac]) o.group.visible = on;
        tb.position.set(FAMX + 2.55 * near + so * 7, .52, 1.0); tb.scale.setScalar(.62); tb.rotation.set(-.2, -.35, 0); tablet.scr.color.setScalar(1);
        wt.position.set(FAMX + 1.42 * near + so * 7, .50, 1.75); wt.scale.setScalar(.46); wt.rotation.set(-.12, -.25, 0); watch.scr.opacity = 1;
        au.position.set(FAMX - 2.15 * near - so * 7, 0, .95); au.scale.setScalar(.62); va.position.set(FAMX - .1 - so * 8, 0, 2.0); va.scale.setScalar(.5); va.rotation.y = .6; 
        if (open) { bin.group.visible = pur.group.visible = on && !snug; pur.group.position.set(TX - 4.15 - so * 5, 0, -.1); bin.group.position.set(TX + 4.2 + so * 5, 0, -.1); bin.lid.rotation.x = 0; } }

      /* cartons */
      const box = carton.group, cin = ss(1.55, 1.98, p); box.visible = p > 1.5 && p < 3.02; box.position.set(FAM + (1 - cin) * 9, 0, 0); carton.set(1 - ss(2.52, 2.86, p));
      if (inProc && p > 2.5) G.visible = false; if (inProc && p > 2.2) L.feet.visible = p < 2.2; else L.feet.visible = true;
      cartons.visible = p > 2.98; if (cartons.visible) {
        const go = (p - 3) * 2.2, pack = i => ss(0, 1, clamp((p - 4.75 - (i % 9) * .035) / .62)), perRow = small ? 4 : 6, perCol = 4;
        for (let i = 0; i < NC; i++) { // on the line, long side facing travel, then stacked into a wall
          const lx = FAM - Math.ceil(i / 2) * (i % 2 ? 1 : -1) * 1.5 * ss(3, 3.45, p + (i < 1 ? 1 : 0)), e = pack(i), turn = ss(3.0, 3.4, p);
          const c = i % perRow, rr = Math.floor(i / perRow) % perCol, dd = Math.floor(i / (perRow * perCol));
          const sx = FAM + (c - (perRow - 1) / 2) * (B.CW + .05), sy = B.CH / 2 + rr * (B.CH + .015), sz2 = -dd * (B.CD + .06) - .4;
          let roll = lx - (go % 1.5) * 1; const hid = i > 0 && p < 3.02 ? -50 : 0;
          V.set(mix(roll, sx, e), mix(B.CH / 2, sy, e) + Math.sin(e * Math.PI) * 1.6, mix(0, sz2, e) + hid); Q.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, mix(turn * Math.PI / 2 * -1, 0, e)); M4.compose(V, Q, ONE); cartons.setMatrixAt(i, M4);
        } cartons.instanceMatrix.needsUpdate = true; }
      const gt = ss(3.85, 4.15, p) * (1 - ss(4.72, 4.95, p)); gate.visible = gt > .01; gate.position.set(FAM + .2, 0, 0); gate.scale.set(2.1, 1, 1); gate.rotation.y = Math.PI / 2; gate.userData.m.opacity = gt; sweep.position.set(FAM + .2, 1.6, 1.4 * Math.sin(t * 2.4)); sweep.intensity = gt * 26;
      /* shadows follow whatever is on stage */
      const gx = G.position.x, gy = G.position.y, hi = 1 / (1 + gy * 1.6), au1 = au.scale.x;
      cast(sh.tv, G.visible, gx, G.position.z, 4.3 * k * (1 + gy * .25), (1.1 + ex * 3.4) * k, (.42 - ex * .12) * hi, G.rotation.y);
      cast(sh.tab, tb.visible, tb.position.x, tb.position.z, 3.0 * tb.scale.x, 1.2 * tb.scale.x, fam ? .34 : .22, 0); cast(sh.wat, wt.visible, wt.position.x, wt.position.z - .5 * wt.scale.x, 2.1 * wt.scale.x, 1.6 * wt.scale.x, fam ? .32 : .22, 0);
      cast(sh.bar, au.visible, au.position.x, au.position.z + .02, 4.3 * au1, .85 * au1, .5); cast(sh.sub, au.visible, au.position.x - 1.25 * au1, au.position.z - 1.15 * au1, 1.75 * au1, 1.75 * au1, .5);
      cast(sh.vac, va.visible, va.position.x, va.position.z, 2.15 * va.scale.x, 2.15 * va.scale.x, .55); cast(sh.bin, bin.group.visible, bin.group.position.x, bin.group.position.z, 1.65, 1.65, .5); cast(sh.pur, pur.group.visible, pur.group.position.x, pur.group.position.z, 1.8, 1.8, .45);
      cast(sh.box, box.visible, box.position.x, 0, 4.9, 1.7, .5);
      shC.forEach((m, i) => { const wall = ss(5.1, 5.7, p); if (i === 0) cast(m, cartons.visible, FAM, -.5, 30, 3.4, .42 * wall); else cast(m, false); });
      renderer.render(scene, camera);
      return { sz, seg, ex, r, p };
    },
  };
  branded.forEach(t => t.redraw(brand));
  return api;
}
