// Scene pictures that feel deep: every picture comes with a map of how near each point is, so the camera can drift, push in,
// and pass from one place to the next. Sparks, snow and dust float on top. Small, plain WebGL; the page keeps a normal <img> as fallback.
const VS = 'attribute vec2 p; varying vec2 v; void main(){ v=p*.5+.5; gl_Position=vec4(p,0.,1.); }';
const FS = `precision highp float; varying vec2 v; uniform sampler2D A,Az,B,Bz; uniform vec2 ca,cb,o; uniform float m,za,zb,ratio;
vec2 at(sampler2D Z, vec2 c, float push){ vec2 u=(v-.5)*c*.955+.5, q=u; for(int i=0;i<5;i++){ float d=texture2D(Z,q).r-.5; q=u-o*d-(u-.5)*push*(d+.5); } return clamp(q,.001,.999); }
void main(){ vec2 qa=at(Az,ca,za); vec3 a=texture2D(A,qa).rgb; if(m<=.001){ gl_FragColor=vec4(a,1.); return; }
 float d=texture2D(Az,qa).r; vec3 b=texture2D(B,at(Bz,cb,zb)).rgb; float e=d*.62+.10*(abs(v.x-.5)+abs(v.y-.5)); float k=smoothstep(e,e+.30,m*1.06); gl_FragColor=vec4(mix(a,b,k),1.); }`;
const PV = `attribute vec4 s; uniform float t,kind,dpr,amt; uniform vec2 o,box; varying float a; varying float h; void main(){ float d=.35+s.z*1.3; vec2 q; float life=fract(s.w+t*(.03+.05*s.z)*(kind<.5?1.6:1.));
 if(kind<.5){ q=vec2(s.x+sin(t*.7+s.w*40.)*.035*d+sin(t*2.1+s.w*90.)*.008, life*1.25-.12); a=smoothstep(0.,.12,life)*(1.-smoothstep(.55,1.,life))*(.55+.45*sin(t*9.+s.w*300.)); }
 else if(kind<1.5){ q=vec2(fract(s.x+t*.012*d+sin(t*.5+s.w*20.)*.02), 1.1-fract(s.y+t*.045*d)*1.2); a=.9; }
 else if(kind<2.5){ q=vec2(fract(s.x+t*.02*d), s.y*.8+sin(t*.4+s.w*30.)*.03); a=.32*(.5+.5*sin(t*.8+s.w*50.)); }
 else { q=vec2(s.x+sin(t*.21+s.w*30.)*.09, s.y+cos(t*.17+s.w*50.)*.08); a=pow(.5+.5*sin(t*1.3+s.w*70.),3.); }
 h=s.w; a*=amt; q+=o*(d-.6)*2.2; gl_Position=vec4(q*2.-1.,0.,1.); gl_PointSize=(kind<.5?4.2:kind<1.5?6.5:kind<2.5?4.:7.)*d*dpr*(s.w>.93?2.6:1.); }`;
const PF = `precision highp float; varying float a; varying float h; uniform float kind; void main(){ float r=length(gl_PointCoord-.5)*2.; float g=smoothstep(1.,h>.93?.0:.25,r)*a*(h>.93?.45:1.); vec3 c=kind<.5?mix(vec3(1.,.30,.05),vec3(1.,.72,.30),h):kind<1.5?vec3(1.):kind<2.5?vec3(1.,.86,.70):vec3(.93,1.,.55); gl_FragColor=vec4(c*g,kind>.5&&kind<1.5?g:g*.15); }`;
export const KIND = { ember: 0, snow: 1, dust: 2, glow: 3 };

export function createScenic(canvas, { url, reduced = false }) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' }); if (!gl) throw new Error('no webgl');
  const prog = (a, b) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, a], [gl.FRAGMENT_SHADER, b]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p, u }; };
  let P, Q, quad, dots; const N = innerWidth < 800 ? 46 : 90, tex = new Map();
  function init() { P = prog(VS, FS); Q = prog(PV, PF); quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); dots = gl.createBuffer(); let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, a = []; for (let i = 0; i < N * 4; i++) a.push(r()); gl.bindBuffer(gl.ARRAY_BUFFER, dots); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW); }
  init(); let dead = false; canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); dead = true; }); canvas.addEventListener('webglcontextrestored', () => { tex.clear(); init(); dead = false; });
  const up = (im) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  const get = async k => { const im = new Image(); im.src = url(k); await im.decode(); return im; };
  /** Loads a picture and its depth map; safe to call again and again. */
  function need(k) { let e = tex.get(k); if (e) { e.used = performance.now(); return e; } e = { used: performance.now() }; tex.set(k, e); Promise.all([get(k), get(k + 'z')]).then(([a, z]) => { if (dead || tex.get(k) !== e) return; e.a = up(a); e.z = up(z); e.r = a.naturalWidth / a.naturalHeight; api.ready?.(k); }).catch(() => { setTimeout(() => { if (tex.get(k) === e) tex.delete(k); }, 1500); /* and try again */ }); if (tex.size > 5) { const [ok, o] = [...tex].filter(([, x]) => x.a && x !== e).sort((x, y) => x[1].used - y[1].used)[0] || []; if (o) { gl.deleteTexture(o.a); gl.deleteTexture(o.z); tex.delete(ok); } } return e; }
  let time = 0, ox = 0, oy = 0; const aim = { x: 0, y: 0 };
  const cover = e => { const c = canvas.width / canvas.height; return c > e.r ? [1, e.r / c] : [c / e.r, 1]; };
  /** a, b: pictures; m: 0..1 on the way from a to b; push: how far into a; kind: what floats in the air. Returns true once a is on the canvas. */
  function frame(dt, { a, b, m = 0, push = 0, kind, amt = 1 }) {
    if (dead) return false; const A = need(a), Bt = b ? need(b) : null; if (!A.a) return false; const mm = Bt?.a ? m : 0; time += dt; const k = 1 - Math.exp(-dt * 3.2); ox += (aim.x - ox) * k; oy += (aim.y - oy) * k;
    const w = Math.round(canvas.clientWidth * Math.min(devicePixelRatio || 1, 1.75)), h = Math.round(canvas.clientHeight * Math.min(devicePixelRatio || 1, 1.75)); if (!w || !h) return false; if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } gl.viewport(0, 0, w, h);
    const sway = reduced ? 0 : 1, x = (ox * .035 + Math.sin(time * .31) * .008) * sway, y = (oy * .022 + Math.cos(time * .23) * .005) * sway;
    gl.disable(gl.BLEND); gl.useProgram(P.p); gl.bindBuffer(gl.ARRAY_BUFFER, quad); const l = gl.getAttribLocation(P.p, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    [[A.a, 'A'], [A.z, 'Az'], [(Bt?.a && Bt.a) || A.a, 'B'], [(Bt?.a && Bt.z) || A.z, 'Bz']].forEach(([t, n], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(P.u[n], i); });
    gl.uniform2f(P.u.ca, ...cover(A)); gl.uniform2f(P.u.cb, ...cover(Bt?.a ? Bt : A)); gl.uniform2f(P.u.o, x, y); gl.uniform1f(P.u.m, mm); gl.uniform1f(P.u.za, push * .10 + mm * .34); gl.uniform1f(P.u.zb, -.16 * (1 - mm)); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (kind in KIND && !reduced && amt > .01) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(Q.p); gl.bindBuffer(gl.ARRAY_BUFFER, dots); const q = gl.getAttribLocation(Q.p, 's'); gl.enableVertexAttribArray(q); gl.vertexAttribPointer(q, 4, gl.FLOAT, false, 0, 0); gl.uniform1f(Q.u.t, time + 20); gl.uniform1f(Q.u.kind, KIND[kind]); gl.uniform1f(Q.u.dpr, Math.min(devicePixelRatio || 1, 1.75)); gl.uniform1f(Q.u.amt, amt); gl.uniform2f(Q.u.o, x, y); gl.drawArrays(gl.POINTS, 0, N); }
    return true;
  }
  const api = { frame, need, look(x, y) { aim.x = x; aim.y = y; }, has: k => !!tex.get(k)?.a };
  return api;
}
