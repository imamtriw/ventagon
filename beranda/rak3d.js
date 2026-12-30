// Buku hardcover 3D di perpustakaan: papan tebal, punggung melengkung, blok kertas, garis foil, dan pita.
// Rak3D.pasang(kanvas, buku, opsi) menjalankan panggung yang berganti sendiri. Bila WebGL tidak ada, halaman memakai buku CSS.
const Rak3D = (() => {
  const L = 1, H = 1.42, T = .17, PAPAN = .024, GARIS = '#d9f7a0', diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const halus = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); }, campur = (a, b, t) => a + (b - a) * t;
  let R, S, K, lingkungan, tekstur = {}, kertas, P = null;
  const gambar = u => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = u; });
  const svg = (kotak, isi, w, h) => gambar('data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${kotak}" width="${w}" height="${h}">${isi}</svg>`));

  function siapkan(kanvas) {
    try { R = new THREE.WebGLRenderer({ canvas: kanvas, alpha: true, antialias: true, powerPreference: 'low-power' }); } catch (e) { return false; }
    R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1;
    S = new THREE.Scene(); K = new THREE.PerspectiveCamera(26, 1, .1, 40);
    // Studio kecil berisi panel cahaya. Pantulannya bergerak di foil saat buku berputar.
    const E = new THREE.Scene(), panel = (w, h, x, y, z, warna, kuat) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(warna).multiplyScalar(kuat), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); E.add(m); };
    E.background = new THREE.Color('#0b2a33'); panel(3, 6, -5, 2, 4, '#ffffff', 5); panel(1, 7, 4, 1, 5, '#d8ffe9', 2.200); panel(7, 2, 0, 6, 1, '#bff3ff', 4); panel(5, 5, 6, -2, -3, '#1b9aa0', 2); panel(1, 5, -1, 0, 7, '#c8f560', 1.500);
    const G = new THREE.PMREMGenerator(R); lingkungan = G.fromScene(E, .03).texture; G.dispose(); S.environment = lingkungan;
    const lampu = new THREE.DirectionalLight('#ffffff', 1.500); lampu.position.set(-2.500, 3, 5); S.add(lampu, new THREE.HemisphereLight('#dffcff', '#06333c', .7));
    return true;
  }

  // Karya garis tiap mata kuliah: satu pola generatif per buku, dicetak sebagai foil. d(k, i, n) menggambar garis ke-i.
  const acak = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const POLA = {
    gelombang: (g, W, Y, f = 1) => { for (let i = 0; i < 46; i++) g(k => { for (let x = -20; x <= W + 20; x += 12) { const u = x / W; k.lineTo(x, Y * .5 + i * 14 * f + Math.sin(u * 4.4 + i * .075) * 74 * (1 - i / 70) + Math.sin(u * 9 - i * .11) * 26); } }, i / 46); },
    // diatom sentris: roset simetri banyak
    roset: (g, W, Y) => { const X = W * .64, Z = Y * .72; for (let i = 0; i < 34; i++) g(k => { const r = 40 + i * 14; for (let a = 0; a <= 180; a++) { const q = a / 180 * Math.PI * 2, s = r * (1 + .11 * Math.cos(q * 12 + i * .16) * (i / 34)); k.lineTo(X + Math.cos(q) * s, Z + Math.sin(q) * s); } }, i / 34); },
    // dua bak melingkar dengan arus
    bak: (g, W, Y) => { for (let i = 0; i < 30; i++) g(k => k.arc(W * .3, Y * .92, 26 + i * 17, 0, 7), i / 30); for (let i = 0; i < 24; i++) g(k => k.arc(W * .96, Y * .56, 20 + i * 13, 0, 7), i / 24); },
    // susunan biji bunga matahari, seperti pelet
    pelet: (g, W, Y) => { for (let i = 4; i < 520; i++) { const a = i * 2.39996, r = Math.sqrt(i) * 25; g(k => k.arc(W * .6 + Math.cos(a) * r, Y * .76 + Math.sin(a) * r, 2.5 + Math.sqrt(i) * .36, 0, 7), i / 520, i % 5 === 0); } },
    // telur dengan embrio
    telur: (g, W, Y) => { const R = acak(77), T = []; for (let n = 0; n < 900 && T.length < 30; n++) { const r = 34 + R() * 76, x = R() * W, y = Y * .5 + R() * Y * .52; if (T.every(q => Math.hypot(q[0] - x, q[1] - y) > q[2] + r + 6)) T.push([x, y, r]); } T.forEach(([x, y, r], j) => { for (let i = 0; i < r / 9; i++) g(k => k.arc(x + i * 1.6, y + i * 2.2, r - i * 9, 0, 7), 1 - i * 9 / r, i > r / 9 - 2 && j % 3 === 0); }); },
    // jaringan simpul
    jaring: (g, W, Y) => { const R = acak(41), N = Array.from({ length: 64 }, () => [R() * W * 1.1 - 30, Y * .47 + R() * Y * .56, 3 + R() * 9]); N.forEach((a, i) => N.slice(i + 1).forEach(b => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d < 150) g(k => { k.moveTo(a[0], a[1]); k.lineTo(b[0], b[1]); }, 1 - d / 170); })); N.forEach(a => g(k => k.arc(a[0], a[1], a[2], 0, 7), 1, a[2] > 6)); },
    // blok isometrik
    blok: (g, W, Y) => { const s = 58; for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) { const x = W * .5 + (c - r) * s * .87, y = Y * .62 + (c + r) * s * .5 - 60, h = 30 + ((r * 7 + c * 13) % 6) * 34; if (x < -80 || x > W + 80) continue; g(k => { k.moveTo(x, y - h); k.lineTo(x + s * .8, y - h + s * .46); k.lineTo(x, y - h + s * .92); k.lineTo(x - s * .8, y - h + s * .46); k.closePath(); k.moveTo(x - s * .8, y - h + s * .46); k.lineTo(x - s * .8, y + s * .46); k.moveTo(x, y - h + s * .92); k.lineTo(x, y + s * .92); k.moveTo(x + s * .8, y - h + s * .46); k.lineTo(x + s * .8, y + s * .46); }, (r + c) / 18, false); } },
    // kontur kepadatan dan titik data
    kontur: (g, W, Y) => { const P = [[W * .34, Y * .74, 1], [W * .82, Y * .62, .8]]; P.forEach(([x, y, f], j) => { for (let i = 0; i < 20; i++) g(k => { for (let a = 0; a <= 90; a++) { const q = a / 90 * Math.PI * 2, r = (14 + i * 17) * f * (1 + .16 * Math.sin(q * 2 + j) + .07 * Math.sin(q * 3 + i * .2)); k.lineTo(x + Math.cos(q) * r * 1.15, y + Math.sin(q) * r * .85); } }, 1 - i / 24); const R = acak(9 + j); for (let i = 0; i < 60; i++) { const q = R() * 7, r = Math.sqrt(-2 * Math.log(R() + .01)) * 80 * f; g(k => k.arc(x + Math.cos(q) * r, y + Math.sin(q) * r * .8, 4.5, 0, 7), 1, true); } }); },
    // lengkung yang saling menopang
    busur: (g, W, Y) => { [[W * .16, 1], [W * .84, -1]].forEach(([x]) => { for (let i = 0; i < 30; i++) g(k => k.ellipse(x, Y * 1.02, 60 + i * 17, 60 + i * 22, 0, Math.PI, Math.PI * 2), 1 - i / 34); }); },
    riak: (g, W, Y) => { [[W * .72, Y * .66, 26], [W * .16, Y * .9, 20], [W * .3, Y * .56, 9]].forEach(([x, y, n]) => { for (let i = 0; i < n; i++) g(k => k.ellipse(x, y, 16 + i * 20, 6 + i * 8.5, -.06, 0, 7), 1 - i / n); }); },
    // arus dalam yang memutar
    arus: (g, W, Y) => { for (let i = 0; i < 40; i++) g(k => { for (let j = 0; j < 70; j++) { const q = j / 70 * 5.4 + i * .055, r = 14 + j * (5.4 + i * .1) + i * 2; k.lineTo(W * .56 + Math.cos(q) * r * 1.1, Y * .75 + Math.sin(q) * r * .8); } }, i / 40); },
    // kolom yang terus naik
    naik: (g, W, Y) => { for (let i = 0; i < 38; i++) g(k => { const x = -10 + i * 20, h = 60 + Math.pow(i / 38, 2.1) * 560 + Math.sin(i * .9) * 26; k.moveTo(x, Y + 20); k.lineTo(x, Y - h); k.arc(x + 7, Y - h, 7, Math.PI, 0); k.lineTo(x + 14, Y + 20); }, i / 38, i % 6 === 5); }
  };
  const MILIK = { IKN2211: 'roset', IKN2101: 'gelombang', IKN2102: 'riak', IKN2205: 'bak', IKN2207: 'pelet', IKN2208: 'telur', IKN2212: 'jaring', IKN2213: 'blok', IKN2216: 'kontur', IKN2303: 'busur', IKN2304: 'arus', IKN2305: 'gelombang', IKN2307: 'naik' };

  // Sampul digambar dua kali: warna, lalu peta foil (biru = logam, hijau = kasar) untuk garis yang mengilap.
  async function sampul(b) {
    if (tekstur[b.kode]) return tekstur[b.kode];
    await document.fonts.load('700 60px Arimo').catch(() => {});
    const W = 720, Y = Math.round(W * H / L), c = document.createElement('canvas'), f = document.createElement('canvas'); c.width = f.width = W; c.height = f.height = Y;
    const x = c.getContext('2d'), y = f.getContext('2d'), w = new THREE.Color(b.warna), nada = (l, s = 1, putar = 0) => { const h = {}; w.getHSL(h, THREE.SRGBColorSpace); return new THREE.Color().setHSL((h.h + putar + 1) % 1, Math.min(1, h.s * s), Math.min(.9, h.l * l), THREE.SRGBColorSpace).getStyle(); };
    // latar doff: gelap di atas untuk judul, lalu dua cahaya berwarna yang saling melebur di bawah
    let g = x.createLinearGradient(0, 0, W * .3, Y); g.addColorStop(0, nada(.3, 1.2)); g.addColorStop(.45, nada(.55, 1.2)); g.addColorStop(1, nada(.8, 1.2)); x.fillStyle = g; x.fillRect(0, 0, W, Y);
    [[.95, .62, .95, nada(1.9, 1.25, -.05), .85], [.08, 1.02, .85, nada(1.7, 1.3, .07), .75], [.5, .86, .5, 'rgb(200,245,96)', .2]].forEach(([u, v, r, warna, a]) => { const q = new THREE.Color(warna).convertLinearToSRGB(), z = k => `rgba(${[q.r, q.g, q.b].map(n => Math.round(n * 255))},${k})`; g = x.createRadialGradient(W * u, Y * v, 0, W * u, Y * v, W * r); g.addColorStop(0, z(a)); g.addColorStop(.5, z(a * .38)); g.addColorStop(1, z(0)); x.fillStyle = g; x.fillRect(0, 0, W, Y); });
    y.fillStyle = 'rgb(0,120,0)'; y.fillRect(0, 0, W, Y);
    // garis foil memudar ke arah judul
    const kab = document.createElement('canvas'), kac = document.createElement('canvas'); kab.width = kac.width = W; kab.height = kac.height = Y; const m = kab.getContext('2d'), o = kac.getContext('2d');
    POLA[MILIK[b.kode] || 'gelombang']((d, s, isi) => [[m, 'rgba(226,255,190,' + (.34 + s * .6) + ')'], [o, 'rgba(0,58,255,' + (.6 + s * .4) + ')']].forEach(([k, warna]) => { k.beginPath(); d(k); k.lineWidth = 2.2; k.strokeStyle = k.fillStyle = warna; if (isi) k.fill(); else k.stroke(); }), W, Y, b.kode === 'IKN2305' ? 1.5 : 1);
    [m, o].forEach(k => { k.globalCompositeOperation = 'destination-in'; const q = k.createLinearGradient(0, Y * .4, 0, Y * .66); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, '#000'); k.fillStyle = q; k.fillRect(0, 0, W, Y); }); x.drawImage(kab, 0, 0); y.drawImage(kac, 0, 0);
    // merek, judul, dan kode
    const logo = await gambar(b.logo); if (logo) x.drawImage(logo, 72, 58, 72, 72); Merek.kanvas(x, 156, 108, 41); Merek.kanvas(y, 156, 108, 41, 'rgb(0,60,150)');
    x.font = '700 28px Arimo'; x.textAlign = 'right'; x.fillStyle = 'rgba(255,255,255,.92)'; x.fillText(b.kode, W - 56, 106); x.textAlign = 'left';
    let uk = 82, baris; const muat = W - 76 - 56; do { uk -= 2; x.font = `700 ${uk}px Arimo`; if ('letterSpacing' in x) x.letterSpacing = `${-uk * .022}px`; baris = ['']; b.judul.split(' ').forEach(k => { const u = `${baris.at(-1)} ${k}`.trim(); if (x.measureText(u).width > muat) baris.push(k); else baris[baris.length - 1] = u; }); } while (baris.length > 3 || baris.some(t => x.measureText(t).width > muat));
    x.fillStyle = '#fff'; baris.forEach((t, i) => x.fillText(t, 74, 176 + uk * .8 + i * uk * 1.08)); if ('letterSpacing' in x) x.letterSpacing = '0px';
    // satu lekuk engsel tipis di dekat punggung
    g = x.createLinearGradient(0, 0, 46, 0); [[0, .3], [.3, 0], [.62, .06], [.78, .42], [.9, .06], [1, 0]].forEach(([p, a]) => g.addColorStop(p, `rgba(0,18,24,${a})`)); x.fillStyle = g; x.fillRect(0, 0, 46, Y); x.fillStyle = 'rgba(255,255,255,.16)'; x.fillRect(41, 0, 2, Y);
    // punggung: polos, kode dan judul membujur
    const p = document.createElement('canvas'); p.width = 128; p.height = Y; const q = p.getContext('2d'); g = q.createLinearGradient(0, 0, 0, Y); g.addColorStop(0, nada(.34, 1.2)); g.addColorStop(1, nada(1, 1.2)); q.fillStyle = g; q.fillRect(0, 0, 128, Y); q.save(); q.translate(64, 60); q.rotate(Math.PI / 2); q.textBaseline = 'middle'; q.fillStyle = GARIS; q.font = '700 38px Arimo'; q.fillText(b.kode, 0, 2); const lk = q.measureText(b.kode).width + 30; let up = 38; do { up--; q.font = `700 ${up}px Arimo`; } while (q.measureText(b.judul).width > Y - 130 - lk && up > 17); q.fillStyle = '#fff'; q.fillText(b.judul, lk, 2); q.restore();
    const jadi = (k, warna) => { const t = new THREE.CanvasTexture(k); if (warna) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy()); return t; };
    return tekstur[b.kode] = { depan: jadi(c, 1), foil: jadi(f), punggung: jadi(p, 1), bawah: (176 + uk * .8 + (baris.length - 1) * uk * 1.08 + uk * .22) / W, gelap: nada(.55), terang: nada(.8, 1.2) };
  }

  const bentuk = (w, h, r) => { const s = new THREE.Shape(); s.moveTo(0, -h / 2); s.lineTo(w - r, -h / 2); s.quadraticCurveTo(w, -h / 2, w, -h / 2 + r); s.lineTo(w, h / 2 - r); s.quadraticCurveTo(w, h / 2, w - r, h / 2); s.lineTo(0, h / 2); s.closePath(); return s; };
  function papan(depan, tepi) {
    const g = new THREE.ExtrudeGeometry(bentuk(L, H, .035), { depth: PAPAN, bevelEnabled: true, bevelThickness: .004, bevelSize: .004, bevelSegments: 2, curveSegments: 6 }), a = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < a.count; i++) u.setXY(i, a.getX(i) / L, a.getY(i) / H + .5); return new THREE.Mesh(g, [depan, tepi]);
  }
  function serat() { if (kertas) return kertas; const c = document.createElement('canvas'); c.width = 64; c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#f4efe0'; x.fillRect(0, 0, 64, 256); for (let i = 0; i < 64; i += 2) { x.fillStyle = `rgba(120,104,70,${.1 + Math.random() * .28})`; x.fillRect(i, 0, 1, 256); } kertas = new THREE.CanvasTexture(c); kertas.colorSpace = THREE.SRGBColorSpace; return kertas; }

  // Tepi bening di sekeliling gambar hero dibuang, supaya hero benar-benar di tengah sampul.
  function pangkas(i) {
    const w = i.naturalWidth, h = i.naturalHeight, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0);
    let a = w, b = h, p = 0, q = 0; try { const d = x.getImageData(0, 0, w, h).data; for (let v = 0; v < h; v += 2) for (let u = 0; u < w; u += 2) if (d[(v * w + u) * 4 + 3] > 40) { a = Math.min(a, u); p = Math.max(p, u); b = Math.min(b, v); q = Math.max(q, v); } } catch { return c; }
    if (p <= a || q <= b) return c; a = Math.max(0, a - 6); b = Math.max(0, b - 6); const k = document.createElement('canvas'); k.width = Math.min(w, p + 8) - a; k.height = Math.min(h, q + 8) - b; k.getContext('2d').drawImage(c, -a, -b); return k;
  }

  async function buat(b) {
    const t = await sampul(b), G = new THREE.Group(), badan = new THREE.Group(); G.add(badan); badan.position.x = -L / 2; const kilau = { value: -1 };
    const muka = new THREE.MeshPhysicalMaterial({ map: t.depan, roughnessMap: t.foil, metalnessMap: t.foil, roughness: 1, metalness: 1, clearcoat: .4, clearcoatRoughness: .2, envMapIntensity: .82 });
    // sapuan cahaya: kuat di foil, tipis di kain
    muka.onBeforeCompile = s => { s.uniforms.uKilau = kilau; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uKilau;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nfloat pita = vMapUv.x * .8 + (1. - vMapUv.y) * .45 - uKilau; float sinar = smoothstep(.13, 0., abs(pita)) + .5 * smoothstep(.035, 0., abs(pita - .2)); totalEmissiveRadiance += diffuseColor.rgb * (.3 - .2 * step(.3, texture2D(metalnessMap, vMapUv).b)) + vec3(.86, 1., .94) * sinar * (.16 + .95 * texture2D(metalnessMap, vMapUv).b);'); };
    const tepi = new THREE.MeshStandardMaterial({ color: t.gelap, roughness: .5 }), polos = new THREE.MeshStandardMaterial({ color: t.terang, roughness: .55 }), dalam = new THREE.MeshStandardMaterial({ color: '#e9f3ee', roughness: .9 });
    const depan = new THREE.Group(), mp = papan(muka, tepi); mp.position.z = -PAPAN; depan.position.z = T / 2; depan.add(mp); const lapis = new THREE.Mesh(new THREE.PlaneGeometry(L - .05, H - .06), dalam); lapis.rotation.y = Math.PI; lapis.position.set(L / 2, 0, -PAPAN - .006); depan.add(lapis); badan.add(depan);
    const bel = papan(polos, tepi); bel.position.z = -T / 2; badan.add(bel);
    const pg = new THREE.CylinderGeometry(T / 2 + .004, T / 2 + .004, H, 20, 1, true, Math.PI, Math.PI), pu = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ map: t.punggung, roughness: .42, metalness: .12, side: THREE.DoubleSide })); pu.scale.x = .42; badan.add(pu);
    const kr = new THREE.MeshStandardMaterial({ map: serat(), roughness: .95 }), blok = new THREE.Mesh(new THREE.BoxGeometry(L - .045, H - .055, T - PAPAN * 2 - .006), [kr, kr, kr, kr, new THREE.MeshStandardMaterial({ color: '#fbf8ee', roughness: .95 }), dalam]); blok.position.x = (L - .045) / 2; badan.add(blok);
    const pita = new THREE.Mesh(new THREE.PlaneGeometry(.045, .13), new THREE.MeshStandardMaterial({ color: '#b9ea55', roughness: .5, side: THREE.DoubleSide })); pita.position.set(L * .72, -H / 2 - .02, .01); badan.add(pita);
    if (b.hero) { const i = await gambar(b.hero); if (i) { const c = pangkas(i), tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; const atas = H / 2 - t.bawah - .035, dasar = -H / 2 + .055, h = Math.min(.88, atas - dasar, .8 * c.height / c.width), hw = h * c.width / c.height, m = new THREE.Mesh(new THREE.PlaneGeometry(hw, h), new THREE.MeshBasicMaterial({ map: tx, color: new THREE.Color(1.120, 1.120, 1.120), transparent: true, toneMapped: false, depthWrite: false })); m.position.set(L * .5, (atas + dasar) / 2, .045); m.renderOrder = 2; depan.add(m); G.userData.hero = m; G.userData.jurus = jurus(depan, m.position); } }
    const cat = [muka, tepi, polos, kr, pu.material].map(m => [m, m.color.clone(), m.envMapIntensity]); G.userData.redup = v => cat.forEach(([m, c, e]) => { m.color.copy(c).multiplyScalar(v); m.envMapIntensity = e * v; });
    Object.assign(G.userData, { b, depan, badan, kilau, blok }); return G;
  }

  // Cahaya di belakang hero: satu lingkar terang yang bernapas pelan dan butir cahaya halus yang naik. Tidak ada bayangan atau siluet, supaya hero tetap bersih.
  let bulat = null; function titik() { if (bulat) return bulat; const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128); [[0, 1], [.25, .62], [.5, .26], [.75, .07], [1, 0]].forEach(([p, a]) => g.addColorStop(p, `rgba(255,255,255,${a})`)); x.fillStyle = g; x.fillRect(0, 0, 256, 256); return bulat = new THREE.CanvasTexture(c); }
  function jurus(induk, p) {
    const bahan = { map: titik(), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, toneMapped: false, depthWrite: false };
    const au = new THREE.Mesh(new THREE.PlaneGeometry(.84, .98), new THREE.MeshBasicMaterial({ ...bahan, color: '#a9f5d8' })); au.position.set(p.x, p.y + .03, .03); au.renderOrder = 1; induk.add(au);
    const n = 18, r = acak(23), B = Array.from({ length: n }, () => [(r() - .5) * .74, r(), .05 + r() * .05, r() * 6]), g = new THREE.BufferGeometry(), a = new Float32Array(n * 3), w = new Float32Array(n * 3); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('color', new THREE.BufferAttribute(w, 3));
    const bt = new THREE.Points(g, new THREE.PointsMaterial({ ...bahan, size: .03, vertexColors: true })); bt.frustumCulled = false; bt.renderOrder = 1; induk.add(bt);
    // k: kekuatan (0 saat buku tidak di depan)
    return (t, k) => { au.visible = bt.visible = k > .02; if (!au.visible) return; au.material.opacity = k * (.3 + .05 * Math.sin(t * .9)); bt.material.opacity = k; B.forEach(([x, y, v, f], i) => { const u = (y + t * v) % 1, c = Math.sin(u * Math.PI) * .85; a[i * 3] = p.x + x + Math.sin(t * .5 + f) * .018; a[i * 3 + 1] = p.y - .42 + u * .84; a[i * 3 + 2] = .036; w[i * 3] = c * .85; w[i * 3 + 1] = c; w[i * 3 + 2] = c * .72; }); g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true; };
  }

  // Halaman tercetak: pita warna laut, garis teks, dan kristal, supaya tidak putih polos saat kamera mendekat.
  let cetak = null;
  function halaman() {
    if (cetak) return cetak; const c = document.createElement('canvas'); c.width = 512; c.height = 720; const x = c.getContext('2d'); let g = x.createLinearGradient(0, 0, 512, 0); g.addColorStop(0, '#cfc8b4'); g.addColorStop(.12, '#ece6d6'); g.addColorStop(1, '#e4ddca'); x.fillStyle = g; x.fillRect(0, 0, 512, 720);
    g = x.createLinearGradient(56, 60, 456, 300); g.addColorStop(0, '#04252e'); g.addColorStop(.6, '#0f6f7c'); g.addColorStop(1, '#8fd14f'); x.fillStyle = g; x.beginPath(); x.roundRect(56, 60, 400, 240, 22); x.fill(); x.save(); x.clip();
    x.strokeStyle = '#ffffff4d'; x.lineWidth = 2; for (let k = 0; k < 9; k++) { x.beginPath(); for (let i = 50; i < 470; i += 6) x.lineTo(i, 190 + k * 13 + Math.sin(i / 46 + k * .5) * (16 - k)); x.stroke(); }
    [[250, 170, 46, 118], [204, 190, 30, 80], [300, 186, 32, 90]].forEach(([a, b, w, h]) => { x.beginPath(); x.moveTo(a, b - h); x.lineTo(a + w / 2, b - h * .72); x.lineTo(a + w / 2, b + 70); x.lineTo(a - w / 2, b + 70); x.lineTo(a - w / 2, b - h * .72); x.closePath(); x.fillStyle = '#c8f56a66'; x.fill(); x.strokeStyle = '#e8ffc0'; x.stroke(); }); x.restore();
    x.fillStyle = '#0d5563'; x.fillRect(56, 338, 250, 20); x.fillStyle = '#6d7f7e'; for (let i = 0; i < 12; i++) x.fillRect(56, 384 + i * 23, i % 6 === 5 ? 230 : 400 - (i * 37) % 22, 6);
    cetak = new THREE.CanvasTexture(c); cetak.colorSpace = THREE.SRGBColorSpace; cetak.anisotropy = 4; return cetak;
  }
  // Lembar kertas yang melengkung saat dibalik.
  function lembar(i) { const g = new THREE.PlaneGeometry(L - .06, H - .07, 14, 1), m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: halaman(), color: '#cfd6d2', roughness: .95, side: THREE.DoubleSide })); m.userData.x = Float32Array.from({ length: g.attributes.position.count }, (_, k) => g.attributes.position.getX(k) + (L - .06) / 2); lipat(m, 0, i); return m; }
  function lipat(m, t, i) { const a = m.geometry.attributes.position, s = m.userData.x, sudut = t * 2.900, lengkung = Math.sin(t * Math.PI) * 1.100; for (let k = 0; k < s.length; k++) { const r = s[k], q = sudut - lengkung * r; a.setX(k, Math.cos(q) * r); a.setZ(k, Math.sin(q) * r + T / 2 - PAPAN - .002 - i * .0015 * (1 - 2 * t)); } a.needsUpdate = true; m.geometry.computeVertexNormals(); }

  // Berkas cahaya yang memancar dari halaman.
  function pancar() { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.translate(256, 256); for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2 + Math.sin(i * 7) * .12, l = .035 + .05 * Math.abs(Math.sin(i * 3.7)), g = x.createRadialGradient(0, 0, 10, 0, 0, 250); g.addColorStop(0, 'rgba(235,255,205,.5)'); g.addColorStop(1, 'rgba(150,240,220,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 252, a - l, a + l); x.fill(); } return new THREE.CanvasTexture(c); }
  function cahaya() { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(240,255,220,1)'); g.addColorStop(.25, 'rgba(190,250,190,.55)'); g.addColorStop(1, 'rgba(90,220,210,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); }

  /* panggung */
  async function pasang(kanvas, buku, { ganti, buka }) {
    if (!siapkan(kanvas)) return null; const N = buku.length, G = new Array(N).fill(null), induk = kanvas.parentNode, tampak = () => innerWidth < 821 ? 1.500 : 2.500;
    let kini = 0, pos = 0, jalan = false, l = 0, w = 0, h = 0, tahan = false, henti = diam, sisa = 9, px = 0, py = 0, ax = 0, ay = 0, dekat = 0, dk = 0, seret = null, mbuka = null, sorot = 0;
    const jarak = i => { let d = (i - pos) % N; if (d > N / 2) d -= N; if (d < -N / 2) d += N; return d; };
    const muat = i => { i = (i + N) % N; if (G[i]) return; G[i] = 'x'; buat(buku[i]).then(g => { G[i] = g; g.visible = false; S.add(g); if (!jalan) gambarkan(0); }); };
    const ukur = () => { if (mbuka) return; const r = kanvas.getBoundingClientRect(); if (!r.width) return; w = r.width; h = r.height; R.setPixelRatio(Math.min(2, devicePixelRatio || 1)); R.setSize(w, h, false); K.aspect = w / h; K.fov = 26; K.clearViewOffset(); const z = innerWidth < 821 ? 4.250 : 4.600; K.position.set(0, .12, z); K.lookAt(0, -.02, 0); K.updateProjectionMatrix(); };
    const pilih = (i, tangan) => { i = (i % N + N) % N; const d = jarak(i) + pos; kini = i; P.tuju = Math.abs(d - pos) < .001 ? pos : d; sisa = i === 0 ? 9 : 5; [0, 1, 2, -1, -2, 3].forEach(k => muat(i + k)); sorot = 0; ganti(i, tangan); if (!jalan) { pos = P.tuju; gambarkan(0); } };
    function gambarkan(dt) {
      const t = performance.now() / 1000; ax = campur(ax, px, Math.min(1, dt * 5)); ay = campur(ay, py, Math.min(1, dt * 5)); dk = campur(dk, dekat, Math.min(1, dt * 6)); if (!seret && P.tuju != null) { if (P.tuju !== P.akhir) { P.akhir = P.tuju; P.awal = pos; P.lama = 0; } P.lama = Math.min(1, P.lama + dt / 1.100); const e = P.lama; pos = campur(P.awal, P.tuju, e < .5 ? 8 * e ** 4 : 1 - (-2 * e + 2) ** 4 / 2); } else P.akhir = null; sorot += dt;
      G.forEach((g, i) => { if (!g || g === 'x') return; const d = jarak(i), a = Math.abs(d); g.visible = a < tampak() && (!mbuka || i === mbuka.i || mbuka.t < .7); if (!g.visible) return; const s = Math.sign(d), pinggir = Math.min(1, a), fokus = 1 - pinggir, sempit = innerWidth < 821;
        const geser = Math.sin(Math.min(1, a) * Math.PI) * .1; g.position.set(d * (sempit ? 1.080 : 1.200), Math.sin(t * 1.100) * .016 * fokus * (diam ? 0 : 1) + dk * fokus * .04, -pinggir * .9 - Math.max(0, a - 1) * .7 - geser + dk * fokus * .16);
        g.rotation.set(fokus * (.035 - ay * .24), .4 - d * .13 + fokus * (ax * .5 + (diam ? 0 : Math.sin(t * .55) * .07) - dk * .14), 0); g.userData.redup?.(1 - pinggir * .58);
        const u = g.userData; u.kilau.value = i === kini ? -.4 + ((sorot % 4.200) / 1.500) * 2 : -1; if (dk > .02 && i === kini && !u.dulu) { sorot = 0; } u.dulu = dk > .02;
        u.depan.rotation.y = i === kini && !mbuka ? -dk * .13 : u.depan.rotation.y * (mbuka && i === mbuka.i ? 1 : Math.max(0, 1 - dt * 8)); if (u.hero) { u.hero.position.z = .045 + dk * .07 + (diam ? 0 : Math.sin(t * 1.600) * .008); u.hero.position.x = L * .5 - ax * .03; u.jurus?.(t, diam ? 0 : Math.max(0, fokus * 1.4 - .4) * (mbuka ? 1 - halus(.1, .5, mbuka.t) : 1)); } });
      if (mbuka) membuka(dt); R.render(S, K);
    }
    function putar(t) { if (!jalan) return; const n = t / 1000, dt = l ? Math.min(mbuka ? .3 : .05, n - l) : .016; l = n; if (!henti && !tahan && !seret && !mbuka) { sisa -= dt; if (sisa <= 0) pilih(kini + 1); } P.maju?.(henti ? 0 : 1 - Math.max(0, sisa) / (kini === 0 ? 9 : 5)); gambarkan(dt); requestAnimationFrame(putar); }
    // buku terbuka: kanvas melebar ke seluruh layar (tanpa tepi terpotong), sampul membuka, kertas berbalik, lalu cahaya keluar dari halaman
    function mulaiBuka(cahayaPenuh) { const g = G[kini]; if (!g || g === 'x' || mbuka) return Promise.resolve(cahayaPenuh?.()); return new Promise(r => {
      const q = kanvas.getBoundingClientRect(), W = innerWidth, Y = innerHeight, layar = document.createElement('div'), tempat = document.createComment(''), badan = g.userData.badan; layar.className = 'bukaan'; layar.setAttribute('aria-hidden', 'true'); kanvas.before(tempat); document.body.append(layar); layar.append(kanvas);
      const lb = Array.from({ length: 8 }, (_, i) => { const m = lembar(i); m.position.x = .01; badan.add(m); return m; }), nyala = (map, z) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, opacity: 0, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending })); s.position.set(0, 0, z); s.renderOrder = 6; badan.add(s); return s; }, sp = nyala(cahaya(), .2), sr = nyala(pancar(), .22);
      const px = q.height / (2 * Math.tan(13 * Math.PI / 180)), zb = Math.max(K.position.z, px * 2.160 / W); w = W; h = Y; R.setPixelRatio(Math.min(W < 821 ? 2 : 1.500, devicePixelRatio || 1)); R.setSize(W, Y, false); K.aspect = W / Y; K.fov = 2 * Math.atan(Y / 2 / px) * 180 / Math.PI;
      mbuka = { i: kini, t: 0, g, lb, sp, sr, tempat, layar, W, Y, ox: W / 2 - q.left - q.width / 2, oy: Y / 2 - q.top - q.height / 2, zb, rx: g.rotation.x, ry: g.rotation.y, z: K.position.z, y: K.position.y, nyala: () => Promise.resolve(cahayaPenuh?.()).then(r) }; setTimeout(() => { if (mbuka && !mbuka.usai) { mbuka.usai = 1; mbuka.nyala(); } }, 4500);
      gambarkan(0); if (!jalan) { jalan = true; l = 0; requestAnimationFrame(putar); } }); }
    function membuka(dt) { const m = mbuka, g = m.g, u = g.userData; m.t += Math.min(dt, .1); const t = m.t, q = halus(0, .9, t), o = halus(.45, 1.800, t), p = halus(1.200, 2.900, t); K.setViewOffset(m.W, m.Y, m.ox * (1 - q), m.oy * (1 - q), m.W, m.Y); K.position.z = campur(campur(m.z, m.zb, o), m.zb * .72, halus(1.900, 3.400, t));
      g.position.set(o * .5, 0, 0); g.rotation.set(campur(m.rx, -.1, q), campur(m.ry, 0, q), 0); u.depan.rotation.y = -o * 3.020; if (u.hero) u.hero.material.opacity = 1 - halus(.5, 1, t);
      m.lb.forEach((x, i) => lipat(x, halus(.9 + i * .1, 1.900 + i * .1, t), i)); m.sp.material.opacity = p * .85; m.sp.scale.setScalar(.3 + p * 3); m.sr.material.opacity = p * .8; m.sr.scale.setScalar(.6 + p * 4.200); m.sr.material.rotation = t * .12;
      if (t > 1.850 && !m.usai) { m.usai = 1; m.nyala(); } }
    function tutup() { const m = mbuka; if (!m) return; const u = m.g.userData; m.lb.forEach(x => { u.badan.remove(x); x.geometry.dispose(); }); [m.sp, m.sr].forEach(s => { u.badan.remove(s); s.material.map.dispose(); s.material.dispose(); }); u.depan.rotation.y = 0; if (u.hero) u.hero.material.opacity = 1; m.tempat.replaceWith(kanvas); m.layar.remove(); mbuka = null; ukur(); }
    P = { tuju: null, maju: null };
    // sentuhan: geser untuk berganti, dekati untuk memiringkan buku
    induk.addEventListener('pointermove', e => { const r = kanvas.getBoundingClientRect(); px = (e.clientX - r.left) / r.width - .5; py = (e.clientY - r.top) / r.height - .5; if (e.pointerType === 'mouse') dekat = Math.hypot(px * 1.300, py) < .46 ? 1 : 0; if (seret) { const d = (e.clientX - seret.x) / (r.width * .55); if (Math.abs(d) > .04) seret.gerak = 1; pos = seret.p - d; } }, { passive: true });
    induk.addEventListener('pointerleave', () => { px = py = dekat = 0; }); induk.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') tahan = true; }); induk.addEventListener('pointerleave', () => { tahan = false; });
    induk.addEventListener('pointerdown', e => { if (e.target.closest('[data-rk]')) return; seret = { x: e.clientX, p: pos }; dekat = 1; }); const lepas = () => { if (!seret) return; const g = seret.gerak; seret = null; if (g) { P.geser = performance.now(); pilih(Math.round(pos), 1); } setTimeout(() => { if (!matchMedia('(hover:hover)').matches) dekat = 0; }, 500); }; addEventListener('pointerup', lepas); addEventListener('pointercancel', lepas);
    new ResizeObserver(() => { ukur(); gambarkan(0); }).observe(kanvas); new IntersectionObserver(E => { const ada = E[0].isIntersecting; if (ada && !jalan) { ukur(); if (diam) gambarkan(0); else { jalan = true; l = 0; requestAnimationFrame(putar); } } if (!ada && !mbuka) jalan = false; }).observe(kanvas);
    kanvas.addEventListener('webglcontextlost', e => { e.preventDefault(); jalan = false; });
    ukur(); await buat(buku[0]).then(g => { G[0] = g; S.add(g); }); pilih(0);
    return Object.assign(P, { pilih, geserKe: d => pilih(kini + d, 1), get kini() { return kini; }, get henti() { return henti; }, set henti(v) { henti = v; }, terbuka: mulaiBuka, tutup, barusGeser: () => performance.now() - (P.geser || 0) < 350, foto });
  }
  // Potret satu buku untuk rak di bawah, supaya modelnya sama. Dikerjakan satu per satu saat luang.
  async function foto(b, w = 300) {
    const g = await buat(b), s = new THREE.Scene(), k = new THREE.PerspectiveCamera(24, .78, .1, 20), t = Math.round(w / .78), lm = new THREE.DirectionalLight('#fff', 1.500); lm.position.set(-2.500, 3, 5); s.add(g, lm, new THREE.HemisphereLight('#dffcff', '#06333c', .8)); g.rotation.set(.05, .4, 0); g.userData.kilau.value = -1; k.position.set(.02, .03, 3.950); k.lookAt(.0, -.02, 0);
    const c = document.createElement('canvas'); c.width = w; c.height = t; const R2 = foto.r ||= (() => { const r = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1; return r; })();
    const Gp = foto.g ||= new THREE.PMREMGenerator(R2); s.environment = foto.e ||= (() => { const E = new THREE.Scene(); E.background = new THREE.Color('#2b6a74'); [[-5, 2, 4, '#ffffff', 5, 3, 6], [4, 1, 5, '#d8ffe9', 2.200, 1, 7], [0, 6, 1, '#bff3ff', 4, 7, 2]].forEach(([x, y, z, c, q, a, b]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(a, b), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(q), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); E.add(m); }); return Gp.fromScene(E, .03).texture; })();
    R2.setSize(w, t, false); R2.render(s, k); c.getContext('2d').drawImage(R2.domElement, 0, 0); g.traverse(o => o.geometry?.dispose()); return c.toDataURL('image/webp', .9);
  }
  const usaiFoto = () => { foto.r?.dispose(); foto.r?.forceContextLoss(); foto.r = foto.g = foto.e = null; };
  return { pasang, foto, usaiFoto };
})();
