/* Manu · in-app 3D car viewer.
   A small WebGL2 renderer for glTF binary files (.glb): one studio light set-up for every car,
   so all five models look the same. Drag to turn, pinch or scroll to zoom, it turns slowly by itself
   when you leave it alone. No libraries, nothing loaded from outside the app. */
(function () {
  const CT = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
  const NC = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  function m4mul(a, b) { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; }
  function m4trs(t, r, s) { const [x, y, z, w] = r, [sx, sy, sz] = s; return new Float32Array([(1 - 2 * (y * y + z * z)) * sx, 2 * (x * y + z * w) * sx, 2 * (x * z - y * w) * sx, 0, 2 * (x * y - z * w) * sy, (1 - 2 * (x * x + z * z)) * sy, 2 * (y * z + x * w) * sy, 0, 2 * (x * z + y * w) * sz, 2 * (y * z - x * w) * sz, (1 - 2 * (x * x + y * y)) * sz, 0, t[0], t[1], t[2], 1]); }
  const m4ident = () => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  function persp(f, a, n, fa) { const t = 1 / Math.tan(f / 2); return new Float32Array([t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (fa + n) / (n - fa), -1, 0, 0, 2 * fa * n / (n - fa), 0]); }
  function lookAt(e, c, u) { const z = norm(sub(e, c)), x = norm(cross(u, z)), y = cross(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]); }
  function xf(m, p) { return [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]]; }

  const VS = `#version 300 es
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec2 aU; uniform mat4 uM, uVP; uniform mat3 uNM;
out vec3 vW; out vec3 vN; out vec2 vU;
void main(){ vec4 w = uM*vec4(aP,1.); vW = w.xyz; vN = normalize(uNM*aN); vU = aU; gl_Position = uVP*w; }`;
  const FS = `#version 300 es
precision highp float; in vec3 vW; in vec3 vN; in vec2 vU;
uniform vec4 uBase; uniform float uMet, uRough, uGlass, uPaint, uEmis; uniform sampler2D uTex; uniform bool uHasTex; uniform vec3 uEye;
out vec4 o;
vec3 env(vec3 r){
  float y = r.y;
  vec3 c = mix(vec3(.025,.03,.04), vec3(.22,.24,.28), smoothstep(-.25,.15,y));
  c += vec3(1.6) * smoothstep(.55,.62,y) * (1.-smoothstep(.80,.86,y));
  c += vec3(.9) * smoothstep(.20,.24,y) * (1.-smoothstep(.30,.34,y)) * smoothstep(.2,.8,abs(r.z));
  return c; }
void main(){
  vec4 b = uBase; if(uHasTex){ vec4 t = texture(uTex,vU); b *= vec4(pow(t.rgb,vec3(2.2)), t.a); }
  vec3 N = normalize(vN); vec3 V = normalize(uEye - vW); if(dot(N,V)<0.) N = -N;
  vec3 L1 = normalize(vec3(-.45,.85,.55)), L2 = normalize(vec3(.6,.4,-.5));
  float rough = clamp(uRough,.08,1.), met = uMet;
  vec3 F0 = mix(vec3(.04), b.rgb, met);
  float fres = pow(1.-max(dot(N,V),0.),5.);
  vec3 F = F0 + (1.-F0)*fres;
  vec3 dif = b.rgb*(1.-met) * ( mix(vec3(.10,.11,.13), vec3(.55,.58,.62), N.y*.5+.5) + 1.25*max(dot(N,L1),0.) + .35*max(dot(N,L2),0.) );
  float sh = 2./(rough*rough+.002);
  vec3 H1 = normalize(L1+V);
  vec3 spec = vec3(pow(max(dot(N,H1),0.),sh)) * (sh+2.)/8. * .9;
  vec3 R = reflect(-V,N);
  vec3 e = env(R) * mix(1., .25, rough);
  vec3 col = dif + (spec + e) * F;
  if(uPaint>.5){ float cf = .04 + .96*fres; col += env(R)*cf*.85; }
  float a = b.a;
  if(uGlass>.5){ col = vec3(.015,.02,.03) + env(R)*(.10+.9*fres); a = .86; }
  col += b.rgb*uEmis;
  col = col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);
  o = vec4(pow(clamp(col,0.,1.),vec3(1./2.2)), a); }`;
  const GVS = `#version 300 es
layout(location=0) in vec2 aP; uniform mat4 uVP; uniform vec3 uC; uniform vec2 uS; out vec2 vP;
void main(){ vP = aP; gl_Position = uVP*vec4(uC.x+aP.x*uS.x, uC.y, uC.z+aP.y*uS.y, 1.); }`;
  const GFS = `#version 300 es
precision highp float; in vec2 vP; out vec4 o;
void main(){ float d = length(vP); float a = (.42*exp(-d*d*5.5) + .40*exp(-d*d*26.)) * (1.-smoothstep(.75,1.,d)); o = vec4(0.,0.,0.,a); }`;

  // per-car settings: which material is the body paint, which parts to darken, which way the car faces
  const CARS = {
    tesla: { paint: ["Material_2125765635"], recolor: { Material_2125767099: [0.16, 0.17, 0.18, 1], Rubber_Rough: [0.035, 0.035, 0.04, 1], Rubber_Rough222: [0.035, 0.035, 0.04, 1] } },
    vw: { paint: ["carpaint"] },
    kia: { paint: ["carpaint_251226441"], flip: true },
    bmw: { paint: ["car_paint.001"], flip: true },
    volvo: { paint: ["Main_color"] },
    byd: { paint: ["CarPaint"] }
  };
  const cache = {};

  async function fetchWithProgress(url, onp) {
    const r = await fetch(url); if (!r.ok) throw new Error("HTTP " + r.status);
    const total = +r.headers.get("content-length") || 0;
    if (!r.body || !total) return await r.arrayBuffer();
    const rd = r.body.getReader(); const chunks = []; let got = 0;
    for (;;) { const { done, value } = await rd.read(); if (done) break; chunks.push(value); got += value.length; onp && onp(got / total); }
    const out = new Uint8Array(got); let o = 0; for (const c of chunks) { out.set(c, o); o += c.length; } return out.buffer;
  }

  async function buildScene(gl, buf, car) {
      const dv = new DataView(buf); const jl = dv.getUint32(12, true);
    const J = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jl)));
    const binOff = 20 + jl + 8;
    const vw = i => { const v = J.bufferViews[i]; return { off: binOff + (v.byteOffset || 0), len: v.byteLength, stride: v.byteStride || 0 }; };
    const acc = i => { const a = J.accessors[i], v = vw(a.bufferView), T = CT[a.componentType], n = NC[a.type];
      const es = T.BYTES_PER_ELEMENT, st = v.stride || es * n, off = v.off + (a.byteOffset || 0);
      const out = new Float32Array(a.count * n);
      if (st === es * n && off % es === 0) { const src = new T(buf, off, a.count * n); for (let k = 0; k < out.length; k++) out[k] = src[k]; }
      else { const d = new DataView(buf); const g = { 5126: "getFloat32", 5125: "getUint32", 5123: "getUint16", 5121: "getUint8", 5122: "getInt16", 5120: "getInt8" }[a.componentType];
        for (let k = 0; k < a.count; k++) for (let c = 0; c < n; c++) out[k * n + c] = d[g](off + k * st + c * es, true); }
      if (a.normalized) { const s = { 5121: 255, 5123: 65535, 5120: 127, 5122: 32767 }[a.componentType]; for (let k = 0; k < out.length; k++) out[k] /= s; }
      return out; };
    const idx = i => { const a = J.accessors[i], v = vw(a.bufferView), T = CT[a.componentType]; const o0 = v.off + (a.byteOffset || 0); return Uint32Array.from(new T(buf.slice(o0, o0 + a.count * T.BYTES_PER_ELEMENT))); };
    const texCache = {};
    const tex = async ti => { if (ti in texCache) return texCache[ti]; const t = J.textures[ti]; const img = J.images[t.source]; if (img.bufferView === undefined) return null;
      const v = vw(img.bufferView); const bmp = await createImageBitmap(new Blob([new Uint8Array(buf, v.off, v.len)], { type: img.mimeType || "image/png" }));
      const g = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, g); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bmp); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
      return texCache[ti] = g; };
    const draws = [];
    const walk = async (ni, parent) => { const n = J.nodes[ni];
      const local = n.matrix ? new Float32Array(n.matrix) : m4trs(n.translation || [0, 0, 0], n.rotation || [0, 0, 0, 1], n.scale || [1, 1, 1]);
      const W = m4mul(parent, local);
      if (n.mesh !== undefined) for (const pr of J.meshes[n.mesh].primitives) {
        if (pr.mode !== undefined && pr.mode !== 4) continue;
        const pos = acc(pr.attributes.POSITION); let nor = pr.attributes.NORMAL !== undefined ? acc(pr.attributes.NORMAL) : null;
        const uv = pr.attributes.TEXCOORD_0 !== undefined ? acc(pr.attributes.TEXCOORD_0) : new Float32Array(pos.length / 3 * 2);
        const ind = pr.indices !== undefined ? idx(pr.indices) : Uint32Array.from({ length: pos.length / 3 }, (_, i) => i);
        if (!nor) { nor = new Float32Array(pos.length); for (let t = 0; t < ind.length; t += 3) { const a = ind[t], b = ind[t + 1], c = ind[t + 2];
          const pa = [pos[a * 3], pos[a * 3 + 1], pos[a * 3 + 2]], fn = cross(sub([pos[b * 3], pos[b * 3 + 1], pos[b * 3 + 2]], pa), sub([pos[c * 3], pos[c * 3 + 1], pos[c * 3 + 2]], pa));
          for (const v of [a, b, c]) { nor[v * 3] += fn[0]; nor[v * 3 + 1] += fn[1]; nor[v * 3 + 2] += fn[2]; } } }
        const mi = pr.material !== undefined ? pr.material : -1; const M = mi >= 0 ? J.materials[mi] : {};
        const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
        for (const [loc, data, n2] of [[0, pos, 3], [1, nor, 3], [2, uv, 2]]) { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, n2, gl.FLOAT, false, 0, 0); }
        const eb = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, eb); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ind, gl.STATIC_DRAW);
        const pbr = M.pbrMetallicRoughness || {};
        const bbox = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
        for (let k = 0; k < pos.length; k += 3) { const w = xf(W, [pos[k], pos[k + 1], pos[k + 2]]); for (let c = 0; c < 3; c++) { if (w[c] < bbox[c]) bbox[c] = w[c]; if (w[c] > bbox[c + 3]) bbox[c + 3] = w[c]; } }
        draws.push({ vao, count: ind.length, W, name: M.name || String(mi), base: pbr.baseColorFactor || [1, 1, 1, 1], met: pbr.metallicFactor ?? 1, rough: pbr.roughnessFactor ?? 1,
          tex: pbr.baseColorTexture ? await tex(pbr.baseColorTexture.index) : null,
          glass: !!(M.extensions && M.extensions.KHR_materials_transmission) || M.alphaMode === "BLEND",
          emis: M.emissiveFactor ? Math.max(...M.emissiveFactor) : 0, bbox }); }
      for (const c of (n.children || [])) await walk(c, W); };
    const sc = J.scenes[J.scene || 0];
    for (const r of sc.nodes) await walk(r, m4ident());
    const bb = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
    for (const d of draws) for (let c = 0; c < 3; c++) { bb[c] = Math.min(bb[c], d.bbox[c]); bb[c + 3] = Math.max(bb[c + 3], d.bbox[c + 3]); }
    return { draws, bb, opts: CARS[car] || {} };
  }

  function create(canvas, opts = {}) {
    const gl = canvas.getContext("webgl2", { antialias: true, premultipliedAlpha: false, alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: !!opts.preserve });
    if (!gl) return null;
    function prog(v, f) { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(sh); gl.attachShader(p, sh); } gl.linkProgram(p); return p; }
    const P = prog(VS, FS), G = prog(GVS, GFS); const U = n => gl.getUniformLocation(P, n);
    const q = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, q); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const gv = gl.createVertexArray(); gl.bindVertexArray(gv); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    let scene = null, raf = 0, alive = true;
    const view = { yaw: opts.yaw ?? 38, pitch: opts.pitch ?? 11, zoom: 1, auto: true, lastTouch: 0 };

    async function load(car, url, onp) {
      const buf = cache[url] || (cache[url] = await fetchWithProgress(url, onp));
      onp && onp(1);
      scene = await buildScene(gl, buf, car);

      kick();
    }

    function frame() {
      raf = 0; if (!alive || !scene) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(2, Math.round(canvas.clientWidth * dpr)), h = Math.max(2, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
      const { draws, bb, opts } = scene;
      const size = [bb[3] - bb[0], bb[4] - bb[1], bb[5] - bb[2]];
      const lenAxis = size[0] >= size[2] ? 0 : 2; const L = size[lenAxis], H = size[1];
      const s = 4.6 / L;
      let R = lenAxis === 0 ? m4ident() : m4trs([0, 0, 0], [0, Math.SQRT1_2, 0, Math.SQRT1_2], [1, 1, 1]);
      if (opts.flip) R = m4mul(m4trs([0, 0, 0], [0, 1, 0, 0], [1, 1, 1]), R);
      const C = m4trs([-(bb[0] + bb[3]) / 2, -bb[1], -(bb[2] + bb[5]) / 2], [0, 0, 0, 1], [1, 1, 1]);
      const Mcar = m4mul(m4trs([0, 0, 0], [0, 0, 0, 1], [s, s, s]), m4mul(R, C));
      const tgt = [0, H * s * 0.42, 0];
      const fov = 24, yr = view.yaw * Math.PI / 180, pr = view.pitch * Math.PI / 180;
      const tv = Math.tan(fov * Math.PI / 360), th = tv * w / h; const dist = Math.max(2.75 / th, 1.7 / tv) / view.zoom;
      const eye = [tgt[0] + dist * Math.cos(pr) * Math.sin(yr), tgt[1] + dist * Math.sin(pr), tgt[2] + dist * Math.cos(pr) * Math.cos(yr)];
      const VP = m4mul(persp(fov * Math.PI / 180, w / h, 0.1, 200), lookAt(eye, tgt, [0, 1, 0]));
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(G); gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(gv);
      gl.uniformMatrix4fv(gl.getUniformLocation(G, "uVP"), false, VP); gl.uniform3f(gl.getUniformLocation(G, "uC"), 0, 0.002, 0);
      gl.uniform2f(gl.getUniformLocation(G, "uS"), 2.75, size[lenAxis === 0 ? 2 : 0] * s * 0.78); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.useProgram(P); gl.enable(gl.DEPTH_TEST);
      gl.uniformMatrix4fv(U("uVP"), false, VP); gl.uniform3fv(U("uEye"), eye); gl.uniform1i(U("uTex"), 0);
      const paint = new Set(opts.paint || []), paintColor = view.paint || [0.86, 0.87, 0.89, 1];
      for (const d of [...draws.filter(d => !d.glass), ...draws.filter(d => d.glass)]) {
        const M = m4mul(Mcar, d.W);
        gl.uniformMatrix4fv(U("uM"), false, M);
        gl.uniformMatrix3fv(U("uNM"), false, new Float32Array([M[0], M[1], M[2], M[4], M[5], M[6], M[8], M[9], M[10]]));
        const isPaint = paint.has(d.name); const rc = opts.recolor && opts.recolor[d.name];
        gl.uniform4fv(U("uBase"), isPaint ? paintColor : (rc || d.base));
        gl.uniform1f(U("uMet"), isPaint ? 0.35 : (rc ? 0 : Math.min(d.met, 1))); gl.uniform1f(U("uRough"), isPaint ? 0.32 : (rc ? 0.85 : d.rough));
        gl.uniform1f(U("uGlass"), d.glass ? 1 : 0); gl.uniform1f(U("uPaint"), isPaint ? 1 : 0); gl.uniform1f(U("uEmis"), d.emis * 0.6);
        gl.uniform1i(U("uHasTex"), d.tex && !isPaint && !rc ? 1 : 0); if (d.tex) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, d.tex); }
        gl.depthMask(!d.glass);
        gl.bindVertexArray(d.vao); gl.drawElements(gl.TRIANGLES, d.count, gl.UNSIGNED_INT, 0);
      }
      gl.depthMask(true);
      if (view.auto && performance.now() - view.lastTouch > 2500 && !matchMedia("(prefers-reduced-motion: reduce)").matches) { view.yaw += 0.18; kick(); }
    }
    function kick() { if (!raf && alive) raf = requestAnimationFrame(frame); }

    // input: drag to turn, pinch / wheel to zoom, tap to turn 45°
    const pts = new Map(); let pinch0 = 0, zoom0 = 1, moved = 0, downAt = 0;
    canvas.addEventListener("pointerdown", e => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; downAt = performance.now(); view.lastTouch = performance.now();
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch0 = Math.hypot(a[0] - b[0], a[1] - b[1]); zoom0 = view.zoom; } });
    canvas.addEventListener("pointermove", e => { if (!pts.has(e.pointerId)) return; const p = pts.get(e.pointerId); const dx = e.clientX - p[0], dy = e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]);
      view.lastTouch = performance.now();
      if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); view.zoom = Math.min(1.8, Math.max(0.75, zoom0 * d / (pinch0 || d))); }
      else { view.yaw -= dx * 0.45; view.pitch = Math.min(40, Math.max(2, view.pitch + dy * 0.25)); moved += Math.abs(dx) + Math.abs(dy); }
      kick(); });
    const up = e => { pts.delete(e.pointerId); if (moved < 6 && performance.now() - downAt < 300) { animateYaw(view.yaw - 45); } };
    canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", e => pts.delete(e.pointerId));
    canvas.addEventListener("wheel", e => { e.preventDefault(); view.zoom = Math.min(1.8, Math.max(0.75, view.zoom * (e.deltaY < 0 ? 1.06 : 0.94))); view.lastTouch = performance.now(); kick(); }, { passive: false });
    function animateYaw(to) { const from = view.yaw, t0 = performance.now(); view.lastTouch = t0;
      const step = () => { const k = Math.min(1, (performance.now() - t0) / 520); const e = 1 - Math.pow(1 - k, 3); view.yaw = from + (to - from) * e; view.lastTouch = performance.now(); frame(); if (k < 1 && alive) requestAnimationFrame(step); };
      requestAnimationFrame(step); }
    const ro = new ResizeObserver(() => kick()); ro.observe(canvas);
    return {
      load, view, kick,
      setPaint(rgb) { view.paint = rgb ? [rgb[0], rgb[1], rgb[2], 1] : null; kick(); },
      setView(yaw, pitch) { let y = yaw; const cur = view.yaw; y = cur + ((((y - cur) % 360) + 540) % 360 - 180); animateYaw(y); if (pitch !== undefined) view.pitch = pitch; },
      destroy() { alive = false; ro.disconnect(); if (raf) cancelAnimationFrame(raf); const lose = gl.getExtension("WEBGL_lose_context"); lose && lose.loseContext(); }
    };
  }

  // ---------- Drive cluster: a live road scene with the real cars (29 – 32, 31n) ----------
  // Ego car = Tesla Model Y seen from behind; traffic = the other project cars in different paints.
  // state: "calm" (Autosteer: blue lane), "fading" (lane lines fade in and out), "takeover" (lines gone, car slows),
  // "steer" (you drive: plain white lines), "stop" (no response: the car slows to a stop).
  const RVS = `#version 300 es
layout(location=0) in vec2 aP; uniform mat4 uVP; out vec3 vW;
void main(){ vec3 w = vec3(aP.x*40., 0., mix(25., -320., aP.y*.5+.5)); vW = w; gl_Position = uVP*vec4(w,1.); }`;
  const RFS = `#version 300 es
precision highp float; in vec3 vW; out vec4 o;
uniform float uOff, uBlue, uEgo, uDash, uFlick, uOuter, uT;
float line(float x, float c, float w){ float d = abs(x-c); float aa = fwidth(x)*1.2; return 1.-smoothstep(w-aa, w+aa, d); }
float dash(float z, float on, float per){ float f = fract((z+uOff)/per); return step(f, on/per); }
void main(){
  float far = -vW.z;
  vec3 road = mix(vec3(.30,.32,.35), vec3(.055,.065,.08), smoothstep(-4., 90., far));
  road = mix(road, vec3(.035,.04,.05), step(9.6, abs(vW.x)) * .85);
  vec3 col = road; float x = vW.x;
  float wl = .09 + far*.0016;
  // road edges, outer dashed lanes
  float edge = line(x,-9.25,wl) + line(x,9.25,wl);
  float outer = (line(x,-5.55,wl) + line(x,5.55,wl)) * dash(vW.z, 3., 12.) * uOuter;
  col = mix(col, vec3(.85,.88,.92), clamp(edge*.75 + outer*.8, 0., 1.));
  // ego lane: blue Autosteer path, or white lines (solid / dashed / flickering)
  float egoL = line(x,-1.85,wl*1.25) + line(x,1.85,wl*1.25);
  float pat = mix(1., dash(vW.z, 3., 12.), uDash);
  float fl = mix(1., .25 + .75*smoothstep(.2,.8, .5+.5*sin(uT*2.6 + far*.09)), uFlick);
  vec3 egoCol = mix(vec3(.86,.89,.93), vec3(.66,.83,1.), uBlue);
  col = mix(col, egoCol, clamp(egoL*pat*fl*uEgo, 0., 1.));
  float inLane = 1.-smoothstep(1.7,1.85,abs(x));
  col = mix(col, vec3(.20,.42,.72), inLane*uBlue*(.55 - .45*smoothstep(0.,70.,far)));
  float fog = smoothstep(60., 300., far);
  col = mix(col, vec3(.045,.055,.07), fog);
  o = vec4(pow(col, vec3(1.)), 1.); }`;

  function createDrive(canvas, opts = {}) {
    const gl = canvas.getContext("webgl2", { antialias: true, premultipliedAlpha: false, alpha: false, powerPreference: "high-performance" });
    if (!gl) return null;
    function prog(v, f) { const p = gl.createProgram(); for (const [t, s2] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const sh = gl.createShader(t); gl.shaderSource(sh, s2); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(sh); gl.attachShader(p, sh); } gl.linkProgram(p); return p; }
    const P = prog(VS, FS), G = prog(GVS, GFS), Rd = prog(RVS, RFS); const U = n => gl.getUniformLocation(P, n), UR = n => gl.getUniformLocation(Rd, n);
    const q = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, q); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const gv = gl.createVertexArray(); gl.bindVertexArray(gv); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    let alive = true, raf = 0, t0 = performance.now(), last = t0, off = 0;
    const models = {}; // car -> { scene, base }
    const S = { blue: 1, ego: 1, dash: 0, flick: 0, outer: 1, speed: 17.2, target: { blue: 1, ego: 1, dash: 0, flick: 0, outer: 1, speed: 17.2 } };
    const STATES = {
      calm: { blue: 1, ego: 1, dash: 0, flick: 0, outer: 1, speed: 17.2 },
      fading: { blue: 0, ego: 1, dash: 1, flick: 1, outer: .55, speed: 17.2 },
      takeover: { blue: 0, ego: .9, dash: 0, flick: 0, outer: .8, speed: 16.1 },
      steer: { blue: 0, ego: 1, dash: 1, flick: 0, outer: 1, speed: 16.7 },
      stop: { blue: 0, ego: .9, dash: 0, flick: 0, outer: .8, speed: 0 },
      off: { blue: 0, ego: .85, dash: 1, flick: 0, outer: 1, speed: 16.4 } }; // the system switched off, the driver steers on
    function setState(st, instant) { const t = STATES[st] || STATES.calm; S.target = { ...t }; if (instant) Object.assign(S, t); kick(); }
    setState(opts.state || "calm", true);
    // traffic: lane x, base distance ahead, drift amplitude, period (s), model, paint
    const traffic = opts.traffic || [
      { car: "volvo", x: -3.7, z: -15, amp: 5, per: 11, paint: [0.42, 0.06, 0.07] },
      { car: "volvo", x: 0, z: -40, amp: 4, per: 15, paint: [0.07, 0.17, 0.42] },
      { car: "volvo", x: 3.7, z: -70, amp: 9, per: 19, paint: [0.62, 0.63, 0.65] }];
    function baseMatrix(sc) {
      const bb = sc.bb, size = [bb[3] - bb[0], bb[4] - bb[1], bb[5] - bb[2]];
      const lenAxis = size[0] >= size[2] ? 0 : 2, L = size[lenAxis], s2 = 4.6 / L;
      let R = lenAxis === 0 ? m4ident() : m4trs([0, 0, 0], [0, Math.SQRT1_2, 0, Math.SQRT1_2], [1, 1, 1]);
      if (sc.opts.flip) R = m4mul(m4trs([0, 0, 0], [0, 1, 0, 0], [1, 1, 1]), R);
      const C = m4trs([-(bb[0] + bb[3]) / 2, -bb[1], -(bb[2] + bb[5]) / 2], [0, 0, 0, 1], [1, 1, 1]);
      const face = m4trs([0, 0, 0], [0, Math.SQRT1_2, 0, Math.SQRT1_2], [1, 1, 1]); // nose (+x) -> forward (-z)
      return m4mul(face, m4mul(m4trs([0, 0, 0], [0, 0, 0, 1], [s2, s2, s2]), m4mul(R, C)));
    }
    async function loadCar(car, url) {
      if (models[car]) return;
      const buf = cache[url] || (cache[url] = await fetchWithProgress(url));
      const sc = await buildScene(gl, buf, car); models[car] = { scene: sc, base: baseMatrix(sc) }; kick();
    }
    function drawModel(m, T, VP, eye, paintColor) {
      const { draws, opts: o } = m.scene; const paint = new Set(o.paint || []);
      gl.useProgram(P); gl.enable(gl.DEPTH_TEST);
      gl.uniformMatrix4fv(U("uVP"), false, VP); gl.uniform3fv(U("uEye"), eye); gl.uniform1i(U("uTex"), 0);
      const Mcar = m4mul(T, m.base);
      for (const d of [...draws.filter(d => !d.glass), ...draws.filter(d => d.glass)]) {
        const M = m4mul(Mcar, d.W);
        gl.uniformMatrix4fv(U("uM"), false, M);
        gl.uniformMatrix3fv(U("uNM"), false, new Float32Array([M[0], M[1], M[2], M[4], M[5], M[6], M[8], M[9], M[10]]));
        const isPaint = paint.has(d.name); const rc = o.recolor && o.recolor[d.name];
        gl.uniform4fv(U("uBase"), isPaint ? paintColor : (rc || d.base));
        gl.uniform1f(U("uMet"), isPaint ? 0.35 : (rc ? 0 : Math.min(d.met, 1))); gl.uniform1f(U("uRough"), isPaint ? 0.32 : (rc ? 0.85 : d.rough));
        gl.uniform1f(U("uGlass"), d.glass ? 1 : 0); gl.uniform1f(U("uPaint"), isPaint ? 1 : 0); gl.uniform1f(U("uEmis"), d.emis * 0.6);
        gl.uniform1i(U("uHasTex"), d.tex && !isPaint && !rc ? 1 : 0); if (d.tex) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, d.tex); }
        gl.depthMask(!d.glass);
        gl.bindVertexArray(d.vao); gl.drawElements(gl.TRIANGLES, d.count, gl.UNSIGNED_INT, 0);
      }
      gl.depthMask(true);
    }
    function shadow(VP, x, z) {
      gl.useProgram(G); gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(gv);
      gl.uniformMatrix4fv(gl.getUniformLocation(G, "uVP"), false, VP); gl.uniform3f(gl.getUniformLocation(G, "uC"), x, 0.01, z);
      gl.uniform2f(gl.getUniformLocation(G, "uS"), 1.35, 3.0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function frame(now) {
      raf = 0; if (!alive) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now; const t = (now - t0) / 1000;
      const k = 1 - Math.exp(-dt * 3.2); for (const key of ["blue", "ego", "dash", "flick", "outer"]) S[key] += (S.target[key] - S[key]) * k;
      S.speed += (S.target.speed - S.speed) * (1 - Math.exp(-dt * (S.target.speed === 0 ? 0.55 : 1.4)));
      if (!reduce) off += S.speed * dt;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(2, Math.round(canvas.clientWidth * dpr)), h = Math.max(2, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
      gl.clearColor(0.043, 0.055, 0.07, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const sway = reduce ? 0 : Math.sin(t * 0.37) * 0.12;
      const eye = [sway * 0.4, 3.7, 22], tgt = [sway * 0.2, 0, -8];
      const VP = m4mul(persp(30 * Math.PI / 180, w / h, 0.1, 400), lookAt(eye, tgt, [0, 1, 0]));
      // road
      gl.useProgram(Rd); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.bindVertexArray(gv);
      gl.uniformMatrix4fv(UR("uVP"), false, VP); gl.uniform1f(UR("uOff"), off); gl.uniform1f(UR("uT"), t);
      gl.uniform1f(UR("uBlue"), S.blue); gl.uniform1f(UR("uEgo"), S.ego); gl.uniform1f(UR("uDash"), S.dash); gl.uniform1f(UR("uFlick"), S.flick); gl.uniform1f(UR("uOuter"), S.outer);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      // traffic (the ego car slowing down makes the others pull away)
      const cars = traffic.map((c, i) => ({ ...c, zz: c.z + (reduce ? 0 : Math.sin(t * 2 * Math.PI / c.per + i * 1.7) * c.amp) - (17.2 - S.speed) * 0.0 }));
      for (const c of cars) shadow(VP, c.x, c.zz);
      shadow(VP, 0, 0);
      for (const c of cars.sort((a, b) => a.zz - b.zz)) { const m = models[c.car] || models.volvo; if (m) drawModel(m, m4trs([c.x, 0, c.zz], [0, 0, 0, 1], [1, 1, 1]), VP, eye, [c.paint[0], c.paint[1], c.paint[2], 1]); }
      const ego = models[opts.ego || "tesla"]; if (ego) drawModel(ego, m4trs([0, reduce ? 0 : Math.sin(t * 9) * 0.004 * (S.speed / 17), 0], [0, 0, 0, 1], [1, 1, 1]), VP, eye, [0.86, 0.87, 0.89, 1]);
      if (!reduce || Math.abs(S.speed - S.target.speed) > 0.01) kick(); else if (!raf) setTimeout(kick, 500);
    }
    function kick() { if (!raf && alive) raf = requestAnimationFrame(frame); }
    const ro = new ResizeObserver(() => kick()); ro.observe(canvas);
    kick();
    // the driver's car (today's demo car) and the other demo cars as traffic
    function setEgo(car, others) { opts.ego = car; (others || []).forEach((c, i) => { if (traffic[i]) traffic[i].car = c; }); kick(); }
    return { setState, setEgo, loadCar, destroy() { alive = false; ro.disconnect(); if (raf) cancelAnimationFrame(raf); const lose = gl.getExtension("WEBGL_lose_context"); lose && lose.loseContext(); } };
  }
  window.ManuViewer = { create, createDrive, supported: () => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch (e) { return false; } } };
})();
