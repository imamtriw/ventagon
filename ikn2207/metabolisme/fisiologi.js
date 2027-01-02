/* Tahap nafsu makan, kekebalan, dan keseimbangan garam, serta pilihan kurang, cukup, dan berlebih.
   Dimuat sebelum metabolisme.js, yang menggabungkannya ke daftar langkah dan adegannya. */
window.FIS = (() => {
  const SUMBER = {
    FN: ['Hardy dan Kaushik (penyunting). 2022. Fish Nutrition, edisi 4. Academic Press. ISBN 978-0-12-819587-1.', ''],
    SOE: ['Soengas. 2021. Frontiers in Neuroscience 15: 653928. Otak ikan membaca nutrien, terutama dari trout.', '10.3389/fnins.2021.653928'],
  };

  const LANGKAH = {
    n1: { a: 'tubuh', g: 's1', k: 'poros', x: [1, 1], j: 'Otak menimbang rasa lapar', tk: 'Organ', m: ['pelet'],
      n: [['Sebelum ikan makan, otaknya lebih dulu menimbang perlu atau tidak.', 'otak'], ['Hormon ghrelin, terutama dari lambung, mendorong ikan untuk makan.', 'lambung'], ['Bau dan rasa asam amino dari pelet ikut menaikkan nafsu makan.', 'mulut'], ['Kalau oksigen rendah atau amonia tinggi, ikan makan lebih sedikit walaupun pakannya bagus.', 'insang']],
      d: [['Ghrelin', 'hormon perangsang makan, paling banyak dibuat di lambung', 'FN'], ['NPY dan AgRP', 'isyarat lapar utama di otak ikan', 'FN']], p: 'Ikan yang menolak pakan belum tentu tidak suka rasanya. Periksa oksigen dan amonia lebih dulu.' },
    n2: { a: 'tubuh', g: 's5a', k: 'perut', k2: 'poros', x: [1, 1], j: 'Usus dan darah memberi tanda kenyang', tk: 'Organ', m: ['aa', 'asamlemak', 'glukosa'],
      n: [['Makanan yang tiba di usus membuat dinding usus melepas hormon kolesistokinin.', 'usus'], ['Hormon ini memeras kantong empedu dan memperlambat pengosongan lambung.', 'empedu'], ['Glukosa, asam lemak, dan leusin di darah juga dibaca oleh otak.', 'hati'], ['Kalau semua tanda itu cukup, nafsu makan turun dan ikan berhenti makan.', 'otak']],
      d: [['CCK naik', 'lebih tinggi pada trout yang pakannya lebih berlemak', 'FN'], ['Leusin', 'asam amino yang dibaca otak trout sebagai tanda cukup', 'SOE']], p: 'Pakan yang terlalu padat energi membuat ikan kenyang sebelum kebutuhan proteinnya terpenuhi.' },
    im: { a: 'imun', k: 'utama', j: 'Sel imun menelan bakteri', tk: 'Sel', m: ['aa', 'vitair', 'vitlemak', 'o2'], nm: { aa: 'Arginin', vitair: 'Vitamin C', vitlemak: 'Vitamin E', o2: 'Oksida nitrat' },
      n: [['Ini fagosit, sel imun yang bertugas menelan kuman.', 'fagosit'], ['Bakteri dibungkus kantong kecil, lalu dicerna oleh enzim di dalamnya.', 'kantong', 'dekat'], ['Arginin dari pakan diubah menjadi oksida nitrat yang membunuh bakteri.', 'no', 'dekat'], ['Vitamin C menguatkan kerja sel ini pada beberapa jenis ikan.', 'vitc', 'utama'], ['Vitamin E menjaga membran sel supaya tidak ikut rusak saat bertempur.', 'membran']],
      d: [['Arginin', 'bahan baku oksida nitrat pada sel imun', 'FN'], ['Vitamin C', 'menaikkan kerja fagosit atau lisozim pada beberapa ikan', 'FN']], p: 'Kekurangan gizi sering terlihat pertama kali sebagai ikan yang mudah sakit. Dosis berlebih tidak menjamin ikan lebih kebal.' },
    gr: { a: 'insang', g: 'm3', k: 'ion', k2: 'utama', j: 'Insang menjaga garam tubuh', tk: 'Sel', m: ['na', 'ca', 'air'],
      n: [['Darah ikan air tawar lebih asin daripada air di sekitarnya.', 'lamela'], ['Garam terus bocor keluar, sedangkan air terus masuk ke tubuh.', 'air'], ['Ionosit di insang menangkap natrium dan kalsium untuk mengganti yang hilang.', 'ion', 'ion'], ['Pompa ini memakai ATP, sehingga ikan yang lama tidak makan lebih sulit menjaganya.', 'ion']],
      d: [['Pompa natrium turun', 'pada insang trout yang dipuasakan', 'FN']], p: 'Ikan yang cukup gizi lebih siap menghadapi pengangkutan dan perubahan salinitas.' },
  };
  // Langkah baru belum punya rekaman: waktunya dihitung dari panjang kalimat dan teksnya tampil sebagai subtitle.
  const WAKTU = {}; for (const k in LANGKAH) { let t = .15; const w = LANGKAH[k].n.map(x => { const a = t; t += Math.max(2.6, x[0].length / 15 + .6); return +a.toFixed(2); }); WAKTU[k] = { w, d: +t.toFixed(2), bisu: 1 }; }

  const sisip = (l, sesudah, k) => { const i = l.indexOf(sesudah); i < 0 ? l.unshift(k) : l.splice(i + 1, 0, k); };
  function gabung(To, ra, Co, Ao) {
    Object.assign(To, LANGKAH); Object.assign(Co, WAKTU); Object.assign(Ao, SUMBER);
    for (const g of ['besar', 'induk']) { sisip(ra.semua[g], '', 'n1'); sisip(ra.semua[g], 's4', 'n2'); }
    sisip(ra.semua.besar, 'sm', 'im'); sisip(ra.semua.besar, 'im', 'gr'); sisip(ra.vitamin.besar, 'v6', 'im'); sisip(ra.mineral.besar, 'm5', 'gr');
  }

  /* ---------- Adegan fagosit ---------- */
  const adegan = ({ pt, ti, sa, aa, tr, Ne, Ct, Ee, ot, He, Te, Oe, xe, Qe }) => ({ imun() {
    const s = ti({ debu: '#cfe6ff' }), { g, ar: e } = s, r = xe(77), BK = [], GR = [];
    const sel = sa(3.9, 3.1, 2.5, { n: 2.6, derau: .06, tebal: .15, c: '#7f9fe0', dalam: '#2b3a78', dalam2: '#1b2450', rim: '#dce8ff', sd: 21 }); sel.position.x = .9; g.add(sel);
    g.add(Ne(aa(1.05, { sd: 31 }), 2.25, .75, -.9)); g.add(Ne(aa(.78, { sd: 33 }), 3.15, -.25, -.9));
    [[.2, 1.9, .3], [1.1, -2, -.2], [3.3, -1.6, .8]].forEach(([x, y, z]) => g.add(Ne(tr(.5, .2), x, y, -.8, 0, 0, z)));
    for (let i = 0; i < Qe(26); i++) { const q = Ct(Ee(.1 + r() * .07, 2), ot('#c58bff', { r: .3, rim: '#f1dcff', rk: .5 }), [-.9 + r() * 3.8, -1.7 + r() * 3.4, -.5 + r() * .5]); GR.push([q, r() * 6]); g.add(q); }
    // Kantong penelan (fagosom) berisi satu bakteri
    const batang = (c, s1) => { const b = new pt.Group(), m = ot(c, { r: .35, rim: '#f4ffd0', rk: .55 }); b.add(Ct(new pt.CapsuleGeometry(.2, .62, 8, 18), m)); for (let k = 0; k < 9; k++) { const a = k * .7, y = -.38 + k * .095, h = Ct(new pt.CylinderGeometry(.012, .012, .3, 5), m, [.27 * Math.cos(a * 3), y, .27 * Math.sin(a * 3)]); h.rotation.set(Math.sin(a * 3) * 1.5, 0, -Math.cos(a * 3) * 1.5); b.add(h); } b.scale.setScalar(s1); return b; };
    const kt = new pt.Group(); kt.position.set(-.35, -.15, .35); kt.add(Ct(Ee(.95, 5), ot('#ffd9f2', { r: .15, a: .28, dw: false, rim: '#ffffff', rk: .9 }))); const tl = batang('#a9d94a', 1); kt.add(tl); g.add(kt);
    for (let i = 0; i < 7; i++) { const b = batang(i % 2 ? '#a9d94a' : '#d6c244', .85 + r() * .3); b.userData = { f: i / 7, y: (r() - .5) * 4.4, z: .3 + r() * 1.1, a: r() * 6 }; BK.push(b); g.add(b); }
    const ez = [He('enzim2', '#ff9ad8', .2, [0, 0, 0]), He('enzim', '#ff9ad8', .2, [0, 0, 0]), He('enzim2', '#ff9ad8', .18, [0, 0, 0])]; ez.forEach(x => kt.add(x));
    e('aa', [[6.8, 3.6, .8], [4.6, 2.6, .7], [2.6, 1.9, .5], [.9, .9, .4]], null, { n: 16, t: .25 });
    e('o2', [[.9, .9, .5], [.5, .5, .7], [.1, .1, .8], [-.35, -.15, .9]], null, { n: 16, t: .25, s: .1 });
    e('vitair', [[6.8, -3.4, .8], [4.4, -2.7, .7], [2.6, -1.9, .5], [1.5, -.9, .4]], null, { n: 18, t: .3 });
    s.fn('vitlemak', (d, i, v) => { const a = (v[1] + d * .05) * 6.283, k = 1.015; return [.9 + 3.9 * k * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** .77, 3.1 * k * Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** .77, .12]; }, null, { n: 34, s: .15, v: .25 });
    return { ...s, latar: ['#39528f', '#0c1230', '#22306a'], kabut: [12, 27],
      kam: { utama: [[-.2, .3, 13], [.3, 0, 0]], dekat: [[-1.3, .3, 7], [.1, 0, .1]] },
      label: { fagosit: [2.6, 1.5, -.1, 'Fagosit'], kantong: [-.35, .7, .7, 'Kantong berisi bakteri'], no: [.45, .5, .8, 'Oksida nitrat'], vitc: [2.9, -2.1, .5, 'Vitamin C'], membran: [-2.2, 2.1, .2, 'Membran dan vitamin E'] },
      tik(t) { s.debu.userData.tik(t);
        BK.forEach(b => { const u = b.userData, p = (t * .035 + u.f) % 1; b.position.set(-8.5 + p * 5.2, u.y * (1 - .55 * p) + Math.sin(t * .8 + u.a) * .25, u.z); b.rotation.set(t * .3 + u.a, t * .2, 1.3 + Math.sin(t * .5 + u.a) * .5); });
        const q = (t * .09) % 1; tl.scale.setScalar(1 - .75 * Math.min(1, Math.max(0, (q - .25) / .6))); tl.rotation.set(t * .25, t * .2, .8); kt.scale.setScalar(1 + .03 * Math.sin(t * 1.2));
        ez.forEach((x, i) => { const a = t * .7 + i * 2.09; x.position.set(.62 * Math.cos(a), .62 * Math.sin(a), .35 * Math.sin(a * 1.3)); x.rotation.set(a, a * .7, 0); });
        GR.forEach(([x, a]) => { x.position.y += Math.sin(t * .9 + a) * .0012; }); } };
  } });

  /* ---------- Kurang, cukup, berlebih ---------- */
  // z kelompok, j nama, t tugas, k dan l: [akibat, tanda atau catatan, organ], c: akibat bila cukup, p langkah terkait
  const DOSIS = {
    protein: { z: 'protein', j: 'Protein', t: 'Bahan otot, enzim, dan hormon.', k: ['Otot kekurangan bahan, sehingga pembentukan protein turun.', 'Ikan tumbuh lambat.', ['otot', 'hati']], c: 'Asam amino datang seimbang dan sebagian besar yang tersimpan menjadi otot.', l: ['Asam amino berlebih tidak dapat ditimbun, lalu dibakar.', 'Amonia di air naik dan biaya pakan terbuang.', ['hati', 'insang']], p: 'p6' },
    lisin: { z: 'protein', j: 'Lisin', t: 'Protein otot dan bahan karnitin.', k: ['Perakitan protein berhenti walaupun asam amino lain masih ada.', 'Tumbuh lambat. Sirip punggung terkikis pernah dilaporkan.', ['otot']], c: 'Ribosom bekerja lancar dan asam amino lain terpakai.', l: ['Kelebihan lisin dapat menaikkan kebutuhan arginin.', 'Besarnya berbeda antarjenis ikan.', ['usus', 'hati']], p: 'p6' },
    metionin: { z: 'protein', j: 'Metionin', t: 'Protein, taurin, dan pemberi gugus metil.', k: ['Protein dan taurin berkurang, lemak hati dapat bertambah.', 'Katarak pernah dilaporkan.', ['hati', 'otot']], c: 'Protein terbentuk dan asam empedu cukup untuk mencerna lemak.', l: ['Kelebihannya dibakar seperti asam amino lain.', 'Kolin berlebih bersama metionin berlebih menghambat pertumbuhan tilapia.', ['hati']], p: 'p4' },
    lemak: { z: 'lemak', j: 'Lemak total', t: 'Energi terpadat dan pembawa vitamin larut lemak.', k: ['Protein ikut dibakar untuk energi.', 'Pertumbuhan turun dan vitamin larut lemak sulit diserap.', ['otot', 'usus']], c: 'Energi datang dari lemak dan protein dihemat untuk tumbuh.', l: ['Lemak menumpuk di hati dan rongga perut.', 'Hati berlemak berat berkaitan dengan pertumbuhan buruk dan kekebalan turun.', ['hati', 'lemak']], p: 'l5' },
    dha: { z: 'lemak', j: 'EPA dan DHA', t: 'Membran sel, otak, retina, dan bahan pengatur radang.', k: ['Membran dan retina kekurangan bahan.', 'Paling berisiko pada larva dan banyak ikan laut.', ['otak', 'insang']], c: 'Membran lentur dan penglihatan larva berkembang.', l: ['Lemak ini mudah teroksidasi.', 'Kebutuhan vitamin E ikut naik.', ['hati', 'otot']], p: 'l4' },
    pati: { z: 'karbo', j: 'Pati matang', t: 'Energi murah yang menghemat protein.', k: ['Tubuh tetap dapat membuat glukosa dari asam amino.', 'Protein kurang dihemat, sehingga pakan lebih mahal.', ['hati']], c: 'Sebagian energi datang dari pati dan pelet lebih mudah dibentuk.', l: ['Gula darah bertahan tinggi dan glikogen menumpuk di hati.', 'Ikan karnivora paling tidak tahan.', ['hati', 'jantung']], p: 'k3' },
    vita: { z: 'vitamin', j: 'Vitamin A', t: 'Penglihatan, tulang, dan jaringan pelapis.', k: ['Jaringan pelapis dan tulang terganggu.', 'Perdarahan serta cacat tulang dan tutup insang pada nila.', ['otak', 'tulang', 'insang']], c: 'Retina bekerja dan tulang tumbuh normal.', l: ['Vitamin menumpuk di hati dan mengganggu tulang.', 'Tulang belakang bengkok dan tumbuh lambat pada trout.', ['hati', 'tulang']], p: 'v3' },
    vitd: { z: 'vitamin', j: 'Vitamin D', t: 'Mengatur kalsium dan fosfor.', k: ['Pengaturan mineral tulang terganggu.', 'Cacat tulang belakang dan sirip pada beberapa jenis ikan.', ['tulang', 'ginjal']], c: 'Kalsium dan fosfor terjaga untuk tulang dan otot.', l: ['Kalsium darah naik pada dosis yang sangat berlebihan.', 'Trout pernah tahan dosis sangat tinggi tanpa kelainan.', ['ginjal', 'tulang']], p: 'v5' },
    vite: { z: 'vitamin', j: 'Vitamin E', t: 'Melindungi lemak membran.', k: ['Membran rusak oleh oksidasi.', 'Otot menyusut dan sel hati rusak.', ['otot', 'hati']], c: 'Rantai kerusakan lemak dihentikan di dalam membran.', l: ['Kelebihannya juga merugikan.', 'Pertumbuhan buruk pada ikan koan dan gangguan hati pada ikan mas.', ['hati']], p: 'v6' },
    vitc: { z: 'vitamin', j: 'Vitamin C', t: 'Kolagen, antioksidan, dan kekebalan.', k: ['Rantai kolagen tidak terkunci.', 'Tulang belakang bengkok dan luka lambat sembuh.', ['tulang', 'insang']], c: 'Kolagen kuat dan sel imun bekerja baik.', l: ['Manfaatnya tidak bertambah terus bersama dosis.', 'Biaya naik. Pilih bentuk yang stabil, bukan dosis besar.', ['ginjal']], p: 'v5' },
    vitb1: { z: 'vitamin', j: 'Vitamin B1', t: 'Membantu membakar karbohidrat.', k: ['Piruvat sulit masuk ke siklus energi.', 'Ikan mudah terkejut dan kejang.', ['otak', 'otot']], c: 'Karbohidrat berubah menjadi energi dengan lancar.', l: ['Larut dalam air dan tidak banyak ditimbun.', 'Data kelebihan pada ikan terbatas.', ['ginjal']], p: 'v4' },
    fosfor: { z: 'mineral', j: 'Fosfor', t: 'Tulang, ATP, DNA, dan membran.', k: ['Tulang kekurangan bahan pengeras.', 'Tulang bengkok dan lemak tubuh bertambah.', ['tulang', 'lemak']], c: 'Tulang keras dan energi sel berjalan lancar.', l: ['Fosfor yang tidak dipakai terbuang ke air.', 'Air menjadi subur dan alga tumbuh berlebihan.', ['ginjal', 'usus']], p: 'm4' },
    besi: { z: 'mineral', j: 'Besi', t: 'Hemoglobin dan rantai pernapasan.', k: ['Sel darah merah mengecil dan oksigen sulit dibawa.', 'Anemia, insang dapat terlihat pucat.', ['insang', 'jantung']], c: 'Oksigen sampai ke jaringan.', l: ['Pakan ditolak, diare, dan pertumbuhan turun pada trout.', 'Dilaporkan di atas 1.380 mg besi per kg pakan.', ['usus', 'hati']], p: 'm5' },
    seng: { z: 'mineral', j: 'Seng', t: 'Enzim pembentuk DNA dan protein.', k: ['Pembentukan sel baru terhambat.', 'Katarak, sirip dan kulit terkikis, tubuh pendek.', ['otak', 'otot']], c: 'Sel membelah normal dan kulit pulih baik.', l: ['Seng yang tidak terpakai terbuang ke air.', 'Trout dan ikan mas tahan sampai 1.700 mg per kg pakan tanpa tanda keracunan.', ['usus', 'hati']], p: 'm5' },
    selenium: { z: 'mineral', j: 'Selenium', t: 'Enzim antioksidan dan pengaktif hormon tiroid.', k: ['Peroksida tidak dinetralkan.', 'Otot menyusut dan anemia.', ['otot', 'hati']], c: 'Membran terlindung bersama vitamin E.', l: ['Selenium berlebihan beracun dan memicu kerusakan oksidasi pada salmon.', 'Timbang dengan teliti, karena jumlah yang dibutuhkan sangat kecil.', ['hati', 'ginjal']], p: 'v6' },
  };
  const H = { k: ['Kurang', .14, .84], c: ['Cukup', .5, 1], l: ['Berlebih', .9, .93] }; let pilih = 'protein', taraf = 'c';
  const Y = x => x < .42 ? 104 - 84 * Math.sin(x / .42 * Math.PI / 2) ** .9 : x < .62 ? 20 : 20 + 62 * ((x - .62) / .38) ** 1.6;
  const grafik = () => { const X = x => 12 + 356 * x, p = [...Array(61)].map((_, i) => (i ? 'L' : 'M') + X(i / 60).toFixed(1) + ' ' + Y(i / 60).toFixed(1)).join(''), x = H[taraf][1]; return `<svg class="dkv" viewBox="0 0 380 132" role="img" aria-label="Kurva skematis: kurang menahan pertumbuhan, cukup memberi hasil terbaik, berlebih merugikan. Pilihan sekarang ${H[taraf][0].toLowerCase()}"><rect x="${X(.36)}" y="8" width="${356 * .3}" height="100" rx="6"/><path class="g" d="M12 108H368"/><path class="k" d="${p}"/><circle cx="${X(x)}" cy="${Y(x).toFixed(1)}" r="7"/><text x="12" y="126">Sedikit</text><text x="${X(.51)}" y="126" text-anchor="middle">Kadar di pakan</text><text x="368" y="126" text-anchor="end">Banyak</text></svg>`; };
  function panel(el, zat) {
    const D = Object.keys(DOSIS).filter(k => zat === 'semua' || DOSIS[k].z === zat); if (!D.includes(pilih)) pilih = D[0];
    const d = DOSIS[pilih], q = taraf === 'c' ? null : d[taraf];
    el.innerHTML = `<h2>Kurang, cukup, atau berlebih</h2><p class="kcl" style="margin-top:6px">Pilih satu nutrien, lalu ubah jumlahnya di pakan.</p><div class="dpl" role="group" aria-label="Pilih nutrien">${D.map(k => `<button type="button" data-dz="${k}" aria-pressed="${k === pilih}">${DOSIS[k].j}</button>`).join('')}</div><div class="dtr" role="group" aria-label="Jumlah ${d.j}">${Object.entries(H).map(([k, h]) => `<button type="button" data-dt="${k}" aria-pressed="${k === taraf}">${h[0]}</button>`).join('')}</div>${grafik()}<div aria-live="polite"><h3>${d.j} ${H[taraf][0].toLowerCase()}</h3>${q ? `<p>${q[0]}</p><p class="dtd"><b>${taraf === 'k' ? 'Tanda' : 'Catatan'}</b>${q[1]}</p>` : `<p>${d.c}</p>`}</div><h3>Tugasnya</h3><p>${d.t}</p><button type="button" class="bk" data-lk="${d.p}">Lihat prosesnya</button><p class="kcl" style="margin-top:12px">Kurva dan besar ikan di gambar hanya ilustrasi, bukan dosis. Tanda berasal dari percobaan pada berbagai jenis ikan dan belum tentu sama pada nila. Sumber: Fish Nutrition edisi 4.</p>`;
    return { organ: q ? q[2] : [], besar: H[taraf][2], taraf };
  }
  const tekan = b => { if (b.dataset.dz) { pilih = b.dataset.dz; return `[data-dz=${pilih}]`; } if (b.dataset.dt) { taraf = b.dataset.dt; return `[data-dt=${taraf}]`; } };
  return { gabung, adegan, panel, tekan, DOSIS, LANGKAH, WAKTU, cekPilih: k => { if (DOSIS[k]) pilih = k; } };
})();
