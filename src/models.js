// Every product is modelled in code: no downloads, and it stays sharp at any size.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const W = 3.2, H = 1.8;               // TV panel, 16:9
const RED = 0xe60012;

/* ---------- helpers ---------- */
export const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .5, metalness: .1, ...o });
const mesh = (g, m, x = 0, y = 0, z = 0) => { const k = new THREE.Mesh(g, m); k.position.set(x, y, z); return k; };
export const box = (w, h, d, m, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z);
export const rbox = (w, h, d, r, m, x, y, z, s = 4) => mesh(new RoundedBoxGeometry(w, h, d, s, r), m, x, y, z);
const plane = (w, h, m, x, y, z) => mesh(new THREE.PlaneGeometry(w, h), m, x, y, z);

function rrect(w, h, r, S = THREE.Shape) {
  const s = new S(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
function frameGeo(w, h, t, depth, r = .03, bevel = .008) {
  const s = rrect(w, h, r); s.holes.push(rrect(w - t * 2, h - t * 2, .008, THREE.Path));
  return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 6 });
}
export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.redraw = (...a) => { g.clearRect(0, 0, w, h); draw(g, w, h, ...a); t.needsUpdate = true; };
  t.redraw(); return t;
}
const FONT = '"Hanken Grotesk","Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif';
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

/* ---------- the picture on the TV ---------- */
export function screenMaterial(mask) {
  return new THREE.ShaderMaterial({
    toneMapped: false,
    uniforms: { uT: { value: 0 }, uMask: { value: mask }, uOn: { value: 1 }, uHome: { value: 0 }, uDim: { value: 1 }, uPulse: { value: 9 }, uPix: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: /* glsl */`
      precision highp float; varying vec2 vUv;
      uniform float uT,uOn,uHome,uDim,uPulse,uPix; uniform sampler2D uMask;
      vec3 hue(float x){ vec3 a=vec3(.55,.0,.04), b=vec3(.95,.02,.08), c=vec3(1.,.16,.14), d=vec3(1.,.62,.52);
        x=clamp(x,0.,1.)*3.; return x<1.?mix(a,b,x):x<2.?mix(b,c,x-1.):mix(c,d,x-2.); }
      float rr(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
      vec3 wall(vec2 p){ // white, with red silk running along the bottom and up the right
        vec3 c=vec3(1.)-vec3(.012,.022,.022)*smoothstep(.5,1.4,distance(p,vec2(.6,.75)));
        for(int i=0;i<16;i++){ float f=float(i)/15.;
          float y=.155+.10*sin(p.x*1.65+f*1.9+uT*.22)*(.7+.3*sin(uT*.17+f*4.))+(f-.5)*(.07+.74*pow(p.x/1.78,2.6))+.035*sin(p.x*4.1-uT*.31+f*3.);
          float d=p.y-y; vec3 h=mix(vec3(.72,.0,.05),vec3(1.,.10,.12),clamp(f*.8+p.x*.12,0.,1.));
          c=mix(c,h,.16*exp(-max(-d,0.)*7.5)*step(d,0.));
          c=mix(c,h,clamp(.0021/(abs(d)+.0012),0.,1.)*(.35+.5*f)); }
        return c; }
      void main(){
        vec2 uv=vUv;
        if(uPix>.001){ vec2 n=vec2(96.,54.); uv=mix(uv,(floor(uv*n)+.5)/n,step(.5,uPix)); }
        vec2 p=vec2(uv.x*1.7778,uv.y);
        float r=distance(p,vec2(.889,.5)), w=uPulse*1.5;
        float ring=exp(-pow((r-w)*9.,2.))*exp(-uPulse*2.2);
        vec3 c=wall(p+normalize(p-vec2(.889,.5)+1e-4)*ring*.05);
        c=mix(c,vec3(1.),.86*exp(-pow((p.y-.58)*4.2,4.))*exp(-pow((p.x-.889)*1.35,4.))); // keep the logo's own ground clear
        c=mix(c,vec3(.93,.05,.09),ring*.35);
        vec4 m=texture2D(uMask,vec2(uv.x,uv.y-uHome*.16)); c=mix(c,pow(m.rgb,vec3(1./2.1)),m.a);
        if(uHome>.001){ vec2 q=p-vec2(.0,-.36*(1.-uHome));
          c=mix(c,c*.25,smoothstep(.52,.40,q.y)*uHome);
          for(int j=0;j<2;j++) for(int i=0;i<6;i++){ float fi=float(i),fj=float(j);
            float d=rr(q-vec2(.232+fi*.265,.325-fj*.175),vec2(.118,.068),.016);
            float k=fract(sin(fi*7.3+fj*3.1)*43.7); vec3 t=mix(hue(k)*.62,hue(fract(k+.25))*.30,(q.x-.1)*.5+.5*uv.y);
            c=mix(c,t,smoothstep(.004,.0,d)*uHome); } }
        if(uPix>.02){ vec2 g=fract(vUv*vec2(96.,54.)); vec3 s=vec3(step(g.x,.30),step(.35,g.x)*step(g.x,.64),step(.69,g.x)*step(g.x,.98))*step(.06,g.y)*2.6;
          c=mix(c,c*s,uPix*.8); }
        float open=smoothstep(0.,.55,uOn), slit=abs(vUv.y-.5)*2.;
        c*=step(slit,open+.002)*step(abs(vUv.x-.5)*2.,smoothstep(0.,.25,uOn)+.001);
        c+=vec3(.8,.8,1.)*exp(-uOn*7.)*step(.001,uOn)*step(slit,open+.004)*1.2;
        gl_FragColor=vec4(pow(max(c,0.)*uDim,vec3(2.1)),1.);
        #include <colorspace_fragment>
      }`,
  });
}

/* ---------- TV ---------- */
export function buildTV(screen, logoTex, low) {
  const g = new THREE.Group(), L = {};
  const layer = (n) => { const k = new THREE.Group(); k.userData.mats = []; g.add(k); L[n] = k; return k; };
  const own = (k, m) => { m.userData.c = m.color.clone(); m.userData.e = m.emissiveIntensity ?? 0; m.userData.env = m.envMapIntensity ?? 1; k.userData.mats.push(m); return m; };

  // front frame: a thin metal edge, with the logo on a small tab under the picture
  const fr = layer('frame'), mF = own(fr, std(0x1b1b1f, { metalness: .9, roughness: .3 }));
  fr.add(mesh(frameGeo(W + .036, H + .036, .018, .036, .024, .005), mF, 0, 0, 0));
  fr.add(rbox(.56, .05, .034, .012, mF, 0, -H / 2 - .034, .02));
  const badge = own(fr, new THREE.MeshBasicMaterial({ map: logoTex, transparent: true, toneMapped: false }));
  fr.add(plane(.448, .042, badge, 0, -H / 2 - .036, .0375));
  const led = own(fr, new THREE.MeshBasicMaterial({ color: RED, toneMapped: false }));
  const dia = plane(.011, .011, led, .245, -H / 2 - .036, .0375); dia.rotation.z = Math.PI / 4; fr.add(dia);

  // panel
  const pa = layer('panel');
  pa.add(plane(W, H, screen, 0, 0, .012));
  pa.add(box(W + .01, H + .01, .016, own(pa, std(0x0a0a0d, { roughness: .3 })), 0, 0, 0));
  const glass = own(pa, new THREE.MeshPhysicalMaterial({ color: 0x000000, transparent: true, opacity: .022, roughness: .08, metalness: 0, clearcoat: 1, envMapIntensity: 1.1 }));
  pa.add(plane(W, H, glass, 0, 0, .016));

  // light: diffuser sheet, then the LED tray
  const di = layer('diffuser');
  const mD = own(di, new THREE.MeshStandardMaterial({ color: 0xc9ccd4, transparent: true, opacity: .46, roughness: .75, emissive: 0xffffff, emissiveIntensity: .10, side: THREE.DoubleSide, depthWrite: false }));
  di.add(plane(W - .02, H - .02, mD, 0, 0, 0)); 
  di.add(mesh(frameGeo(W, H, .012, .008, .02, 0), own(di, std(0xb8bccb, { roughness: .4, metalness: .3 })), 0, 0, 0));

  const tr = layer('light');
  tr.add(box(W, H, .02, own(tr, std(0x3a3a40, { roughness: .8 })), 0, 0, -.02));
  tr.add(mesh(frameGeo(W + .02, H + .02, .02, .06, .02, 0), own(tr, std(0x9094a0, { metalness: .9, roughness: .35 })), 0, 0, -.03));
  const cols = 12, rows = 6, n = cols * rows, mL = own(tr, new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 5 }));
  const leds = new THREE.InstancedMesh(new THREE.SphereGeometry(.026, 12, 8, 0, 6.3, 0, 1.6), mL, n), M = new THREE.Matrix4().makeRotationX(Math.PI / 2);
  const gp = [];
  for (let i = 0; i < n; i++) { const x = (i % cols - (cols - 1) / 2) * .262, y = (Math.floor(i / cols) - (rows - 1) / 2) * .29; M.setPosition(x, y, -.005); leds.setMatrixAt(i, M); gp.push(x, y, .02); }
  for (let j = 0; j < rows; j++) tr.add(box(W - .1, .05, .006, own(tr, std(0xb4b9cc, { roughness: .6 })), 0, (j - (rows - 1) / 2) * .29, -.007));
  tr.add(leds);
  const glowG = new THREE.BufferGeometry(); glowG.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3));
  const mG = own(tr, new THREE.PointsMaterial({ size: .74, map: glowTex(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, color: 0xffffff, opacity: .85, toneMapped: false }));
  tr.add(new THREE.Points(glowG, mG)); L.glowMat = mG;

  // chassis with the boards
  const ch = layer('board');
  const metal = own(ch, std(0x9a9ca3, { metalness: .85, roughness: .45 }));
  ch.add(box(W - .04, H - .04, .02, metal, 0, 0, 0));
  for (const y of [-.55, 0, .55]) ch.add(box(W - .3, .03, .022, metal, 0, y, .004));
  buildBoards(ch, own);

  // speakers
  const sp = layer('sound'), mS = own(sp, std(0x0e0e11, { roughness: .6 })), cone = own(sp, std(0x3a3a46, { metalness: .5, roughness: .35 }));
  L.cones = [];
  for (const s of [-1, 1]) {
    sp.add(rbox(.62, .2, .1, .03, mS, s * 1.12, -.76, 0));
    for (const dx of [-.15, .15]) { const c = mesh(new THREE.SphereGeometry(.085, 24, 12, 0, 6.3, 0, 1.1), cone, s * 1.12 + dx, -.76, -.0); c.rotation.x = Math.PI / 2; c.scale.set(1, .7, 1); sp.add(c); L.cones.push(c); const ring = mesh(new THREE.TorusGeometry(.082, .008, 8, 32), cone, s * 1.12 + dx, -.76, .052); sp.add(ring); }
  }

  // rear cover
  const re = layer('cover'), mR = own(re, std(0x141418, { roughness: .55, metalness: .25 }));
  re.add(rbox(W + .03, H + .03, .03, .014, mR, 0, 0, 0)); re.add(rbox(W - .7, .9, .11, .045, mR, 0, -.34, -.05));
  const vent = own(re, std(0x050506, { roughness: .9 }));
  for (let i = 0; i < 26; i++) re.add(box(.05, .12, .01, vent, -1.2 + i * .096, .55, -.026));
  L.feet = new THREE.Group(); re.add(L.feet);
{ // one slim stand in the middle: a flat neck on a thin metal plate
    const mB = own(re, std(0x2a2b30, { metalness: .95, roughness: .34 })), foot = new THREE.ExtrudeGeometry(rrect(1.36, .5, .07), { depth: .012, bevelEnabled: true, bevelSize: .004, bevelThickness: .004, bevelSegments: 2, curveSegments: 10 });
    const f = mesh(foot, mB, 0, -H / 2 - .285, .02); f.rotation.x = -Math.PI / 2; L.feet.add(f); L.feet.add(rbox(.46, .42, .03, .012, mB, 0, -H / 2 - .075, -.045)); }

  return { group: g, L };
}

function buildBoards(ch, own) {
  const pcbT = canvasTex(1024, 640, (g, w, h) => {
    g.fillStyle = '#0c4634'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,205,160,.34)'; g.lineWidth = 2;
    let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 150; i++) { let x = R() * w, y = R() * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { const l = 20 + R() * 110; const a = Math.floor(R() * 8) * Math.PI / 4; x += Math.cos(a) * l; y += Math.sin(a) * l; g.lineTo(x, y); } g.stroke(); g.fillStyle = 'rgba(222,190,110,.8)'; g.beginPath(); g.arc(x, y, 3.4, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(240,250,245,.75)'; g.font = '600 15px monospace'; ['HDMI1', 'HDMI2', 'HDMI3', 'USB1', 'USB2', 'CI+', 'LAN', 'TUNER', 'OPTICAL'].forEach((t, i) => g.fillText(t, 40 + i * 106, h - 20));
    for (let i = 0; i < 130; i++) { g.fillStyle = R() > .5 ? '#c9b48a' : '#1d1d20'; g.fillRect(R() * w, R() * h, 9, 5); }
  });
  const main = new THREE.Group(); main.position.set(.52, -.12, .03); ch.add(main); ch.userData.main = main;
  main.add(box(1.2, .75, .018, own(ch, std(0xffffff, { map: pcbT, roughness: .5 })), 0, 0, 0));
  const chip = own(ch, std(0x111114, { roughness: .4 })), alu = own(ch, std(0xd3d8e4, { metalness: .55, roughness: .35 })), gold = own(ch, std(0xc9a45a, { metalness: 1, roughness: .3 }));
  const cap = own(ch, std(0x24304e, { roughness: .4, metalness: .3 }));
  main.add(box(.3, .3, .02, chip, -.08, .08, .02));
  for (let i = 0; i < 9; i++) main.add(box(.022, .27, .085, alu, -.2 + i * .03, .08, .07));
  main.add(box(.13, .1, .02, chip, .2, .16, .018)); main.add(box(.13, .1, .02, chip, .2, .02, .018)); main.add(box(.2, .12, .03, alu, -.42, .24, .02));
  const ports = new THREE.Group(); main.add(ports); ch.userData.ports = ports;
  const pm = own(ch, std(0xc3c7d2, { metalness: 1, roughness: .25, emissive: RED, emissiveIntensity: 0 })); ch.userData.portMat = pm;
  [.09, .09, .09, .08, .08, .14, .1, .1, .06].reduce((x, w, i) => { ports.add(box(w, .1, i === 7 ? .12 : .07, i === 8 ? gold : pm, x + w / 2, -.33, .045)); return x + w + .035; }, -.565);
  const psu = new THREE.Group(); psu.position.set(-.75, -.1, .03); ch.add(psu);
  psu.add(box(.85, .7, .018, own(ch, std(0xb9975e, { roughness: .7 })), 0, 0, 0));
  for (const [x, y, r] of [[-.25, .15, .06], [-.1, .17, .06], [-.28, -.05, .045], [.28, -.2, .04], [.18, -.2, .04]]) { const c = mesh(new THREE.CylinderGeometry(r, r, .16, 20), cap, x, y, .085); c.rotation.x = Math.PI / 2; psu.add(c); }
  psu.add(box(.2, .2, .14, own(ch, std(0xe0b542, { roughness: .6 })), .1, .08, .07)); psu.add(box(.03, .3, .12, alu, .32, .12, .06)); psu.add(box(.03, .3, .12, alu, -.02, -.18, .06));
  const ribbon = own(ch, std(0xe8e8ee, { roughness: .6 }));
  ch.add(box(.34, .06, .006, ribbon, -.2, -.02, .05)); ch.add(box(.16, .5, .006, ribbon, .45, .5, .03));
  ch.add(box(1.1, .12, .018, own(ch, std(0xffffff, { map: pcbT })), .45, .74, .03));
}

let _glow;
export function glowTex() {
  if (_glow) return _glow;
  _glow = canvasTex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,255,255,.38)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
  return _glow;
}

/* ---------- tablet ---------- */
const face = (w, h, r) => { const s = new THREE.ShapeGeometry(rrect(w, h, r), 12), p = s.attributes.position, u = s.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5); return s; };
export function buildTablet(tex) {
  const g = new THREE.Group(), body = std(0xb4b7be, { metalness: 1, roughness: .3 });
  const sh = new THREE.ExtrudeGeometry(rrect(2.5, 1.61, .15), { depth: .056, bevelEnabled: true, bevelSize: .008, bevelThickness: .008, bevelSegments: 3, curveSegments: 14 }); g.add(mesh(sh, body, 0, 0, -.028));
  g.add(mesh(face(2.5, 1.61, .15), new THREE.MeshPhysicalMaterial({ color: 0x020203, roughness: .1, clearcoat: 1 }), 0, 0, .0365));
  const scr = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }); g.add(mesh(face(2.37, 1.481, .09), scr, 0, 0, .038));
  g.add(mesh(face(2.37, 1.481, .09), new THREE.MeshPhysicalMaterial({ color: 0, transparent: true, opacity: .02, roughness: .05, clearcoat: 1 }), 0, 0, .040));
  const cam = mesh(new THREE.CylinderGeometry(.07, .07, .02, 32), std(0x050507, { roughness: .1, metalness: .9 }), 1.04, .6, -.045); cam.rotation.x = Math.PI / 2; g.add(cam);
  return { group: g, scr };
}

/* ---------- watch ---------- */
export function buildWatch(face) {
  const g = new THREE.Group();
  const steel = std(0x8d9098, { metalness: 1, roughness: .24 }), strap = std(0x17171b, { roughness: .72 });
  const pr = [[0, -.10], [.58, -.10], [.67, -.055], [.703, .01], [.700, .070], [.680, .103], [.662, .108], [.655, .100]].map(p => new THREE.Vector2(...p));
  const c = mesh(new THREE.LatheGeometry(pr, 96), steel); c.rotation.x = Math.PI / 2; g.add(c);
  g.add(mesh(new THREE.CircleGeometry(.660, 96), new THREE.MeshPhysicalMaterial({ color: 0x020203, roughness: .08, clearcoat: 1 }), 0, 0, .103));
  const scr = new THREE.MeshBasicMaterial({ map: face, transparent: true, toneMapped: false }); g.add(mesh(new THREE.CircleGeometry(.640, 96), scr, 0, 0, .106));
  const crown = mesh(new THREE.CylinderGeometry(.06, .06, .07, 32), steel, .725, .0, 0); crown.rotation.z = Math.PI / 2; g.add(crown);
  // closed strap: ring profile in the YZ plane, extruded across X, narrowed towards the buckle
  const out = new THREE.Shape(), inn = new THREE.Path(), N = 90, pt = (a, k) => { const y = Math.sin(a), z = Math.cos(a); return [z * (.80 - k), y * (.86 - k)]; };
  for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2, o = pt(a, 0), q = pt(a, .075); i ? out.lineTo(...o) : out.moveTo(...o); i ? inn.lineTo(...q) : inn.moveTo(...q); }
  out.holes.push(inn);
  const sg = new THREE.ExtrudeGeometry(out, { depth: .62, bevelEnabled: true, bevelSize: .015, bevelThickness: .02, bevelSegments: 2 });
  sg.translate(0, 0, -.31); const P = sg.attributes.position;
  for (let i = 0; i < P.count; i++) { const zz = P.getX(i), f = THREE.MathUtils.clamp((zz + .8) / 1.6, 0, 1), w = .70 + .42 * f; P.setZ(i, P.getZ(i) * w); }
  sg.rotateY(-Math.PI / 2); sg.computeVertexNormals();
  g.add(mesh(sg, strap, 0, 0, -.74));
  for (const y of [-.34, -.2, .2, .34]) g.add(box(.075, .045, .03, std(0x040405), 0, y, -1.535));
  g.add(mesh(new THREE.TorusGeometry(.0, .0, 3, 3), steel)); 
  return { group: g, scr };
}

/* ---------- audio ---------- */
export function buildAudio(ledTex, cubeTex, markTex) {
  const g = new THREE.Group();
  const meshT = canvasTex(512, 64, (c, w, h) => { c.fillStyle = '#1a1a1f'; c.fillRect(0, 0, w, h); c.fillStyle = '#060608'; for (let y = 0; y < h; y += 6) for (let x = (y / 6 % 2) * 3; x < w; x += 6) { c.beginPath(); c.arc(x, y, 1.9, 0, 7); c.fill(); } });
  meshT.wrapS = meshT.wrapT = THREE.RepeatWrapping; meshT.repeat.set(4, 1);
  const cloth = std(0xffffff, { map: meshT, roughness: .65, metalness: .4 }), gloss = std(0x0a0a0c, { roughness: .15, metalness: .5 });
  g.add(rbox(3.5, .28, .30, .10, gloss, 0, .16, 0, 8)); g.add(rbox(3.4, .17, .03, .014, cloth, 0, .165, .139));
  g.add(plane(.36, .12, new THREE.MeshBasicMaterial({ map: ledTex, transparent: true, toneMapped: false }), 0, .175, .158));
  g.add(plane(.40, .10, new THREE.MeshBasicMaterial({ map: cubeTex, transparent: true, toneMapped: false }), 1.36, .175, .158));
  const sub = new THREE.Group(); sub.position.set(-1.25, 0, -1.15); g.add(sub); sub.add(plane(.44, .11, new THREE.MeshBasicMaterial({ map: cubeTex, transparent: true, toneMapped: false }), 0, .235, .478));
  const wood = std(0x121216, { roughness: .8 }); sub.add(rbox(.95, 1.18, .95, .03, wood, 0, .71, 0));
  for (const x of [-.36, .36]) for (const z of [-.36, .36]) sub.add(mesh(new THREE.CylinderGeometry(.05, .04, .12, 16), std(0xc8ccd6, { metalness: 1, roughness: .2 }), x, .06, z));
  const cone = mesh(new THREE.SphereGeometry(.3, 40, 16, 0, 6.3, 0, 1.0), std(0x26262d, { roughness: .35, metalness: .4 }), 0, .66, .36); cone.rotation.x = Math.PI / 2; cone.scale.set(1.05, .55, 1.05); sub.add(cone);
  sub.add(mesh(new THREE.TorusGeometry(.325, .026, 12, 60), std(0x3a3a42, { metalness: 1, roughness: .3 }), 0, .66, .478));
  const cubes = [0xe60012, 0xe9e9ee, 0x8c8c94, 0x1b1b1f].map((col, i) => {
    const k = new THREE.Group(), m = std(col, { metalness: .75, roughness: .34 });
    k.add(rbox(.5, .42, .5, .075, m, 0, .22, 0, 6)); k.add(rbox(.44, .03, .44, .014, std(0x08080a, { roughness: .8 }), 0, .43, 0));
    k.add(plane(.34, .085, new THREE.MeshBasicMaterial({ map: i === 1 ? markTex : cubeTex, transparent: true, toneMapped: false }), 0, .2, .2515));
    k.position.set([.35, 1.0, 1.62, .98][i], 0, [-.95, -1.25, -.9, -.6][i]); k.rotation.y = [.35, -.15, -.5, .2][i]; g.add(k); return k;
  });
  return { group: g, sub, cone, cubes };
}

/* ---------- home ---------- */
export function buildVac(markTex) {
  const g = new THREE.Group(), blk = std(0x0d0d10, { roughness: .28, metalness: .35 }), top = new THREE.MeshPhysicalMaterial({ color: 0xf1f1f3, roughness: .3, clearcoat: .6 }), ring = std(0x8d929e, { metalness: 1, roughness: .25 });
  const pr = [[0, .02], [.74, .02], [.79, .06], [.8, .2], [.78, .27], [.74, .3], [0, .3]].map(p => new THREE.Vector2(...p));
  g.add(mesh(new THREE.LatheGeometry(pr, 96), blk)); const t = mesh(new THREE.CircleGeometry(.735, 90), top, 0, .3015, 0); t.rotation.x = -Math.PI / 2; g.add(t);
  const r1 = mesh(new THREE.TorusGeometry(.742, .009, 8, 96), ring, 0, .3, 0); r1.rotation.x = Math.PI / 2; g.add(r1);
  g.add(rbox(.27, .012, .46, .006, std(0x1d1d22, { roughness: .4 }), .0, .305, -.42));
  const btn = mesh(new THREE.CylinderGeometry(.075, .075, .02, 40), ring, 0, .31, -.18); g.add(btn);
  const mk = plane(.66, .165, new THREE.MeshBasicMaterial({ map: markTex, transparent: true, toneMapped: false }), 0, .304, .29); mk.rotation.set(-Math.PI / 2, 0, Math.PI / 2); g.add(mk);
  const dot = mesh(new THREE.CircleGeometry(.018, 20), new THREE.MeshBasicMaterial({ color: 0xe60012, toneMapped: false }), 0, .3225, -.18); dot.rotation.x = -Math.PI / 2; g.add(dot);
  const br = [-1, 1].map(s => { const b = new THREE.Group(); b.position.set(s * .52, .03, -.58); for (let i = 0; i < 3; i++) { const h = new THREE.Group(); h.rotation.y = i * Math.PI * 2 / 3; h.add(box(.34, .008, .03, std(0x3c3c44), .17, 0, 0)); b.add(h); } g.add(b); return b; });
  return { group: g, brushes: br };
}
export function buildBin(markTex) {
  const g = new THREE.Group(), steel = std(0xc6c9d2, { metalness: .72, roughness: .36 }), blk = std(0x111114, { roughness: .4 });
  g.add(rbox(.95, 1.45, .95, .15, steel, 0, .80, 0, 8)); g.add(rbox(.97, .12, .97, .05, blk, 0, .06, 0)); g.add(rbox(.99, .2, .99, .09, blk, 0, 1.5, 0, 6));
  g.add(plane(.62, .155, new THREE.MeshBasicMaterial({ map: markTex, transparent: true, toneMapped: false }), 0, 1.12, .4765));
  const inner = box(.7, .02, .7, std(0x000000, { roughness: 1 }), 0, 1.602, 0); g.add(inner);
  const lid = new THREE.Group(); lid.position.set(0, 1.61, -.40); lid.add(rbox(.8, .05, .8, .025, std(0x3b3c44, { roughness: .35, metalness: .5 }), 0, .02, .40)); lid.add(rbox(.3, .012, .12, .005, std(0x2a2a31, { roughness: .2 }), 0, .05, .66));
  const eye = mesh(new THREE.CircleGeometry(.02, 16), new THREE.MeshBasicMaterial({ color: 0xe60012, toneMapped: false }), 0, .058, .66); eye.rotation.x = -Math.PI / 2; lid.add(eye); g.add(lid);
  return { group: g, lid };
}
export function buildPurifier(cubeTex) {
  const g = new THREE.Group(), wh = std(0xe6e8ee, { roughness: .42 }), blk = std(0x101014, { roughness: .2 });
  const t = canvasTex(1024, 256, (c, w, h) => { c.fillStyle = '#e6e8ee'; c.fillRect(0, 0, w, h); c.fillStyle = '#55575f'; for (let y = 14; y < h - 6; y += 13) for (let x = 6; x < w; x += 13) { c.beginPath(); c.arc(x, y, 3.1, 0, 7); c.fill(); } });
  g.add(mesh(new THREE.CylinderGeometry(.56, .58, .82, 64, 1, true), wh, 0, 1.02, 0)); g.add(mesh(new THREE.CylinderGeometry(.58, .57, .6, 64, 1, true), std(0xffffff, { map: t, roughness: .5 }), 0, .33, 0));
  g.add(mesh(new THREE.CylinderGeometry(.53, .565, .07, 64), blk, 0, 1.46, 0)); g.add(rbox(.3, 1.42, .12, .05, blk, 0, .74, .54));
  const pw = mesh(new THREE.TorusGeometry(.045, .008, 8, 30), new THREE.MeshBasicMaterial({ color: 0xe60012, toneMapped: false }), 0, .3, .605); g.add(pw);
  const mk = plane(.5, .125, new THREE.MeshBasicMaterial({ map: cubeTex, transparent: true, toneMapped: false }), 0, .86, .603); mk.rotation.z = Math.PI / 2; g.add(mk);
  return { group: g };
}

/* ---------- shipping carton ---------- */
export const CW = 3.6, CH = 2.3, CD = .62;
export function buildCarton(front, side, top) {
  const kraft = std(0xb98a59, { roughness: .92, metalness: 0 }), inner = std(0x7c5a37, { roughness: 1 });
  const mf = std(0xffffff, { map: front, roughness: .92, metalness: 0 }), ms = std(0xffffff, { map: side, roughness: .92, metalness: 0 }), mt = std(0xffffff, { map: top, roughness: .92, metalness: 0 });
  const g = new THREE.Group(), t = .012;
  const wall = (w, h, m, x, y, z, ry) => { const k = plane(w, h, m, x, y, z); k.rotation.y = ry; g.add(k); const b = plane(w, h, inner, x, y, z); b.rotation.y = ry + Math.PI; b.position.x -= Math.sin(ry) * t; b.position.z -= Math.cos(ry) * t; g.add(b); };
  wall(CW, CH, mf, 0, CH / 2, CD / 2, 0); wall(CW, CH, mf, 0, CH / 2, -CD / 2, Math.PI); wall(CD, CH, ms, CW / 2, CH / 2, 0, Math.PI / 2); wall(CD, CH, ms, -CW / 2, CH / 2, 0, -Math.PI / 2);
  const flaps = [];
  const flap = (w, d, x, z, ry, long) => { const h = new THREE.Group(), k = new THREE.Group(); h.position.set(x, CH, z); h.rotation.y = ry; h.add(k); k.add(box(w, .012, d, kraft, 0, 0, -d / 2)); g.add(h); flaps.push({ k, long }); };
  flap(CD, .4, CW / 2, 0, Math.PI / 2, false); flap(CD, .4, -CW / 2, 0, -Math.PI / 2, false);
  flap(CW, CD / 2, 0, CD / 2, 0, true); flap(CW, CD / 2, 0, -CD / 2, Math.PI, true);
  const tape = box(CW + .01, .004, .14, std(0xd9b98a, { roughness: .35 }), 0, CH + .012, 0); g.add(tape);
  const solid = [ms, ms, mt, kraft, mf, mf];
  return { group: g, flaps, tape, solid, set(open) { for (const f of flaps) { const o = f.long ? open : THREE.MathUtils.clamp(open * 1.7 - .0, 0, 1); f.k.rotation.x = o * 2.35; f.k.position.y = f.long ? .008 : 0; } tape.visible = open < .01; } };
}
