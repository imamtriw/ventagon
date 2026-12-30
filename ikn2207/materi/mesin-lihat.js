// Mesin Pabrik 3D di halaman materi. Satu kanvas dipakai bergantian supaya HP tidak berat.
const Mesin = (() => {
  const T = window.THREE; let r, kv, E, kini = null, muat; const diam = matchMedia('(prefers-reduced-motion: reduce)').matches, jepit = (x, a, b) => Math.max(a, Math.min(b, x));
  const skrip = () => muat ||= new Promise((ok, no) => { if (window.MesinPakan) return ok(); const s = document.createElement('script'); s.src = 'materi/mesin.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
  function siap() {
    if (r) return; kv = document.createElement('canvas'); r = new T.WebGLRenderer({ canvas: kv, antialias: true, alpha: true }); r.localClippingEnabled = true; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.02; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
    const env = new T.Scene(), kt = (w, h, c, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(x === 0 && y > 0 ? 3 : 2), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); }; env.background = new T.Color('#b9c8d1'); kt(7, 7, '#fff', 0, 8, 1); kt(4, 6, '#fff4e2', -8, 3, 4); kt(4, 6, '#dcecff', 8, 2, 3); kt(12, 3, '#8a98a1', 0, -5, 0); const pm = new T.PMREMGenerator(r); E = pm.fromScene(env, .03).texture; pm.dispose();
  }
  function pasang(el) {
    const id = el.dataset.mesin, gi = el.querySelector('.agi'), pin = [...gi.querySelectorAll('i')], li = [...el.querySelectorAll('.apg li')], [bi, bu, bj] = el.querySelectorAll('.atm button'), sudut = el.dataset.sudut.split(',').map(Number), idx = pin.map(p => +p.dataset.b);
    let m, s, cam, tg, D0, az = 0, dl = 0, iris = true, urai = 0, ur = 0, jalan = !diam, fokus = -1, fk = 0, raf = 0, lalu = 0, geser = false, nb = 0, ft, lm = 16, hit = 0, hemat = false;
    const tombol = () => { bi.setAttribute('aria-pressed', iris); bu.setAttribute('aria-pressed', !!ur); bi.disabled = !!ur; bj.textContent = jalan ? 'Jeda' : 'Jalankan'; };
    const arah = () => { const a = sudut[0] + az, e = jepit(sudut[1] + dl, -.1, 1.2); return new T.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)); };
    function bangun() {
      siap(); if (kini && kini !== el) kini.lepas(); kini = el; gi.append(kv); m = MesinPakan.buat(id, { padat: innerWidth < 700 ? .5 : .7 }); s = new T.Scene(); s.environment = E; s.add(m.g); m.iris(iris); m.maju(.05); m.g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = !o.isInstancedMesh || o.count < 60; });
      const k = new T.Box3(); (el.dataset.fokus ? el.dataset.fokus.split(',').map(Number) : idx).forEach(i => k.union(m.bag[i].kotak)); tg = k.getCenter(new T.Vector3()); const R = k.getSize(new T.Vector3()).length() / 2, l = new T.DirectionalLight('#fff3df', 2.1); l.position.copy(tg).add(new T.Vector3(-.5, 1.1, .9).multiplyScalar(R * 2)); l.target.position.copy(tg); l.castShadow = true; const q = l.shadow.camera; q.left = q.bottom = -R * 1.3; q.right = q.top = R * 1.3; q.near = .1; q.far = R * 6; l.shadow.mapSize.set(1024, 1024); l.shadow.normalBias = .04; s.add(l, l.target, new T.HemisphereLight('#dff4ff', '#50605f', .55));
      const lt = new T.Mesh(new T.PlaneGeometry(R * 14, R * 14), new T.ShadowMaterial({ opacity: .18 })); lt.rotation.x = -Math.PI / 2; lt.position.y = m.kotak.min.y - .01; lt.receiveShadow = true; s.add(lt); cam = new T.PerspectiveCamera(30, 1, .1, 900); s.k = k; ukur(); el.classList.add('siap'); lalu = 0; jalankan();
    }
    function ukur() { if (!m) return; const W = gi.clientWidth, H = gi.clientHeight; r.setPixelRatio(hemat ? 1 : Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.6 : 2)); r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); const d = arah(), k = s.k, v = new T.Vector3(); let D = 1; for (; D < 400; D *= 1.03) { cam.position.copy(tg).addScaledVector(d, D); cam.lookAt(tg); cam.updateMatrixWorld(); let ok = 1; for (let i = 0; i < 8; i++) { v.set(i & 1 ? k.max.x : k.min.x, i & 2 ? k.max.y : k.min.y, i & 4 ? k.max.z : k.min.z).project(cam); if (Math.abs(v.x) > 1.04 || Math.abs(v.y) > .98 || v.z > 1) ok = 0; } if (ok) break; } D0 = D; nb = 0; }
    function gambar(ts) {
      raf = 0; if (!m || kini !== el) return; const dt = lalu ? Math.min(.05, (ts - lalu) / 1000) : .016; if (lalu && jalan) { lm += (ts - lalu - lm) * .05; if (++hit === 80 && lm > 42 && !hemat) { hemat = true; ukur(); } } lalu = ts; if (jalan) m.maju(dt); else m.maju(0);
      if (Math.abs(urai - ur) > .002) { urai += (ur - urai) * Math.min(1, dt * 4); if (Math.abs(urai - ur) < .004) urai = ur; m.urai(urai); m.iris(iris && urai < .05); nb = 0; }
      fk += ((fokus >= 0 ? 1 : 0) - fk) * Math.min(1, dt * 5); if (fokus >= 0) ft = m.bag[idx[fokus]].pusat.clone().addScaledVector(m.bag[idx[fokus]].ex, urai); const t = tg.clone(); if (ft) t.lerp(ft, fk * .75);
      cam.position.copy(t).addScaledVector(arah(), D0 * (1 + urai * .55) * (1 - .4 * fk)); cam.lookAt(t); r.shadowMap.autoUpdate = false; if (nb < 3 || nb % (hemat ? 10 : 3) === 0) r.shadowMap.needsUpdate = true; nb++; r.render(s, cam);
      pin.forEach((e, i) => { const b = m.bag[idx[i]], v = b.pusat.clone().addScaledVector(b.ex, urai).project(cam), luar = Math.abs(v.x) > .98 || Math.abs(v.y) > .97; e.style.visibility = luar ? 'hidden' : ''; e.style.left = v.x * 50 + 50 + '%'; e.style.top = 50 - v.y * 50 + '%'; });
      if (jalan || geser || urai !== ur || Math.abs(fk - (fokus >= 0 ? 1 : 0)) > .01) jalankan();
    }
    const jalankan = () => { if (!raf && m) raf = requestAnimationFrame(gambar); };
    el.lepas = () => { if (raf) cancelAnimationFrame(raf); raf = 0; if (!m) return; s.traverse(o => { if (o.isMesh) { o.geometry.dispose(); [].concat(o.material).forEach(x => x.dispose()); if (o.isInstancedMesh) o.dispose(); } if (o.isDirectionalLight) o.dispose(); }); m = s = null; el.classList.remove('siap'); if (kini === el) kini = null; };
    const mulai = () => { if (m) return jalankan(); skrip().then(() => { if (!m && el.isConnected && tampak()) bangun(); }).catch(() => el.classList.add('diam')); };
    const tampak = () => { const b = gi.getBoundingClientRect(); return b.width && b.bottom > 0 && b.top < innerHeight; };
    li.forEach((x, i) => { const b = x.firstElementChild; b.onclick = () => { fokus = fokus === i ? -1 : i; li.forEach((y, k) => { y.classList.toggle('ak', k === fokus); y.firstElementChild.setAttribute('aria-pressed', k === fokus); pin[k].classList.toggle('ak', k === fokus); }); jalankan(); }; });
    bi.onclick = () => { iris = !iris; m?.iris(iris); nb = 0; tombol(); jalankan(); }; bu.onclick = () => { ur = ur ? 0 : 1; tombol(); jalankan(); }; bj.onclick = () => { jalan = !jalan; tombol(); lalu = 0; jalankan(); };
    let sx, sy, sa, se; gi.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; sa = az; se = dl; geser = true; gi.setPointerCapture?.(e.pointerId); mulai(); }); gi.addEventListener('pointermove', e => { if (!geser) return; az = jepit(sa - (e.clientX - sx) / gi.clientWidth * 3, -1.3, 1.3); if (e.pointerType === 'mouse') dl = jepit(se + (e.clientY - sy) / gi.clientHeight * 1.2, -.4, .8); jalankan(); }); const up = () => { geser = false; }; gi.addEventListener('pointerup', up); gi.addEventListener('pointercancel', up);
    new ResizeObserver(() => { if (m) { ukur(); jalankan(); } }).observe(gi); tombol();
    // Mesin menyala saat gambarnya hampir di tengah layar, lalu dilepas saat menjauh.
    new IntersectionObserver(es => { if (es[es.length - 1].isIntersecting) mulai(); }, { rootMargin: '-22% 0px -22% 0px' }).observe(gi); new IntersectionObserver(es => { if (!es[es.length - 1].isIntersecting) el.lepas(); }, { rootMargin: '60px' }).observe(gi);
    el.uji = (a, b) => { jalan = false; fokus = a ?? -1; ur = b || 0; };
  }
  return { pasang };
})();
