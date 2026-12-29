// Evaluasi tiap bab: 20 soal sesudah belajar, boleh diulang. Cara kerjanya sama dengan Evaluasi di Pakan Alami.
// Soal dan kuncinya tidak disimpan di situs ini. Keduanya ada di server dosen, dan server juga yang menilai.
// Selama `url` kosong, kartu evaluasi tidak ditampilkan.
const KUIS = { url: '', lulus: 85 };
const Kuis = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], C = window.CONTOH, ada = !!(KUIS.url || C), ambil = (k, d) => store.get(k, d), simpan = (k, v) => store.set(k, v);
  const G = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`, SILANG = G('<path d="M6 6l12 12M18 6L6 18"/>');
  const aman = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`), hariIni = () => new Date(Date.now() + 252e5).toISOString().slice(0, 10), HERO = C ? C.hero : 'varuna.webp';
  const daftar = (n, L) => L.map(x => `<a href="#bab-${n}-${x}">${n}.${x} ${MATERI[n].s[x - 1][0]}</a>`).join(', ');
  // Tiruan server, hanya untuk halaman pratinjau dosen.
  function tiruan(q) {
    const L = C.soal.filter(x => x[1] === q.bab); if (q.a === 'soal') return { ok: true, soal: L.map(x => ({ k: x[0], t: x[2], p: x[3], s: x[6] })) };
    const s = L.filter(x => q.jawab[x[0]] !== x[4]), benar = L.length - s.length, skor = Math.round(benar / L.length * 100); return { ok: true, skor, benar, dari: L.length, terbaik: Math.max(skor, ambil('best', {})[q.bab] || 0), coba: (ambil('coba', {})[q.bab] || 0) + 1, baca: [...new Set(s.map(x => x[5]))].sort((a, b) => a - b) };
  }
  async function minta(q) {
    if (C) return tiruan(q);
    try { const r = await fetch(KUIS.url, { method: 'POST', body: JSON.stringify(q), signal: AbortSignal.timeout?.(25000) }); return await r.json(); } catch { return { ok: false, pesan: 'Server belum terjangkau. Periksa internet, lalu coba lagi.' }; }
  }
  const sah = () => !!C || ambil('sesi', null)?.tgl === hariIni(), akun = q => { const s = ambil('sesi', {}) || {}; return { ...q, nim: s.nim, tiket: s.tiket }; };
  const kotak = isi => { let d = $('#ptes'); if (!d) { d = document.createElement('dialog'); d.id = 'ptes'; d.setAttribute('aria-label', 'Evaluasi'); document.body.append(d); d.addEventListener('click', e => { if (e.target.closest('[data-tutup]')) d.close(); }); } d.innerHTML = isi; if (!d.open) d.showModal(); d.scrollTop = 0; return d; };
  const atas = (j, k = '') => `<div class="ajt"><button class="gtu" data-tutup aria-label="Tutup">${SILANG}</button><b>${j}</b><span>${k}</span></div>`;
  const pesan = t => kotak(`<p class="akm">${aman(t)}</p><div class="aka"><button data-tutup>Tutup</button></div>`);
  function masuk(f, awal = '') {
    const d = kotak(`${atas('Masuk untuk evaluasi')}<form class="akf kmasuk" novalidate><label for="knim">NIM</label><input id="knim" value="${aman(ambil('nim', ''))}" autocomplete="username" autocapitalize="characters" spellcheck="false" maxlength="16"><label for="kkode">Kode hari ini</label><input id="kkode" class="kd" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="8"><p class="akb">Kode ada di halaman mata kuliah di IPB Class dan berganti setiap pukul 00.00 WIB. Skor dan jumlah percobaan Anda tersimpan di Google Drive dosen.</p><p class="aks" role="alert">${aman(awal)}</p><button class="neon">Mulai</button></form>`);
    $('form', d).onsubmit = async e => {
      e.preventDefault(); const rapi = s => s.toUpperCase().replace(/[^A-Z0-9]/g, ''), nim = rapi($('#knim').value), kode = rapi($('#kkode').value), p = $('.aks', d), b = $('.neon', d);
      if (!nim || !kode) { p.textContent = nim ? 'Isi kode hari ini dahulu.' : 'Isi NIM Anda dahulu.'; $(nim ? '#kkode' : '#knim').focus(); return; }
      p.textContent = ''; b.disabled = true; b.textContent = 'Memeriksa'; const r = await minta({ a: 'masuk', nim, kode }); b.disabled = false; b.textContent = 'Mulai';
      if (!r.ok) { p.textContent = r.pesan; $('#kkode').select(); return; }
      if (ambil('nim', '') !== nim) simpan('saran', {}); simpan('nim', nim); simpan('sesi', { nim, tiket: r.tiket, tgl: r.tgl }); simpan('best', r.best || {}); simpan('coba', r.coba || {}); f();
    };
    $(ambil('nim', '') ? '#kkode' : '#knim').focus();
  }
  // Kartu ajakan di akhir bab.
  function kartu(n) {
    if (!ada) return; const t = $('#isibab #msl'); if (!t) return; let k = $('#ptk'); if (!k) { k = document.createElement('section'); k.id = 'ptk'; } t.before(k); const z = ambil('best', {})[n], c = ambil('coba', {})[n] || 0, L = ambil('saran', {})[n] || [];
    k.innerHTML = `<img src="${HERO}" alt="" loading="lazy"><div><h3>Evaluasi Bab ${n}</h3><p>${z === undefined ? `Sudah selesai belajar? Kerjakan 20 soal. Standar lulus ${KUIS.lulus}, boleh diulang sampai tercapai.` : z === 100 ? `Sempurna dalam ${c} percobaan. Semua soal benar.` : `Skor terbaik ${z} dari ${c} percobaan.${z >= KUIS.lulus ? ` Standar ${KUIS.lulus} sudah tercapai.` : ` Standar lulus ${KUIS.lulus}, silakan ulangi.`}${L.length ? ` Baca lagi ${daftar(n, L)}, lalu coba lagi.` : ''}`}</p><div class="ptj"><button class="neon" data-kuis="${n}">${z === undefined ? 'Mulai evaluasi' : 'Coba lagi'}</button></div></div>${z === undefined ? '' : `<b class="ptn">${z}</b>`}`;
  }
  async function tes(n) {
    if (!sah()) return masuk(() => tes(n)); Baca.jeda(); const d = kotak('<p class="akm">Menyiapkan soal</p>'), r = await minta(akun({ a: 'soal', bab: n }));
    if (!r.ok || !r.soal?.length) { if (r.habis) { simpan('sesi', null); return masuk(() => tes(n), r.pesan); } return pesan(r.pesan || 'Soal bab ini belum tersedia.'); }
    // Urutan diacak tiap percobaan. Soal sulit ditaruh di belakang supaya mulainya ringan.
    const J = {}, Q = [...acak(r.soal.filter(x => !x.s)), ...acak(r.soal.filter(x => x.s))], O = Object.fromEntries(Q.map(q => [q.k, acak([0, 1, 2, 3])])); let i = 0, tunggu = 0;
    const penuh = () => Q.every(q => J[q.k]);
    const soal = (arah = 1) => {
      const q = Q[i], akhir = i === Q.length - 1; d.innerHTML = `${atas(`Bab ${n}`, `${i + 1} / ${Q.length}`)}<div class="ajb" aria-hidden="true">${Q.map((x, j) => `<i class="${J[x.k] ? 'on' : ''}${j === i ? ' kini' : ''}"></i>`).join('')}</div>
        <div class="ajs" style="--ar:${arah * 46}px"><p class="ajl">${q.s ? '<em>Sulit</em>' : ''}</p><h2 tabindex="-1">${aman(q.t)}</h2><div class="ajo">${O[q.k].map((a, j) => `<button data-j="${'ABCD'[a]}" aria-pressed="${J[q.k] === 'ABCD'[a]}"><i aria-hidden="true">${'ABCD'[j]}</i><span>${aman(q.p[a])}</span></button>`).join('')}</div></div>
        <p class="aks" role="alert"></p><div class="ajn"><button id="ptm" ${i ? '' : 'disabled'} aria-label="Soal sebelumnya">${G('<path d="M15 5l-7 7 7 7"/>')}</button>${akhir ? `<button class="neon" id="ptl" ${penuh() ? '' : 'disabled'}>Lihat hasil</button>` : `<button id="ptx" ${J[q.k] ? '' : 'disabled'} aria-label="Soal berikutnya">${G('<path d="M9 5l7 7-7 7"/>')}</button>`}</div>`;
      $$('[data-j]', d).forEach(x => x.onclick = () => { if (tunggu) return; J[q.k] = x.dataset.j; $$('[data-j]', d).forEach(y => y.setAttribute('aria-pressed', y === x)); if (akhir) $('#ptl').disabled = !penuh(); else tunggu = setTimeout(() => { tunggu = 0; if (d.open) { i++; soal(); } }, 280); });
      $('#ptm').onclick = () => { if (!tunggu) { i--; soal(-1); } }; if ($('#ptx')) $('#ptx').onclick = () => { if (!tunggu) { i++; soal(); } }; if ($('#ptl')) $('#ptl').onclick = kirim; $('h2', d).focus({ preventScroll: true });
    };
    const kirim = async () => {
      const b = $('#ptl'); b.disabled = true; b.textContent = 'Menghitung'; const h = await minta(akun({ a: 'nilai', bab: n, jawab: J }));
      if (!h.ok) { b.disabled = false; b.textContent = 'Lihat hasil'; $('.aks', d).textContent = h.pesan; return; }
      const taruh = (k, v) => simpan(k, { ...ambil(k, {}), [n]: v }); taruh('best', h.terbaik); taruh('coba', h.coba); taruh('saran', h.baca); if (Sisi.aktif === n) kartu(n);
      d.innerHTML = `${atas(`Hasil Bab ${n}`)}<div class="ajh"><div class="gft" style="--gw:#1f8fb0"><img src="${HERO}" alt=""></div><div class="ajr"><p class="ajk"><b>${h.skor}</b><span>${h.benar} dari ${h.dari} benar</span></p><h2>${h.skor === 100 ? 'Sempurna!' : h.skor >= KUIS.lulus ? 'Lulus, standar tercapai' : h.skor >= 60 ? 'Sedikit lagi' : 'Pelajari lagi, lalu kembali'}</h2><p>Percobaan ke-${h.coba}. Skor terbaik ${h.terbaik}.</p>${h.baca.length ? `<div class="ajd"><small>Baca lagi</small>${h.baca.map(x => daftar(n, [x])).join('')}</div>` : ''}<div class="ajq"><button class="neon" id="ptu">Coba lagi</button><button data-tutup>Kembali ke bab</button></div></div></div>`;
      $('#ptu').onclick = () => tes(n); $$('.ajd a', d).forEach(a => a.addEventListener('click', () => d.close()));
    };
    soal();
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-kuis]'); if (b) tes(+b.dataset.kuis); });
  return { kartu, tes, ada };
})();
