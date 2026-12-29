// Layar pembuka Ventagon: laut terbuka, lalu enam belas pecahan kristal 3D yang simetris menyatu menjadi logo. Suaranya satu berkas yang sudah selaras dengan waktu animasi (vo/pembuka.py).
const Buka = (() => {
  const asal = document.getElementById('buka'); if (!asal) return { tutup() {}, ulang() {} };
  const bentuk = asal.outerHTML; let kini; try { history.scrollRestoration = 'manual'; } catch { /* bingkai tertutup */ }
  const putar = (E, lagi) => {
  const $ = s => E.querySelector(s), still = matchMedia('(prefers-reduced-motion: reduce)').matches, akar = document.documentElement, c = $('canvas'), SIAPKAN = 15.300, PENUH = 15.900, LEWAT = 4.300;
  let usai = false, mulai = 0, singkat = false, G = null, J = [], beku = false; const acak = i => (Math.sin(i * 127.1) * 43758.5453 % 1 + 1) % 1, jepit = v => Math.max(0, Math.min(1, v)), halus = v => { v = jepit(v); return v * v * v * (v * (v * 6 - 15) + 10); };
  // Kunjungan berikutnya pada hari yang sama langsung ke adegan kristal.
  try { const hari = new Date().toDateString(); singkat = !lagi && localStorage['md-buka'] === hari; localStorage['md-buka'] = hari; } catch { /* penyimpanan ditutup */ }
  const lewat = singkat ? LEWAT : 3.200, logo = 'beranda/ventagon-besar.webp', au = new Audio(); au.preload = 'auto'; au.src = 'beranda/pembuka.mp3'; E.style.setProperty('--m', `${lewat}s`); $('.bkl').src = logo;
  // Garis tepi pecahan dalam persen gambar logo, lalu puncaknya dan tingginya. s: 1 = dicerminkan ke kanan.
  const PECAH = [
    { p: [50, 50, 49, 32.8, 63, 38.8, 61.5, 52, 50, 69.5, 38.5, 52, 37, 39.7], a: [50, 52], h: .15, z: .05, u: 0 },
    { p: [50, 1, 58.3, 9.5, 61, 19, 58.5, 36, 49, 32.8, 40.5, 37, 39.5, 25.5, 40.7, 11], a: [49, 19], h: .11, z: -.04, u: 1 },
    { p: [9.2, 34.5, 24, 40, 34, 44.3, 50, 69.5, 50, 86.3, 27.5, 56, 15.8, 51.2], a: [30.5, 52], h: .12, z: .07, u: 2, s: 1 },
    { p: [10.5, 48.7, 15.8, 51.2, 27.8, 60, 32.3, 71.7, 23.7, 75.8, 8.2, 60.5, 8.2, 55], a: [21.5, 62.5], h: .11, z: .03, u: 4, s: 1 },
    { p: [30.7, 15, 36.2, 18, 38.5, 27, 40, 38.5, 37.5, 45, 33.5, 40, 27.5, 34, 25, 33, 23.7, 26, 27.5, 18.5], a: [31, 28], h: .1, z: -.03, u: 3 },
    { p: [68.8, 16.6, 73.7, 22.8, 71.5, 36, 66.5, 40, 62, 47, 60.5, 39, 60.5, 22], a: [68, 28], h: .1, z: -.03, u: 3 },
    { p: [11.3, 28.3, 25, 33, 27.8, 34, 33.5, 40, 37.5, 45, 37.5, 50, 34, 44.3, 24, 40, 13.5, 35.5], a: [26, 37], h: .07, z: -.02, u: 5, s: 1 },
    { p: [16.5, 52, 27.5, 56, 41.5, 75, 32.3, 71.7, 27.8, 60], a: [31, 64], h: .06, z: -.03, u: 6, s: 1 },
    { p: [16.5, 69, 23.7, 75.8, 32.3, 71.7, 30.8, 85.3, 28.5, 86, 16.8, 79], a: [25, 79.5], h: .08, z: -.03, u: 6, s: 1 },
    { p: [32.3, 71.7, 41.5, 75, 50, 86.3, 50, 98.7, 28.5, 86, 30.8, 85.3], a: [40, 84], h: .1, z: 0, u: 5, s: 1 }];
  function kristal() {
    const T = THREE, d = new T.WebGLRenderer({ canvas: c, alpha: true, antialias: true, powerPreference: 'high-performance' }); d.setClearColor(0, 0); const S = new T.Scene(), K = new T.PerspectiveCamera(30, 1, .1, 60), R = new T.Group(), tex = new T.Texture($('.bkl')); tex.colorSpace = T.NoColorSpace; tex.anisotropy = 4; tex.needsUpdate = true; S.add(R);
    const U = { uG: { value: tex }, uL: { value: new T.Vector3(.4, .6, 1) }, uS: { value: -9 }, uT: { value: 0 }, uD: { value: 1 }, uK: { value: 0 } };
    const kaca = new T.ShaderMaterial({ side: T.DoubleSide, transparent: true, uniforms: { ...U, uB: { value: 0 }, uA: { value: 0 } },
      vertexShader: 'attribute vec4 aH;attribute vec2 aA;uniform float uB;varying vec4 vH;varying vec2 vU;varying vec3 vN,vP;void main(){vU=mix(aA+(uv-aA)*.8,uv,smoothstep(.45,.86,uB));vN=normalMatrix*normal;vH=vec4(normalMatrix*aH.xyz,aH.w);vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*p;}',
      fragmentShader: `uniform sampler2D uG;uniform vec3 uL;uniform float uS,uB,uA,uT;varying vec2 vU;varying vec3 vN,vP;varying vec4 vH;uniform float uK;
        void main(){vec4 g=texture2D(uG,vU);vec3 w=mix(vec3(.05,.42,.5),g.rgb,smoothstep(.2,.9,g.a)),n=normalize(vN),v=normalize(-vP);n=normalize(mix(n,normalize(vH.xyz),smoothstep(0.,1.,vH.w)*uB*1.2));
        float k=max(0.,dot(n,normalize(uL))),f=pow(1.-max(0.,dot(n,v)),2.6);vec3 r=reflect(-v,n);float s=pow(max(0.,dot(r,normalize(uL))),26.);
        float pita=smoothstep(.55,1.,sin(r.y*7.+r.x*4.+uT*.5))*.5+smoothstep(.7,1.,sin(r.x*9.-r.y*3.-uT*.35))*.35;
        vec3 q=w*(.5+k*.85)+vec3(.55,1.,.95)*(s*.95+f*.55)+mix(vec3(.3,.9,.95),vec3(.8,1.,.5),r.y*.5+.5)*pita*.38;
        vec3 o=mix(q,w*(.93+k*.16)+vec3(.8,1.,.9)*(s*.3+f*.1)+vec3(.45,1.,.9)*pita*.13,uB);o+=(w*.55+vec3(.1,.16,.12))*uK;
        float b=vU.x+(vU.y-.5)*.42-uS;o+=vec3(.95,1.,.86)*(exp(-b*b*190.)*.42+exp(-b*b*26.)*.1)*smoothstep(0.,.5,uB);gl_FragColor=vec4(o,uA);}` });
    const L = [];
    const buat = (p, a, h, z, u, sisi) => {
      if (u === 0) p = p.slice(2); const n = p.length / 2; let cx = 0, cy = 0; for (let i = 0; i < n; i++) { cx += p[i * 2] / n; cy += p[i * 2 + 1] / n; }
      const v = [], t = [], hl = [], pu = [], titik = (X, Y, Z) => { pu.push(a[0] / 100, 1 - a[1] / 100); { const a = (X - cx) / 100, b = (cy - Y) / 100, q = Math.hypot(a, b) || 1; v.push(a, b, Z); t.push(X / 100, 1 - Y / 100); if (Z) hl.push(0, 0, Math.sign(Z), 0); else hl.push(a / q, b / q, 0, 1); } };
      for (let i = 0; i < n; i++) { const j = (i + 1) % n, [A, B, C, F] = [p[i * 2], p[i * 2 + 1], p[j * 2], p[j * 2 + 1]]; titik(a[0], a[1], h); titik(A, B, 0); titik(C, F, 0); titik(a[0], a[1], -h * .9); titik(C, F, 0); titik(A, B, 0); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(t, 2)); g.setAttribute('aH', new T.Float32BufferAttribute(hl, 4)); g.setAttribute('aA', new T.Float32BufferAttribute(pu, 2)); g.computeVertexNormals();
      const m = kaca.clone(); Object.assign(m.uniforms, U); const o = new T.Mesh(g, m); o.frustumCulled = false; R.add(o); const x = (cx - 50) / 100, y = (50 - cy) / 100, r = Math.hypot(x, y) || 1;
      L.push({ o, m, u, sisi, rumah: new T.Vector3(x, y, z), arah: u ? new T.Vector3(x / r, y / r, 0) : new T.Vector3(0, 0, 0), jauh: u ? .3 + r * 1.05 : 0, b: acak(u + 3) * 6.283 });
    };
    PECAH.forEach(q => { const cermin = v => v.map((k, i) => i % 2 ? k : 100 - k), sisi = Math.sign(q.a[0] - 50 + (q.u < 2 ? 0 : .001)); buat(q.p, q.a, q.h, q.z, q.u, q.u < 2 ? 0 : sisi); if (q.s) buat(cermin(q.p), cermin(q.a), q.h, q.z, q.u, -sisi); });
    // Logo utuh di belakang pecahan menutup celah halus setelah menyatu.
    const alas = new T.Mesh(new T.PlaneGeometry(1, 1), kaca.clone()); alas.geometry.setAttribute('aA', alas.geometry.attributes.uv); Object.assign(alas.material.uniforms, U); alas.material.fragmentShader = 'uniform sampler2D uG;uniform float uA;varying vec2 vU;varying vec3 vN,vP;void main(){vec4 g=texture2D(uG,vU);gl_FragColor=vec4(g.rgb,g.a*uA);}'; alas.material.depthWrite = false; alas.position.z = 0; alas.scale.setScalar(.985); alas.renderOrder = -1; R.add(alas);
    // Bintik cahaya melayang di ruang yang sama.
    const nB = innerWidth < 700 ? 110 : 190, bp = [], bs = []; for (let i = 0; i < nB; i++) { bp.push(acak(i) - .5, acak(i + 300), acak(i + 600)); bs.push(acak(i + 900) ** 2, acak(i + 1200) * 6.283); }
    const bg = new T.BufferGeometry(); bg.setAttribute('position', new T.Float32BufferAttribute(bp, 3)); bg.setAttribute('aS', new T.Float32BufferAttribute(bs, 2));
    const B = new T.Points(bg, new T.ShaderMaterial({ transparent: true, depthWrite: false, premultipliedAlpha: true, blending: T.AdditiveBlending, uniforms: { ...U, uR: { value: new T.Vector2(1, 1) } }, vertexShader: 'uniform float uT,uD;uniform vec2 uR;attribute vec2 aS;varying float vA;void main(){float y=fract(position.y+uT*(.012+aS.x*.022));vec3 p=vec3(position.x*uR.x+sin(uT*.35+aS.y)*.12,(y-.5)*uR.y,-2.6+position.z*4.6);vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;vA=sin(y*3.1416)*(.35+.65*(.5+.5*sin(uT*1.3+aS.y*3.)));gl_PointSize=uD*(10.+aS.x*46.)/-q.z*2.2;}', fragmentShader: 'varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;float a=exp(-r*r*9.)+.22*exp(-r*r*2.6);gl_FragColor=vec4(vec3(.66,1.,.95)*a*vA*smoothstep(1.,.75,r),0.);}' })); B.frustumCulled = false; S.add(B);
    // Kilau bintang di ujung kristal, dan debu cahaya yang mengitari logo.
    const kb = [[50, 1, 0], [30.7, 15, 0], [69, 16.6, 0], [9.2, 34.5, .05], [90.8, 34.5, .05], [50, 50, .2], [30.5, 52, .19], [69.5, 52, .19], [21, 62, .14], [79, 62, .14], [49, 19, .07], [50, 88, .1]], kg = new T.BufferGeometry(); kg.setAttribute('position', new T.Float32BufferAttribute(kb.flatMap(([a, b, z]) => [(a - 50) / 100, (50 - b) / 100, z]), 3)); kg.setAttribute('aS', new T.Float32BufferAttribute(kb.flatMap((_, i) => [acak(i + 40), i * 1.7]), 2));
    const C = new T.Points(kg, new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, premultipliedAlpha: true, blending: T.AdditiveBlending, uniforms: { ...U, uV: { value: 0 } }, vertexShader: 'uniform float uT,uD,uK,uV;attribute vec2 aS;varying float vA;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;float k=pow(max(0.,sin(uT*(1.5+aS.x*1.2)+aS.y)),14.);vA=uV*min(1.,k+uK*.8);gl_PointSize=uD*(90.+aS.x*90.)*(.45+.55*vA);}', fragmentShader: 'varying float vA;void main(){vec2 p=abs(gl_PointCoord-.5)*2.;float r=length(p),a=exp(-r*r*60.)+.6*exp(-p.x*30.)*exp(-p.y*p.y*9.)+.6*exp(-p.y*30.)*exp(-p.x*p.x*9.);gl_FragColor=vec4(vec3(.88,1.,.94)*a*vA*smoothstep(1.,.6,r),0.);}' })); C.frustumCulled = false; C.renderOrder = 5; R.add(C);
    const nO = 90, op = [], os = []; for (let i = 0; i < nO; i++) { op.push(acak(i + 2000) * 6.283, acak(i + 2300), acak(i + 2600)); os.push(acak(i + 2900) ** 2, acak(i + 3200) * 6.283); } const og = new T.BufferGeometry(); og.setAttribute('position', new T.Float32BufferAttribute(op, 3)); og.setAttribute('aS', new T.Float32BufferAttribute(os, 2));
    const O = new T.Points(og, new T.ShaderMaterial({ transparent: true, depthWrite: false, premultipliedAlpha: true, blending: T.AdditiveBlending, uniforms: { ...U, uV: { value: 0 } }, vertexShader: 'uniform float uT,uD,uK,uV;attribute vec2 aS;varying float vA;void main(){float a=position.x+uT*(.9+position.y*.5),r=.5+position.z*.16;vec3 p=vec3(cos(a)*r,(position.y-.5)*.5+sin(a)*.14+sin(uT*.8+aS.y)*.03,sin(a)*r);vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;vA=uV*(.35+.65*pow(.5+.5*sin(uT*2.6+aS.y),3.))*(1.+uK);gl_PointSize=uD*(10.+aS.x*22.)*4./-q.z;}', fragmentShader: 'varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.8,1.,.7)*(exp(-r*r*14.)+.2*exp(-r*r*3.))*vA*smoothstep(1.,.7,r),0.);}' })); O.frustumCulled = false; O.renderOrder = 6; const RO = new T.Group(); RO.add(O); S.add(RO);
    let sempit = 1, pendek = 1; function ukur() { const w = innerWidth, h = innerHeight, z = Math.min(350, w * .66, h * .41), D = Math.min(1.75, devicePixelRatio || 1); d.setPixelRatio(D); d.setSize(w, h, false); const t = h / z; K.aspect = w / h; K.position.z = t / (2 * Math.tan(Math.PI / 12)); K.updateProjectionMatrix(); pendek = Math.min(1, t * .4 / 1.2); sempit = Math.max(.3, Math.min(1, (w / z / 2 - .5) / .62)); R.position.y = RO.position.y = t * .1; U.uD.value = D * h / 800; B.material.uniforms.uR.value.set(t * w / h * 1.5, t * 1.5); }
    const V = new T.Vector3(), Q = new T.Vector3();
    function gambar(t) {
      U.uT.value = t; U.uL.value.set(Math.sin(t * .55) * .9, .75 + Math.sin(t * .4) * .3, .9); const kilau = [11.1, 13.72].find(k => t >= k && t < k + 1.900); U.uS.value = kilau ? -.45 + halus((t - kilau) / 1.900) * 1.900 : -9;
      const satu = halus((t - 7.4) / 1.800), pukul = t > 9.1 ? Math.exp(-(t - 9.1) * 2.2) * Math.sin(Math.min(1, (t - 9.1) * 5) * Math.PI / 2) : 0;
      // dua putaran: menghadap depan tepat saat benturan (9,2) dan selesai saat "Ventagon" terucap (11,4); satu putaran lagi berakhir bersama "Awaken"
      const diam = halus((t - 11.1) / .8) * (1 - halus((t - 11.7) / .5)) + halus((t - 13.95) / 1.2); R.rotation.y = halus((t - 7) / 4.4) * Math.PI * 4 + halus((t - 12) / 1.900) * Math.PI * 2 + diam * Math.sin((t - (t < 12.9 ? 11.1 : 13.95)) * .9) * .16; R.rotation.x = (1 - satu) * .1 * Math.sin(t * .5) + satu * Math.sin((t - 9.2) * .43) * .07 * halus((t - 9.2) / 2.5); const ketuk = [11.9, 12.48, 13.72].reduce((s, a, i) => s + (t > a ? [.6, .35, 1][i] * Math.exp(-(t - a) * 4.5) * Math.sin(Math.min(1, (t - a) * 9) * Math.PI / 2) : 0), 0); R.scale.setScalar(1 + pukul * .055 + ketuk * .085);
      for (const l of L) {
        const inti = !l.sisi && l.rumah.length() < .3, k = inti ? halus((t - 7.5) / 1.300) : halus((t - 4.3 - l.u * .17) / 2.700), m = halus((t - 7.35 - (6 - l.u) * .045) / 1.700), s = l.sisi || 0; l.o.visible = k > 0; if (!k) continue;
        // jauh di dalam laut, lalu melayang mengelilingi pusat, lalu pulang
        V.copy(l.arah).multiplyScalar(l.jauh * (1 + (1 - k) * .9)); V.x *= sempit; V.y *= pendek; V.z = (1 - k) * -5.5 + Math.sin(t * .7 + l.b) * .05 * (1 - m) + [0, -.35, .5, -.55, .3, -.15, .62][l.u] * (1 - m); V.y += Math.sin(t * .9 + l.b) * .022; Q.copy(l.rumah); Q.z *= 1 - .8 * m; Q.add(V.multiplyScalar(1 - m)); l.o.position.copy(Q);
        const q = 1 - m, p = 1 - k; l.o.rotation.set((.5 * Math.sin(t * .6 + l.b) + p * 2.4) * q, ((s || .6) * (.75 + .3 * Math.sin(t * .5 + l.b)) + (s || 1) * p * 3.2) * q, -s * (.16 + p * 1.3) * q); l.o.scale.setScalar(.35 + .65 * k + .035 * m); l.m.uniforms.uA.value = halus(k * 2.2); l.m.uniforms.uB.value = m * .86;
      }
      { const hadap = halus((Math.abs(Math.cos(R.rotation.y)) - .1) / .25); alas.material.uniforms.uA.value = halus((t - 8.7) / .35) * hadap; alas.visible = t > 8.7 && hadap > 0; } U.uK.value = pukul * .5 + ketuk * .4 + (t > 13.67 ? Math.min(1, (t - 13.67) * 5) * (.12 + .5 * Math.exp(-Math.max(0, t - 13.87) * 1.500)) : 0); C.material.uniforms.uV.value = halus((t - 9.1) / .8); O.material.uniforms.uV.value = halus((t - 8.7) / 1.800); O.visible = t > 8.7; d.render(S, K);
    }
    ukur(); gambar(9.5); gambar(6); return { ukur, gambar, buang() { d.dispose(); d.forceContextLoss(); } };
  }
  const waktu = n => (n - mulai) / 1000 + lewat;
  function jalan(n) { if (!E.isConnected || beku) return; if (!usai && !/^#?(rak)?$/.test(location.hash)) tutup(); if (mulai) G?.gambar(Math.max(0, waktu(n))); requestAnimationFrame(jalan); }
  const redup = () => { if (au.paused) return; const v = au.volume, t0 = performance.now(), j = () => { const k = jepit((performance.now() - t0) / 900); try { au.volume = v * (1 - k); } catch { /* iOS mengatur sendiri */ } if (k < 1) setTimeout(j, 40); else au.pause(); }; j(); };
  // Halaman di belakang dihidupkan dulu selagi masih tertutup, baru pembukanya memudar.
  function siapkan() { akar.classList.remove('membuka'); akar.style.overflow = ''; atas(); }
  // Rak selalu dimulai dari buku utama di atas, walau browser mengingat posisi gulir yang lama.
  function atas() { if (/^#?(rak)?$/.test(location.hash)) scrollTo({ top: 0, behavior: 'instant' }); }
  function tutup(e) { if (usai) return; usai = true; J.forEach(clearTimeout); removeEventListener('keydown', tombol); siapkan(); if (e) redup(); if (typeof Baca !== 'undefined' && /^#?(rak)?$/.test(location.hash)) sambut(e ? 1100 : 500); document.querySelectorAll('[data-dibuka]').forEach(e => { e.inert = false; delete e.dataset.dibuka; }); atas(); setTimeout(atas, 60); setTimeout(() => { beku = true; akar.classList.add('terbuka'); E.classList.add('selam'); setTimeout(() => { E.remove(); G?.buang(); removeEventListener('resize', ubah); akar.classList.remove('terbuka'); }, still ? 0 : 2150); }, e ? 160 : 0); }
  // Narator menyambut di rak. Bila suara masih ditahan browser, ia menunggu ketukan pertama di luar tombol.
  function sambut(ms) { Baca.narator('pustaka', ms).then(ok => { if (ok === false) addEventListener('pointerdown', v => { if (/^#?(rak)?$/.test(location.hash) && !v.target.closest('button,a,dialog')) Baca.narator('pustaka'); }, { once: true }); }); }
  const tombol = e => { if (e.key === 'Escape') { e.preventDefault(); tutup(e); } }, ubah = () => G?.ukur();
  function main() { if (mulai || usai) return; requestAnimationFrame(n => { mulai = n; E.classList.add('siap'); J = [setTimeout(siapkan, (SIAPKAN - lewat) * 1000), setTimeout(() => tutup(), (PENUH - lewat) * 1000)]; }); }
  // Film langsung berjalan. Browser menahan suara sampai layar disentuh sekali; begitu disentuh, suara menyusul tepat di detik yang sama.
  function bunyi() { if (usai) return Promise.resolve(); const pas = () => { try { const w = waktu(performance.now()); if (Math.abs(au.currentTime - w) > .06) au.currentTime = w; } catch { /* belum siap */ } }; pas(); return au.play().then(() => { pas(); E.classList.remove('sunyi'); E.removeEventListener('pointerup', sentuh); removeEventListener('keydown', sentuh); }); }
  const sentuh = e => { if (e.key === 'Escape' || e.target.closest?.('.bkx')) return; bunyi().catch(() => {}); };
  [...document.body.children].forEach(e => { if (e !== E && !/SCRIPT|STYLE/.test(e.tagName) && !e.inert) { e.inert = true; e.dataset.dibuka = ''; } }); akar.style.overflow = 'hidden'; akar.classList.add('membuka'); addEventListener('keydown', tombol); addEventListener('resize', ubah); $('.bkx').onclick = tutup;
  const siap = () => { if (usai || mulai) return; if (still) { E.classList.add('siap'); mulai = 1; J = [setTimeout(() => tutup(), 2500)]; return; } try { G = kristal(); requestAnimationFrame(jalan); } catch { E.classList.add('datar'); } main(); requestAnimationFrame(() => bunyi().catch(() => { if (usai) return; E.classList.add('sunyi'); E.addEventListener('pointerup', sentuh); addEventListener('keydown', sentuh); })); };
  Promise.race([Promise.all([new Promise(r => { document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true }); }), document.fonts?.ready, $('.bkl').decode().catch(() => {})]), new Promise(r => setTimeout(r, 4000))]).then(siap);
  return { E, tutup, main, au, get jalan() { return !!mulai; }, uji(t) { J.forEach(clearTimeout); beku = true; mulai = 1; E.classList.add('siap'); E.getAnimations({ subtree: true }).forEach(a => { a.pause(); a.currentTime = (t - lewat) * 1000; }); G?.gambar(t); } };
  };
  kini = putar(asal);
  return {
    tutup: e => kini.tutup(e), uji: t => kini.uji(t), get au() { return kini.au; }, get jalan() { return kini.jalan; },
    // Tombol rumah di rak: film pembuka diputar lagi dari awal, lengkap dengan suaranya.
    ulang() { if (kini.E.isConnected) return; if (typeof Baca !== 'undefined') Baca.jeda(); scrollTo(0, 0); document.body.insertAdjacentHTML('afterbegin', bentuk); const E = document.getElementById('buka'); E.classList.add('lagi'); kini = putar(E, true); }
  };
})();
