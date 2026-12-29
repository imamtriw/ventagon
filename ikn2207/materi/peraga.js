// Peraga 3D bergerak untuk materi Pakan Buatan. Memakai three.js r160 yang sama dengan halaman depan Ventagon.
// Geometri tiap adegan ada di adegan/*.js dan baru dimuat saat gambarnya terlihat.
var ADEGAN = {}, IKAN = {};
const Peraga = (() => {
  const T = THREE, diam = matchMedia('(prefers-reduced-motion: reduce)').matches, PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const jepit = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), hal = (a, b, x) => { x = jepit((x - a) / (b - a)); return x * x * (3 - 2 * x); }, fr = x => x - Math.floor(x), acak = i => fr(sin(i * 127.1 + 11.7) * 43758.5453), id = (n, d = 0) => n.toLocaleString('id-ID', { maximumFractionDigits: d });
  const muat = {}, skrip = u => muat[u] = muat[u] || new Promise((y, n) => { const s = document.createElement('script'); s.src = u; s.onload = y; s.onerror = n; document.head.append(s); });
  const DERAU = `float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return .5*ns(p)+.27*ns(p*2.03)+.15*ns(p*4.1)+.08*ns(p*8.3);}`;
  function bahan(nm, d, waktu) {
    if (/^(fish|fin)_/.test(nm)) {
      const k = nm.split('_')[1], fin = nm[1] === 'i' && nm[2] === 'n', tx = (u, w) => { const t = new T.TextureLoader().load(u, () => waktu.kotor = 1); if (w) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
      const m = fin ? new T.MeshStandardMaterial({ map: tx(IKAN[k].f, 1), transparent: true, side: T.DoubleSide, roughness: .45, depthWrite: true, alphaTest: .3 }) : new T.MeshStandardMaterial({ map: tx(IKAN[k].c, 1), bumpMap: tx(IKAN[k].h), bumpScale: 2.2, roughness: .36, metalness: .18 });
      return goyang(m, waktu);
    }
    d = d || { c: '#cccccc', r: .5 };
    if (d.bening) {
      const air = /air|genang|limbah|keruh|minyak/.test(nm), m = new T.MeshStandardMaterial({ color: air ? d.c : '#eaf6fa', transparent: true, opacity: jepit(d.body + (air ? .26 : .13), 0, .8), roughness: .04, metalness: 0, depthWrite: false, envMapIntensity: 1.5 });
      if (nm === 'air') { m.color.set('#3fa3c7'); m.opacity = .33; } if (nm === 'airtong') { m.color.set('#4aa9cd'); m.opacity = .72; } if (nm === 'limbah') m.opacity = .82; if (nm === 'minyak') m.opacity = .62; if (nm === 'genangair') { m.color.set('#8db9c9'); m.opacity = .5; }
      return m;
    }
    const m = new T.MeshStandardMaterial({ color: d.c, roughness: d.r, metalness: d.m || 0, transparent: d.a < 1 || d.tr > .2 && d.tr < 1 && /larva/.test(nm), opacity: /larva/.test(nm) ? .82 : d.a });
    if (d.e) { m.emissive.set(d.c); m.emissiveIntensity = Math.min(.8, d.e * .5); }
    if (/^muka|^rongga|^potong|^kaca/.test(nm)) m.side = T.DoubleSide; if (/^cor$|^kulit|^sirip/.test(nm)) m.side = T.DoubleSide;
    if (d.n) { const n = new T.Color(d.n);
      m.onBeforeCompile = s => { s.uniforms.uN = { value: n }; s.uniforms.uS = { value: Math.min(d.s, 26) };
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;\n#ifdef USE_INSTANCING\nvO+=instanceMatrix[3].xyz*7.;\n#endif');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;uniform vec3 uN;uniform float uS;' + DERAU).replace('#include <color_fragment>', '#include <color_fragment>\nfloat nn=fb(vO*uS);diffuseColor.rgb=mix(uN*(diffuseColor.rgb/max(diffuse,vec3(.001))),diffuseColor.rgb,smoothstep(.34,.66,nn));diffuseColor.rgb*=.86+.28*ns(vO*uS*5.);'); };
      m.customProgramCacheKey = () => 'derau'; }
    return m;
  }
  // tubuh ikan melambai: sumbu x dari kepala ke ekor
  function goyang(m, w) {
    m.onBeforeCompile = s => { s.uniforms.uT = w.uT; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', `#include <begin_vertex>
float fz=0.;
#ifdef USE_INSTANCING
fz=instanceMatrix[3].x*2.3+instanceMatrix[3].y*3.1;
#endif
float xx=clamp(transformed.x,0.,1.2);transformed.y+=.085*pow(xx,1.5)*sin(uT*5.2+fz-xx*4.2);`); };
    m.customProgramCacheKey = () => 'goyang'; return m;
  }
  const b64 = s => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a.buffer; };
  const M4 = T.Matrix4, V = (x, y, z) => new T.Vector3(x, y, z);

  function susun(nama) {
    const [J, raw] = ADEGAN[nama], buf = b64(raw), W = { uT: { value: 0 }, kotor: 1 }, sc = new T.Scene(), R = new T.Group(); R.rotation.x = -PI / 2; sc.add(R);
    const geo = J.geo.map(g => { const G = new T.BufferGeometry(), q = new Uint16Array(buf, g.p[0], g.p[1]), P = new Float32Array(q.length); for (let i = 0; i < q.length; i++) P[i] = g.lo[i % 3] + q[i] / 65535 * g.sp[i % 3];
      G.setAttribute('position', new T.BufferAttribute(P, 3)); G.setAttribute('normal', new T.BufferAttribute(new Int8Array(buf, g.n[0], g.n[1]), 3, true)); if (g.u) G.setAttribute('uv', new T.BufferAttribute(new Uint16Array(buf, g.u[0], g.u[1]), 2, true));
      G.setIndex(new T.BufferAttribute(new (g.w ? Uint32Array : Uint16Array)(buf, g.i[0], g.i[1]), 1)); G.computeBoundingBox(); return G; });
    const mt = {}, bh = (n, t) => { const k = n + (/^lembap|^c\d|^b[0-2]$|^keruh/.test(t) ? '|' + t : ''); return mt[k] = mt[k] || bahan(n, J.mat[n], W); };
    const grup = {}, butir = {}, ikan = {}, kum = {};
    const G = t => grup[t] || (grup[t] = (() => { const g = new T.Group(); g.userData.b = new T.Box3(); R.add(g); return g; })());
    for (const n of J.nodes) {
      const m = bh(n.m, n.t), g = geo[n.g];
      if (n.ik) { const f = ikan[n.ik] = ikan[n.ik] || { t: n.t, M: new M4().fromArray(n.M), k: [] }, key = n.g + '|' + n.m; (kum[key] = kum[key] || { g, m, L: [] }).L.push(f); f.k.push(key); continue; }
      if (n.I) { const A = new Float32Array(buf.slice(n.I[0], n.I[0] + n.I[1] * 4)), c = A.length / 16, o = new T.InstancedMesh(g, m, c); o.instanceMatrix.array.set(A); o.castShadow = !m.transparent; o.receiveShadow = true; o.frustumCulled = false; o.userData.A = A; (butir[n.t] = butir[n.t] || []).push(o); G(n.t).add(o);
        for (let i = 0; i < c; i++) G(n.t).userData.b.expandByPoint(V(A[i * 16 + 12], A[i * 16 + 13], A[i * 16 + 14])); continue; }
      const o = new T.Mesh(g, m); o.castShadow = !m.transparent; o.receiveShadow = !m.transparent; if (m.transparent) o.renderOrder = n.m === 'kaca' ? 3 : 2; G(n.t).add(o); G(n.t).userData.b.union(g.boundingBox);
    }
    const F = Object.values(ikan); for (const k in kum) { const u = kum[k], o = new T.InstancedMesh(u.g, u.m, u.L.length); o.castShadow = F.length < 20; o.frustumCulled = false; u.o = o; u.L.forEach((f, i) => { (f.o = f.o || []).push([o, i]); o.setMatrixAt(i, f.M); }); R.add(o); }
    const mm = new M4(), mp = V(), mq = new T.Quaternion(), ms = V(), e = new T.Euler();
    // --- alat gerak
    const S = { R, W, J, grup, G, butir, F, sc, mt, buang() { geo.forEach(g => g.dispose()); for (const k in mt) { mt[k].map?.dispose(); mt[k].bumpMap?.dispose(); mt[k].dispose(); } },
      // f(i, x, y, z) -> [dx, dy, dz, skala, putar]
      tiap(t, f) { (butir[t] || []).forEach(o => { const A = o.userData.A, B = o.instanceMatrix.array, c = o.count; for (let i = 0; i < c; i++) { const j = i * 16, r = f(i, A[j + 12], A[j + 13], A[j + 14], c); const s = r[3] ?? 1;
          if (r[4]) { mm.fromArray(A, j); mm.decompose(mp, mq, ms); mq.premultiply(new T.Quaternion().setFromEuler(e.set(r[4], r[4] * .7, 0))); mm.compose(mp, mq, ms); mm.toArray(B, j); } else for (let q = 0; q < 12; q++) B[j + q] = A[j + q];
          for (let q = 0; q < 12; q++) B[j + q] *= s; B[j + 12] = A[j + 12] + r[0]; B[j + 13] = A[j + 13] + r[1]; B[j + 14] = A[j + 14] + r[2]; } o.instanceMatrix.needsUpdate = true; }); },
      ikan(t, f) { let i = 0; F.forEach(k => { if (k.t !== t) return; const r = f(i++, k); mm.copy(k.M); if (r[4]) mm.multiply(new M4().makeRotationZ(r[4])); if (r[3] != null) mm.scale(V(r[3], r[3], r[3])); mm.elements[12] += r[0]; mm.elements[13] += r[1]; mm.elements[14] += r[2]; k.o.forEach(([o, n]) => { o.setMatrixAt(n, mm); o.instanceMatrix.needsUpdate = true; }); }); },
      // skala terhadap titik tumpu
      kembang(t, sx, sy, sz, px, py, pz) { const g = grup[t]; if (!g) return; const c = g.userData.c || (g.userData.c = g.userData.b.getCenter(V())); px = px ?? c.x; py = py ?? c.y; pz = pz ?? g.userData.b.min.z; g.scale.set(sx, sy, sz); g.position.set(px * (1 - sx), py * (1 - sy), pz * (1 - sz)); g.visible = sx > .002 && sz > .002; },
      geser(t, x, y, z) { grup[t]?.position.set(x, y, z); },
      putar(t, sumbu, a, px, py, pz) { const g = grup[t]; if (!g) return; const p = V(px, py, pz), q = new T.Quaternion().setFromAxisAngle(sumbu, a); g.quaternion.copy(q); g.position.copy(p).sub(p.clone().applyQuaternion(q)); },
      warna(kunci, a, b, k) { for (const q in mt) if (q.startsWith(kunci)) { mt[q].color.set(a).lerp(new T.Color(b), k); } }
    }; return S;
  }

  // ---------- gerak tiap adegan. t = detik, p = nilai geser. Hasil: { a: nomor aktif, k: teks baca }
  const X = V(1, 0, 0), Y = V(0, 1, 0), urut = (t, n, d = 2.6) => Math.floor(t / d) % n;
  const G = {
    tm1: { f(S, t) {
      S.ikan('ikan', () => [.12 * sin(t * .7), 0, .06 * sin(t * 1.1), null, .03 * sin(t * .7)]);
      S.tiap('jatuh', (i, x, y, z) => { const u = fr(t * .45 + i / 16); return [0, 0, 3.62 - u * u * .87 - z, 1, t * 2 + i]; });
      S.tiap('apung', (i, x) => [.12 * sin(t * .8 + i) + .25 * fr(t * .05 + acak(i)), .04 * cos(t + i), .025 * sin(t * 2 + i * 1.7)]);
      S.tiap('tenggelam', (i, x, y, z) => { const u = fr(t * .22 + i / 3); return [u * .75, -.35 * u, 2.6 - u * .85 - z, u > .9 ? (1 - u) * 10 : 1, t]; });
      S.tiap('larut', (i) => { const u = fr(t * .16 + acak(i)); return [-.5 * u + .1 * sin(t + i), .15 * sin(i), .35 * u, sin(u * PI) * 1.2]; });
      for (let i = 0; i < 5; i++) { const u = fr(t * .12 + i / 5); S.geser('fes' + i, .55 * u - i * .13, 0, .1 - .8 * u + i * .11); }
      S.tiap('sisa', i => i < 8 ? (u => [0, 0, (1 - u) * 1.9, 1, (1 - u) * 5])(jepit(fr(t * .07 + i / 8) * 1.6)) : [0, 0, 0, 1]);
      return { a: urut(t, 5) }; } },
    tm2: { g: { n: 'Tinggi papan merah (lisin)', a: 40, b: 91, v: 57, s: '%' }, f(S, t, p) {
      const h = p / 100 * 2.35, lv = Math.min(h, 2.15) - .04, k = (lv - .15) / 1.15, tm = lv < 2.08;
      S.kembang('merah', 1, 1, h / 1.35, 0, 0, .02); S.kembang('air', 1, 1, k, 0, 0, .15); S.kembang('tumpah', 1 + .03 * sin(t * 9), 1, (lv + .05) / 1.35, 0, 0, 0); S.grup.tumpah.visible = tm; S.kembang('genang', 1 + .03 * sin(t * 2), 1 + .03 * cos(t * 2), 1, 0, -2.05, 0); S.grup.genang.visible = tm;
      const s = .62 + .5 * (lv - .9) / 1.2; S.ikan('ikan', () => [(1 - s) * .95, 0, (1 - s) * .1 + .03 * sin(t), s]);
      return { k: tm ? `Air berhenti di papan merah. Pertumbuhan ikan ikut berhenti di sana.` : 'Papan merah sudah setinggi papan lain. Sekarang papan berikutnya yang menjadi pembatas.', a: urut(t, 4, 3) }; } },
    tm3: { f(S, t) { const a = urut(t, 4, 2.4), u = fr(t / 2.4); for (let i = 0; i < 4; i++) { const on = i === a ? sin(u * PI) : 0; S.ikan('f' + i, (j, k) => [-.04 * on, -.75 * on, -on * (k.M.elements[14] - .28 - .22 * k.M.elements[0]), null, .06 * sin(t + i)]);
        S.tiap('b' + i, (j, x, y, z, c) => [0, 0, 0, i === a && j > c * .55 && u > .5 ? 1 - hal(.5, .62, u) + hal(.94, 1, u) : 1]); } return { a }; } },
    tm3b: { f(S, t) {
      S.ikan('i0', () => [.25 * sin(t * .5), 0, .22 * Math.abs(sin(t * .9)), null, .05 * sin(t)]); S.ikan('i1', () => [.4 * sin(t * .45), 0, .18 * sin(t * .8)]); S.ikan('i2', () => [.3 * sin(t * .35), 0, .02 * sin(t)]);
      S.tiap('b0', i => { const u = fr(t * .1 + acak(i)); return [.05 * sin(t + i), .04 * cos(t * .8 + i), .03 * sin(t * 2 + i) + (u < .12 ? (1 - u / .12) ** 2 * .9 : 0), 1, u < .12 ? u * 30 : 0]; });
      S.tiap('b1', (i, x, y, z) => { const u = fr(t * .035 + acak(i)); return [.06 * sin(t * .7 + i), 0, 2.28 - u * 2 - z, u > .96 ? (1 - u) * 25 : 1, t * .5 + i]; });
      S.tiap('b2', (i, x, y, z) => { const u = fr(t * .12 + acak(i)) * 1.9; return [0, 0, (u < 1 ? 2.28 - u * 2.13 : .15) - z, u > 1.85 ? .01 : 1, u < 1 ? t * 1.5 + i : i]; });
      return { a: urut(t, 3, 3.4) }; } },
    tm4: { f(S, t) { const a = urut(t, 6, 2.2), u = fr(t / 2.2); for (let i = 0; i < 6; i++) { const on = i === a ? sin(u * PI) ** .7 : 0; S.geser('m' + i, 0, -.1 * on, .42 * on); } return { a }; } },
    tm5: { f(S, t) { const KG = [21.63, 21.63, 25.87, 25.87, 5], u = Math.min(5, fr(t / 13) * 13 / 1.9); let z = .12, kg = 0; for (let i = 0; i < 5; i++) { const s = hal(0, 1, u - i), h = KG[i] * .036; S.kembang('l' + i, s > 0 ? 1 : 0, s > 0 ? 1 : 0, Math.max(s, .003), 0, 0, z); z += h; kg += KG[i] * s; } S.G('angka').visible = u >= 5;
      return { a: 4 - Math.min(4, Math.floor(u)), k: `Timbangan: ${id(kg, 1)} kg` }; } },
    tm6: { f(S, t) { const v = .34; S.putar('ulir', X, -t * 2 * PI * v / .589, 0, 0, 0); S.putar('pisau', X, t * 5, 0, 0, 0);
      S.tiap('adonan', (i, x, y, z) => { const L = 3.9, u = fr((x + 2.1) / L + t * v / L), nx = -2.1 + u * L; return [nx - x, 0, 0, u < .04 ? u * 25 : u > .97 ? (1 - u) * 33 : 1 - .15 * u, t * 1.3 + i]; });
      S.kembang('untai', .35 + .65 * fr(t * 1.6), 1, 1, 2.05, 0, 0);
      S.tiap('jatuh', (i, x, y, z) => { const u = fr(t * .8 + i / 16); return [.25 * u, 0, -.2 - 1.15 * u * u - z, 1, t * 6 + i]; });
      return { a: urut(t, 6, 2.6) }; } },
    tm7: { g: { n: 'Lama disimpan', a: 0, b: 60, v: 40, s: ' hari', maju: 6 }, f(S, t, p) { const k = p / 60; S.warna('karunglembap', '#efeadf', '#8f8a62', k); S.kembang('genang', .35 + .65 * k, .35 + .65 * k, 1);
      S.tiap('angin', (i, x, y, z) => { const u = fr(t * .22 + acak(i)); return [.12 * sin(u * 9 + i), 0, .15 + u * 2.3 - z, sin(u * PI)]; });
      return { a: urut(t, 6, 2.6), k: k < .15 ? 'Awalnya kedua gudang tampak sama baiknya.' : k < .55 ? 'Karung di lantai mulai menyerap lembap. Udara di balik palet tetap mengalir.' : 'Karung bawah berjamur dan harus dibuang. Karung di palet tetap kering.' }; } },
    tm8: { f(S, t) { const D = 20, x0 = -8.6, x1 = 12.4, u = fr(t / D), hx = x0 + (x1 - x0) * u, P = [-7.7, -6.6, -3.8, -1.3, 2.0, 6.0, 9.0, 10.6, 12.1]; let a = 0; P.forEach((q, i) => { if (hx > q - 1) a = i; });
      S.tiap('paket', (i, x, y, z) => { const q = hx - i * .34; return [q - x, .16 * sin(i * 2.4), .1 * Math.abs(sin(t * 5 + i)) - .12, q > x0 && q < x1 ? 1 + .25 * hal(-1, 3, q) : 0, 0]; });
      for (let i = 0; i < 9; i++) { const g = S.grup['m' + (i + 1)], s = 1 + (i === a ? .035 * (1 + sin(t * 9)) : 0); S.kembang('m' + (i + 1), s, s, s); } const z = hal(0, .06, u) * (1 - hal(.92, 1, u)); return { a, z: .58 * z, p: [2.2 + (jepit(hx, -4.6, 9) - 2.2) * z, 0, 1.1] }; } },
    tm8b: { f(S, t) { const u = fr(t / 6) * 6; S.tiap('padat', (i, x, y, z) => { const q = u - i * .08, w = 1.05, j = q < .5 ? 2.4 - q * q * 5.4 : w - (q - .5) * .62; return [0, 0, q < 0 ? 1.35 : Math.max(0, j - z), q < 0 ? 0 : 1, j > z ? q * 3 : 0]; });
      S.tiap('rongga', (i, x, y, z) => { const q = u - i * .08, j = q < .5 ? 2.4 - q * q * 5.4 : 1.06 - .22 * Math.exp(-(q - .5) * 2.2) * Math.abs(sin((q - .5) * 7)) + .015 * sin(t * 2 + i); return [0, 0, q < 0 ? 1.35 : j - z, q < 0 ? 0 : 1, q < .5 ? q * 3 : 0]; });
      return { a: u < 1.2 ? (u < .6 ? 0 : 1) : u < 3.6 ? 2 : 3 }; } },
    tm9: { f(S, t) { const u = fr(t / 16) * 16; let n = 0; for (let i = 0; i < 12; i++) { const q = hal(i * .42, i * .42 + .5, u); n += q > .5; for (const k in S.mt) if (k.endsWith('|c' + i)) S.mt[k].color.set('#eeeae0').lerp(new T.Color('#4fa257'), q); S.geser('c' + i, 0, -.22 * sin(q * PI), .05 * sin(q * PI)); }
      ['p1', 'p2', 'p3', 'p4'].forEach((k, i) => { const s = hal(5.8 + i * 2, 6.7 + i * 2, u); S.kembang(k, s, s, s); }); return { a: u < 5.8 ? 0 : Math.min(4, 1 + Math.floor((u - 5.8) / 2)), k: `Karung terambil: ${n} dari 12` }; } },
    tm10: { f(S, t) { const a = urut(t, 5, 3), u = fr(t / 3); for (let i = 0; i < 5; i++) S.geser('k' + i, 0, 0, i === a ? .1 * sin(u * PI) : 0);
      S.F.forEach(k => { const q = Math.max(0, Math.min(4, Math.round((k.M.elements[12] + 5) / 2.15))); k.o.forEach(([o, n]) => { const m = k.M.clone(); m.elements[14] += .05 * sin(t * 1.3 + q) - (q === a && q ? .75 * sin(u * PI) : 0); m.elements[12] += .06 * sin(t * .8 + q); o.setMatrixAt(n, m); o.instanceMatrix.needsUpdate = true; }); });
      for (let i = 0; i < 11; i++) S.geser('n' + i, .07 * sin(t * 1.4 + i * 2), .07 * cos(t * 1.1 + i), .06 + .06 * sin(t * 2.6 + i)); return { a, k: ['Tahap 1: kuning telur', 'Tahap 2: pakan hidup', 'Tahap 3: makan campuran', 'Tahap 4: penyapihan', 'Tahap 5: benih'][a] }; } },
    tm11: { g: { n: 'Lama direndam', a: 0, b: 15, v: 0, s: ' menit', maju: 6 }, f(S, t, p) { const k = p / 15; [1, 2].forEach(i => { S.putar('mn' + i, Y, k * PI / 2, [0, 0, 2.7][i], .84, 2.95); S.putar('hr' + i, Y, k * PI / 24, [0, 0, 2.7][i], .835, 2.95); });
      S.tiap('buruk', (i, x, y, z) => { const q = hal(.05 + .5 * acak(i), .35 + .6 * acak(i), k); return [0, 0, -.06 * q, 1 - .97 * q]; }); S.kembang('lumpur', k > .03 ? 1 : 0, k > .03 ? 1 : 0, Math.max(.01, hal(0, 1, k)), 2.7, 0, .07);
      S.tiap('serpih', () => [0, 0, 0, hal(.4, .9, k)]); S.tiap('keruhbutir', (i, x, y, z) => { const q = hal(acak(i) * .7, acak(i) * .7 + .3, k); return [.05 * sin(t * .6 + i), .05 * cos(t * .5 + i), .08 * sin(t * .4 + i * 3) - (1 - q) * (z - .3), q]; });
      for (const q in S.mt) if (q.startsWith('keruh')) { S.mt[q].opacity = .22 + .5 * k; S.mt[q].color.set('#7cc3da').lerp(new T.Color('#b08c58'), Math.min(1, k * 1.5)); }
      return { a: p < 3 ? 0 : urut(t, 2, 3) + 1, k: p < 15 ? `Setelah ${id(p)} menit` : 'Setelah 15 menit: kiri dan tengah masih utuh, kanan sudah hancur.' }; } },
    tm12: { f(S, t) { for (let k = 0; k < 3; k++) S.ikan('ik' + k, (i, f) => { const w = .5 + .2 * acak(i + k * 7), d = f.M.elements[0] < 0 ? 1 : -1; return [.16 * sin(t * w + i * 2), .03 * sin(t + i), .05 * sin(t * .9 + i * 1.3), null, .12 * sin(t * w + i)]; });
      S.tiap('gel', (i, x, y, z) => { const b = .45 + 1.9 * Math.floor((z - .4) / 1.9), u = fr(t * .5 + acak(i)); return [.03 * sin(t * 4 + i), 0, b + .12 + u * .86 - z, .6 + .6 * u]; }); const a = urut(t, 3, 3); for (let k = 0; k < 3; k++) ; return { a }; } },
    tm12b: { f(S, t) { const u = fr(t / 9) * 9, m = hal(1, 2.6, u), s = 1 - .93 * m; S.kembang('pakan', s, s, s, -1.3, 0, 1.3); if (u > 8.4) S.kembang('pakan', hal(8.4, 9, u), hal(8.4, 9, u), hal(8.4, 9, u), -3, 0, 1.25);
      S.ikan('ikan', () => [.03 * sin(t), 0, .03 * sin(t * 1.3)]); S.tiap('serap', (i, x, y, z) => { const q = u - 2.6 - i * .17; return q < 0 || q > 2 ? [0, 0, 0, 0] : [.12 * sin(q * 3 + i), 0, 1.45 + q * .75 - z, 1.25 * sin(q / 2 * PI)]; });
      const g = hal(5.4, 6.8, u) * (1 - hal(8.4, 8.9, u)); S.kembang('feses', g, g, g, 1.5, 0, 1.25); return { a: u < 2.3 ? 0 : u < 5.6 ? 1 : 2, k: u < 2.3 ? 'Masuk: 22 nutrien dan 2 penanda' : u < 5.6 ? 'Diserap: 16 nutrien' : 'Keluar: 6 nutrien dan 2 penanda' }; } },
    tm13: { f(S, t) { const u = fr(t / 11) * 11, FC = [2, 1.5, 1.2], N = [75.4 / 82, 49.8 / 54.5, 34.4 / 38]; for (let i = 0; i < 3; i++) { const h = FC[i] * .95, q = hal(.3, 4, u), w = hal(3.6, 7, u); S.kembang('kr' + i, 1, 1, Math.max(.003, q), [-3.1, 0, 3.1][i] - .62, 0, .2); S.tiap('pk' + i, (j, x, y, z) => { const zz = (z - .2) / h; return [0, 0, zz > q ? .8 * jepit((zz - q) * 6) : 0, zz > q + .12 ? 0 : 1]; }); S.kembang('lb' + i, 1, 1, Math.max(.003, w * N[i]), [-3.1, 0, 3.1][i] + .72, 0, .2); }
      S.ikan('ikan', i => [.05 * sin(t * .8 + i), 0, .04 * sin(t * 1.2 + i)]); return { a: u < 3.6 ? 0 : u < 7 ? 1 : 2 }; } },
    tm14: { f(S, t) { const u = fr(t / 12) * 12; for (let i = 0; i < 4; i++) { const s = hal(i * 2.2, i * 2.2 + .8, u); S.kembang('s' + i, s, s, s); if (i === 1) S.G('jm').visible = s > .98; if (i === 2) S.ikan('s2', (j, k) => [.05 * sin(t + j), 0, .05 * sin(t * 1.3 + j), Math.max(.001, s)]); } S.putar('jm', Y, t * 1.2, -1.6, .035, 1.9);
      [5, 9, 14].forEach((n, j) => { const s = hal(6.8 + j * .5, 7.8 + j * .5, u); S.kembang('ko' + j, s > 0 ? 1 : 0, s > 0 ? 1 : 0, Math.max(.01, s), null, null, 2.27); }); return { a: Math.min(3, Math.floor(u / 2.2)) }; } }
  };

  // ---------- satu mesin gambar untuk semua adegan. Hanya adegan yang terlihat yang bergerak.
  function pasang(el) {
    let kv = el.querySelector('canvas'); const nama = el.dataset.adegan, pin = [...el.querySelectorAll('.agi i')], li = [...el.querySelectorAll('.apg li')], baca = el.querySelector('.abc'), tb = el.querySelector('.jdt'), us = el.querySelector('.aus'), rg = el.querySelector('input'), ro = el.querySelector('output'), gi = el.querySelector('.agi'), A = G[nama];
    let r, S, cam, jalan = !diam, terlihat = false, t = diam ? 4 : 0, lalu = 0, az = 0, el0 = 0, fokus = -1, fk = 0, lm = 16, hit = 0, hemat = false, ik = 0, ip = null, arah, sibuk = false, raf = 0, P0, D0, tg, pp, akt = -1, mati = false, geser = false, nb = 0, sentuh = false;
    const tombol = () => { tb.textContent = jalan ? 'Jeda' : 'Putar'; };
    async function mulai() {
      if (sibuk || r) return; sibuk = true;
      try {
        await skrip('materi/adegan/' + nama + '.js'); const [J] = ADEGAN[nama]; await Promise.all([...new Set(Object.keys(J.mat).filter(k => /^fish_/.test(k)).map(k => k.slice(5)))].map(k => skrip('materi/adegan/ikan_' + k + '.js')));
        if (!terlihat) { sibuk = false; return; }
        r = new T.WebGLRenderer({ canvas: kv, antialias: true, alpha: true, powerPreference: 'low-power' });
      } catch (e) { sibuk = false; el.classList.add('diam'); return; }
      r.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.75 : 2)); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = .92; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
      S = susun(nama); const J = S.J;
      // ruang studio untuk pantulan
      const env = new T.Scene(), kt = (w, h, c, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(x === 0 && y > 0 ? 3 : 2), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); }; env.background = new T.Color('#b9c8d1'); kt(7, 7, '#ffffff', 0, 8, 1); kt(4, 6, '#fff4e2', -8, 3, 4); kt(4, 6, '#dcecff', 8, 2, 3); kt(12, 3, '#8a98a1', 0, -5, 0);
      const pm = new T.PMREMGenerator(r); S.env = pm.fromScene(env, .03); S.sc.environment = S.env.texture; pm.dispose();
      const bx = new T.Box3(); S.R.updateMatrixWorld(true); S.J.geo.length && S.R.traverse(o => { if (o.isInstancedMesh) { const m = new M4(), v = V(); for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); if (S.F.length && !o.userData.A) { const g = o.geometry.boundingBox; for (let q = 0; q < 8; q++) bx.expandByPoint(v.set(q & 1 ? g.max.x : g.min.x, q & 2 ? g.max.y : g.min.y, q & 4 ? g.max.z : g.min.z).applyMatrix4(m).applyMatrix4(S.R.matrixWorld)); } else bx.expandByPoint(v.setFromMatrixPosition(m).applyMatrix4(S.R.matrixWorld)); } } else if (o.isMesh) bx.expandByObject(o); });
      const c = bx.getCenter(V()), z = bx.getSize(V()), rad = z.length() / 2, sun = new T.DirectionalLight('#fff3e0', 2.1); sun.position.copy(c).add(V(-.55, 1.1, .75).multiplyScalar(rad * 1.6)); sun.target.position.copy(c); sun.castShadow = true; const q = sun.shadow.camera; q.left = q.bottom = -rad; q.right = q.top = rad; q.near = .1; q.far = rad * 5; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; sun.shadow.radius = 5; S.sc.add(sun, sun.target, new T.HemisphereLight('#f2f8ff', '#b9b2a4', .75));
      const lt = new T.Mesh(new T.PlaneGeometry(rad * 14, rad * 14), new T.ShadowMaterial({ opacity: .2 })); lt.rotation.x = -PI / 2; lt.position.y = bx.min.y - .004; lt.receiveShadow = true; S.sc.add(lt);
      const w = v => V(v[0], v[2], -v[1]); cam = new T.PerspectiveCamera(30, J.cam[2], .1, 200); tg = c.clone(); arah = w(J.cam[0]).sub(w(J.cam[3])).normalize(); pp = J.pins.slice().sort((a, b) => a[0] - b[0]).map(k => w(k[1])); P0 = [bx, c]; ukur(); el.classList.add('siap'); sibuk = false; jalankan();
    }
    function ukur() { if (!r) return; const W = gi.clientWidth, H = gi.clientHeight; r.setSize(W, H, false); cam.aspect = W / H; const [b] = P0, k = []; for (let i = 0; i < 8; i++) k.push(V(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z)); cam.updateProjectionMatrix(); let d = 2; for (let n = 0; n < 60; n++, d *= 1.06) { cam.position.copy(tg).addScaledVector(arah, d); cam.lookAt(tg); cam.updateMatrixWorld(); if (k.every(v => { const s = v.clone().project(cam); return Math.abs(s.x) < 1.05 && Math.abs(s.y) < .97 && s.z < 1; })) break; } D0 = d; nb = 1; }
    function gambar(ts) {
      raf = 0; if (!r || !terlihat) return; const dt = Math.min(.05, (ts - lalu) / 1000 || 0); if (jalan && lalu) { lm += ((ts - lalu) - lm) * .05; if (++hit === 90 && lm > 38 && !hemat) { hemat = true; r.setPixelRatio(1); ukur(); } } lalu = ts; if (jalan) { t += dt; S.W.uT.value = t; if (A.g?.maju && !sentuh) { rg.value = Math.min(A.g.b, +rg.value + dt * A.g.maju); if (+rg.value >= A.g.b) { el.dataset.tunggu = +(el.dataset.tunggu || 0) + dt; if (+el.dataset.tunggu > 5) { rg.value = A.g.a; el.dataset.tunggu = 0; } } } }
      const h = A.f(S, t, rg ? +rg.value : 0) || {}; if (rg) ro.textContent = id(+rg.value) + A.g.s; if (h.k != null && baca.textContent !== h.k) baca.textContent = h.k;
      const a = fokus >= 0 ? fokus : h.a ?? -1; if (a !== akt) { akt = a; pin.forEach((p, i) => p.classList.toggle('ak', i === a)); li.forEach((p, i) => p.classList.toggle('ak', i === a)); }
      fk += ((fokus >= 0 ? 1 : 0) - fk) * Math.min(1, dt * 5 + (jalan ? 0 : .12)); if (!geser) { if (jalan && fokus < 0 && !sentuh) az += (.16 * sin(t * .25) - az) * Math.min(1, dt); }
      ik += ((h.p && jalan && !sentuh && fokus < 0 ? 1 : 0) - ik) * Math.min(1, dt * 1.5); if (h.p) { const q = V(h.p[0], h.p[2], -h.p[1]); ip = ip ? ip.lerp(q, Math.min(1, dt * 2)) : q; }
      const p = fokus >= 0 ? S.fp = pp[fokus] : S.fp || tg, tt = tg.clone(); if (ip) tt.lerp(ip, ik); tt.lerp(p, fk * .8); const d = arah.clone().applyAxisAngle(V(0, 1, 0), az), sb = V(d.z, 0, -d.x).normalize(); d.applyAxisAngle(sb, el0); cam.position.copy(tt).addScaledVector(d, D0 * (1 - .42 * fk) * (1 - (h.z || 0) * ik)); cam.lookAt(tt);
      r.shadowMap.autoUpdate = false; if (nb < 4 || nb % (hemat ? 8 : 2) === 0) r.shadowMap.needsUpdate = true; nb++; r.render(S.sc, cam);
      pin.forEach((e, i) => { const v = pp[i].clone().project(cam); e.style.visibility = Math.abs(v.x) > .98 || Math.abs(v.y) > .98 ? 'hidden' : ''; e.style.left = jepit(v.x * 50 + 50, 2, 98) + '%'; e.style.top = jepit(50 - v.y * 50, 3, 97) + '%'; });
      if (jalan || geser || S.W.kotor || Math.abs(fk - (fokus >= 0 ? 1 : 0)) > .01) { S.W.kotor = 0; jalankan(); }
    }
    const jalankan = () => { if (!raf && r && terlihat) raf = requestAnimationFrame(gambar); };
    // lepaskan memori bila bab ditutup: HP hanya kuat menyimpan beberapa kanvas 3D
    function lepas() { if (raf) cancelAnimationFrame(raf); raf = 0; if (!r) return; S.env.dispose(); S.buang(); r.dispose(); r.forceContextLoss(); r = S = null; akt = -1; const n = kv.cloneNode(); kv.replaceWith(n); kv = n; el.classList.remove('siap'); }
    tb.onclick = () => { jalan = !jalan; tombol(); lalu = performance.now(); jalankan(); }; us.onclick = () => { t = 0; az = el0 = 0; fokus = -1; sentuh = false; if (rg) { rg.value = A.g.v; el.dataset.tunggu = 0; } jalan = true; tombol(); jalankan(); };
    const pilih = i => { fokus = fokus === i ? -1 : i; el.querySelectorAll('.apg button').forEach((b, k) => b.setAttribute('aria-pressed', k === fokus)); akt = -2; jalankan(); };
    el.querySelectorAll('.apg button').forEach((b, i) => b.onclick = () => pilih(i)); if (rg) rg.oninput = () => { sentuh = true; if (!jalan) { S && (S.W.kotor = 1); } jalankan(); };
    let sx, sy, sa, se; gi.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; sa = az; se = el0; geser = true; gi.setPointerCapture?.(e.pointerId); }); gi.addEventListener('pointermove', e => { if (!geser) return; az = jepit(sa - (e.clientX - sx) / gi.clientWidth * 2.4, -.85, .85); if (e.pointerType === 'mouse') el0 = jepit(se - (e.clientY - sy) / gi.clientHeight * 1.1, -.25, .5); sentuh = sentuh || Math.abs(e.clientX - sx) > 6; jalankan(); }); const up = () => geser = false; gi.addEventListener('pointerup', up); gi.addEventListener('pointercancel', up);
    new ResizeObserver(() => { ukur(); jalankan(); }).observe(gi); tombol();
    new IntersectionObserver(es => { terlihat = es[es.length - 1].isIntersecting; if (terlihat) { lalu = performance.now(); r ? jalankan() : mulai(); } else if (!el.offsetParent) lepas(); }, { rootMargin: '120px' }).observe(el);
    el.uji = (v, s) => { jalan = false; t = v; if (s != null) { rg.value = s; sentuh = true; } S.W.uT.value = v; S.W.kotor = 1; jalankan(); };
  }
  return { pasang, G, mulai: () => document.querySelectorAll('[data-adegan]').forEach(pasang) };
})();
