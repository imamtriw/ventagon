// Pembaca suara: sapaan pembuka dan pembacaan teks materi. Rekaman suara ada di folder suara/, waktunya di vo.js.
const Baca = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], A = new Audio(), ada = (k, d) => { try { return localStorage.getItem('pb-' + k) ?? d; } catch { return d; } }, simpan = (k, v) => { try { localStorage.setItem('pb-' + k, v); } catch {} };
  const PILIH = '.mkp h2,.mkp .lead,.tuj,.msk>h3,.msk>p,.msk>.mli>li,.msk>.mis,.mtp>section:first-child>h3,.mtp>section:first-child li';
  let jenis = { p: 'grace', l: 'varuna' }[ada('suara', 'varuna')] || ada('suara', 'varuna'), laju = +ada('laju', 1) || 1, bab = 0, blok = [], kini = -1, sapa = false, sintesis = false, B;
  const G = d => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${d}</svg>`, IK = { main: G('<path d="M8 5.500v13l11-6.500z"/>'), jeda: G('<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>'), mundur: G('<path d="M7 6v12H5V6zM19 6v12l-10-6z"/>'), maju: G('<path d="M17 6v12h2V6zM5 6v12l10-6z"/>') };
  const daftar = n => $$(PILIH, $('#isibab')), jam = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  function papan() {
    if (B) return; B = document.createElement('div'); B.id = 'baca'; B.hidden = true; B.setAttribute('role', 'region'); B.setAttribute('aria-label', 'Pembaca suara');
    B.innerHTML = `<button data-a="mundur" aria-label="Bagian sebelumnya">${IK.mundur}</button><button data-a="main" class="mn" aria-label="Putar">${IK.main}</button><button data-a="maju" aria-label="Bagian berikutnya">${IK.maju}</button><div class="bt"><b></b><input type="range" min="0" max="1000" value="0" aria-label="Posisi bacaan"><small></small></div><div class="bs" role="group" aria-label="Guru"><span class="bgr"></span></div><button data-a="laju" class="lj"></button><button data-a="tutup" aria-label="Tutup pembaca"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
    document.body.append(B); B.onclick = e => { const b = e.target.closest('button'); if (!b) return; ({ main: alih, mundur: () => lompat(kini - 1), maju: () => lompat(kini + 1), laju: () => { laju = { 1: 1.25, 1.25: 1.5, 1.5: .85, .85: 1 }[laju] || 1; A.playbackRate = laju; simpan('laju', laju); lukis(); }, tutup })[b.dataset.a](); };
    $('input', B).oninput = e => { if (A.duration) A.currentTime = e.target.value / 1000 * A.duration; };
  }
  function lukis() {
    if (!B) return; const jalan = sl ? !Ucap.audio.paused : sintesis ? speechSynthesis.speaking && !speechSynthesis.paused : !A.paused; $('.mn', B).innerHTML = jalan ? IK.jeda : IK.main; $('.mn', B).setAttribute('aria-label', jalan ? 'Jeda' : 'Putar'); { const u = sl && Ucap.kini, h = u ? u.p[u.i][0] : jenis, b = $('.bgr', B); b.classList.toggle('tamu', !!u); if (b.dataset.k !== h) { b.dataset.k = h; b.innerHTML = `<img src="${u ? Ucap.gambar(h) : Guru.wajah(jenis)}" alt="">${u ? Ucap.NAMA[h] : Guru.g(jenis).nama}`; } } $('.lj', B).textContent = laju.toLocaleString('id-ID') + '×'; $('.lj', B).setAttribute('aria-label', 'Kecepatan ' + laju);
    $('.bt b', B).textContent = `Bab ${bab}. ${MODUL[bab - 1]?.[2] || ''}`; $('.bt small', B).textContent = A.duration ? jam(A.currentTime) + ' / ' + jam(A.duration) : sintesis ? 'Suara perangkat' : 'Memuat suara'; const r = $('.bt input', B); if (A.duration) { r.value = A.currentTime / A.duration * 1000; r.style.setProperty('--i', A.currentTime / A.duration * 100 + '%'); }
    $$('.vdg').forEach(b => { b.classList.toggle('jalan', jalan && !sapa); $('path', b).setAttribute('d', jalan && !sapa ? 'M7 5.500h3.500v13H7zM13.500 5.500H17v13h-3.500z' : 'M8 5.500v13l11-6.500z'); $('span', b).textContent = jalan && !sapa ? 'Jeda' : 'Dengarkan bab ini'; });
  }
  function sorot(i, gulir = true) { if (i === kini) return; blok.forEach((e, j) => e.classList.toggle('dibaca', j === i)); kini = i; const e = blok[i]; if (e && gulir && Sisi.aktif === bab && document.body.contains(e)) { const r = e.getBoundingClientRect(); if (r.top < 90 || r.bottom > innerHeight - 130) e.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } }
  // Halaman uji (AKSES.url kosong): audio webm di sebelah halaman. Versi mahasiswa: mp3 dari repositori GitHub yang sama dengan halaman ini, hanya bab yang diputar yang diunduh.
  const ASET = /github\.io$/.test(location.hostname) ? `${location.origin}/${location.pathname.split('/')[1]}/` : 'https://imamtriw.github.io/ventagon/', berkas = (k, id = jenis) => AKSES.url ? `${ASET}suara/${id}/${k}.mp3` : Lab.berkas(`suara/${k}-${id}.webm`);
  function mulai(n, i = 0) {
    papan(); henti(); sudahSela.clear(); Hero.diam(); sapa = false; sintesis = false; bab = n; blok = daftar(); kini = -1; B.hidden = false; document.body.classList.add('membaca'); const w = VO[Guru.pita(jenis, n) + n]; A.src = berkas('bab' + n, Guru.pita(jenis, n)); A.playbackRate = laju; A.dataset.i = i; const ke = () => { if (i && w) A.currentTime = w[i]; }; if (i) A.addEventListener('loadedmetadata', ke, { once: true }); A.play().catch(gagal); lukis();
  }
  // Rekaman tidak ditemukan, misalnya bila hanya satu berkas HTML yang disalin: pakai suara dari perangkat.
  function gagal(e) { if (e?.name === 'AbortError' || e?.name === 'NotAllowedError') return lukis(); if (sapa || !('speechSynthesis' in window)) { if (B) $('.bt small', B).textContent = 'Rekaman suara tidak ditemukan.'; return; } if (sintesis) return; sintesis = true; ucap(Math.max(0, kini)); }
  function ucap(i) { speechSynthesis.cancel(); if (!blok[i]) return tutup(); sorot(i); const c = blok[i].cloneNode(true); $$('sup', c).forEach(x => x.remove()); const u = new SpeechSynthesisUtterance(c.textContent), v = speechSynthesis.getVoices().filter(v => /^id/i.test(v.lang)); if (v.length) u.voice = v[0]; u.lang = 'id-ID'; u.rate = laju; u.onend = () => { if (sintesis && kini === i) ucap(i + 1); }; speechSynthesis.speak(u); setTimeout(lukis, 120); }
  function alih() { if (sl) { const u = Ucap.audio; u.paused ? u.play().catch(() => Ucap.batal()) : u.pause(); setTimeout(lukis, 60); return; } if (sintesis) { speechSynthesis.paused ? speechSynthesis.resume() : speechSynthesis.pause(); setTimeout(lukis, 60); return; } if (A.paused) A.play().catch(gagal); else A.pause(); }
  function lompat(i) { sl = 0; Ucap.batal(); i = Math.max(0, Math.min(blok.length - 1, i)); if (sintesis) return ucap(i); const w = VO[Guru.pita(jenis, bab) + bab]; if (w) { A.currentTime = w[i] + .02; sorot(i); if (A.paused) A.play().catch(gagal); } }
  function ganti(s) { if (s === jenis) return; jenis = s; simpan('suara', s); if (bab && !B.hidden) { const i = Math.max(0, kini), j = A.paused && !sintesis; mulai(bab, i); if (j) setTimeout(() => A.pause(), 0); } lukis(); pilihan(); }
  // Pilihan guru di halaman depan.
  const pilihan = () => { const m = ada('sapa', '1') !== '0', a = Guru.g(jenis); $$('.pgr').forEach(b => { b.innerHTML = `<img src="${Guru.wajah(jenis)}" alt=""><span><small>${m ? 'Gurumu' : 'Tanpa suara'}</small><b>${a.nama}</b></span><u>Pilih guru</u>`; }); };
  // Dipanggil oleh menu Pilih Guru: id null berarti tanpa suara; sapa true berarti guru langsung menyapa.
  function guru(id, sapaKini) { simpan('sudah', '1'); simpan('sapa', id ? '1' : '0'); if (id) { const lagi = bab && B && !B.hidden; ganti(id); simpan('suara', id); if (sapaKini && !lagi) halo(); } else tutup(); pilihan(); }
  // Narator utama, suara yang sama dengan layar pembuka: pustaka, bab, lulus, ulang, sertifikat, hadiah, kopi.
  // Tiga popup memakai rekaman narator yang sudah digabung dengan musik pendek (vo/jingle.py).
  const N = new Audio(), POP = new Set(['hadiah', 'kopi', 'sertifikat']); let tunda = 0;
  function narator(k, nanti = 0) { clearTimeout(tunda); N.pause(); if (ada('sapa', '1') === '0') return Promise.resolve(); return new Promise(r => { tunda = setTimeout(() => { if (!A.paused) A.pause(); N.src = Lab.berkas(`suara/${POP.has(k) ? 'popup' : 'narator'}-${k}.mp3`); N.play().then(() => r(true), () => r(false)); }, nanti); }); }
  const hening = () => { clearTimeout(tunda); N.pause(); };
  function henti() { sl = 0; Ucap.batal(); hening(); A.pause(); if ('speechSynthesis' in window) speechSynthesis.cancel(); }
  function tutup() { henti(); if (B) B.hidden = true; document.body.classList.remove('membaca'); blok.forEach(e => e.classList.remove('dibaca')); kini = -1; bab = 0; lukis(); }
  // Saat buku dibuka, guru yang dipilih menyapa dan mengajak belajar.
  // Tiap guru menyapa sekali saja per kunjungan: saat fotonya ditekan, atau saat buku dibuka bila belum menyapa.
  let tersapa = null; const disapa = id => { tersapa = id; };
  function halo() { if (ada('sapa', '1') === '0') return; henti(); Hero.diam(); if (B) B.hidden = true; document.body.classList.remove('membaca'); sapa = true; bab = 0; if (tersapa === jenis) return; tersapa = jenis; Ucap.sapa(jenis); }
  // Selingan hero diputar di antara dua bagian: bacaan berhenti sebentar, hero berbicara, lalu bacaan berlanjut sendiri.
  let sl = 0; const sudahSela = new Set();
  const batas = (n, w, i, t, laju) => { if (!w || i < 0 || !(w[i + 1] - t < .3 * laju)) return 0; const a = Pod.awal(n), j = a.indexOf(i + 1), z = j > 0 ? j : i + 1 === w.length - MATERI[n].ringkas.length - 1 ? a.length : 0; return Ucap.SELING.some(s => s[0] === n && s[1] === z) ? z : 0; };
  async function sela(n, j, lanjut) {
    const main = lanjut || (!A.paused && bab === n && !sl), id = sl = ++nomor; hening(); if ('speechSynthesis' in window && sintesis) speechSynthesis.pause(); if (!A.paused) A.pause(); if (Pod.jalan) Pod.audio.pause();
    const janji = Ucap.sela(n, j); if (Ucap.kini) Ucap.kini.ubah = lukis; const e = Ucap.kini?.el; if (lanjut && e) e.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); lukis();
    await janji; if (sl !== id) return; sl = 0; lukis(); if (main && bab === n && B && !B.hidden) A.play().catch(gagal);
  }
  let nomor = 0;
  A.ontimeupdate = () => { if (sapa || !bab || sl) return; const w = VO[Guru.pita(jenis, bab) + bab]; if (!A.paused && !sintesis) { const j = batas(bab, w, kini, A.currentTime, laju); if (j && !sudahSela.has(j)) { sudahSela.add(j); A.currentTime = w[kini + 1]; sela(bab, j, true); return; } } if (w) { let i = 0; while (i < w.length - 1 && w[i + 1] <= A.currentTime + .05) i++; sorot(i); } lukis(); };
  A.onplay = A.onpause = A.onloadedmetadata = lukis; A.onerror = () => { if (A.getAttribute('src')) gagal(); }; A.onended = () => { if (!sapa) { const n = bab; tutup(); const b = $('#msl'); if (b && Sisi.aktif === n) b.scrollIntoView({ block: 'center', behavior: 'smooth' }); } };
  // Pindah bab atau halaman: bacaan berhenti bila babnya tidak lagi tampil.
  const pindah = (p, n) => { if (p === 'rak' || (bab && !(p === 'bab' && n === bab))) tutup(); };
  document.addEventListener('click', e => { const b = e.target.closest('.vdg'); if (b) { if (bab === Sisi.aktif && !B?.hidden) alih(); else mulai(Sisi.aktif); } });
  const jeda = () => { sl = 0; Ucap.batal(); hening(); if (!A.paused) A.pause(); };
  if (!Guru.g(jenis) || !Guru.siap(jenis)) jenis = Guru.SIAP[0];
  return { sela, batas, disapa, berkas, mulai, guru, ada, jeda, halo, pilihan, narator, hening, get suara() { return N; }, tutup, pindah, daftar, PILIH, get jenis() { return jenis; }, get audio() { return A; }, get kini() { return kini; }, get bab() { return bab; } };
})();
// Mode podcast: satu layar, seluruh bab diputar berurutan dengan subtitle yang mengikuti suara. Memakai elemen audio biasa, bukan Web Audio, supaya tetap berjalan ketika layar HP terkunci.
const Pod = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], A = new Audio(); A.preload = 'auto';
  const G = d => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${d}</svg>`, L = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IK = { main: G('<path d="M8 5v14l11.500-7z"/>'), jeda: G('<path d="M6.500 5h4v14h-4zM13.500 5h4v14h-4z"/>'), sblm: G('<path d="M7 6v12H5V6zM19 6v12l-10-6z"/>'), brkt: G('<path d="M17 6v12h2V6zM5 6v12l10-6z"/>'), kecil: L('<path d="M6 9.500l6 6 6-6"/>'), bab: L('<path d="M4 5.500C7 4.300 10 4.600 12 6.300c2-1.700 5-2 8-.8v13c-3-1.200-6-.9-8 .8-2-1.700-5-2-8-.8zM12 6.300v13"/>'), bagian: L('<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4.500 6h.01M4.500 12h.01M4.500 18h.01" stroke-width="3"/>'), teks: L('<rect x="3" y="5" width="18" height="14" rx="3.500"/><path d="M7 12h4M14 12h3M7 15.300h2M12 15.300h5"/>'), tutup: L('<path d="M6 6l12 12M18 6L6 18"/>') };
  const jam = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0'), ambil = (k, d) => { try { return JSON.parse(localStorage.getItem('pb-' + k)) ?? d; } catch { return d; } }, simpan = (k, v) => { try { localStorage.setItem('pb-' + k, JSON.stringify(v)); } catch {} };
  let n = 0, guru = '', laju = 1, D, salah = false, tulis = 0, C = [], kc = -1, subt = ambil('sub', true);
  const ada = b => !!(VO[Guru.pita(Baca.jenis, b) + b] || []).length, judul = b => `Bab ${b}. ${MODUL[b - 1][2]}`, W = () => VO[Guru.pita(guru, n) + n] || [];
  // Blok bacaan pertama tiap bagian; urutannya sama dengan daftar bacaan di pembaca suara.
  const awal = b => { let i = 3; return MATERI[b].s.map(s => { const a = i; i += 1 + s[1].reduce((t, x) => t + (typeof x === 'string' ? 1 : x.l ? x.l.length : x.u ? x.u.length : x.n ? 1 : 0), 0); return a; }); };
  const posisi = () => { const w = W(); let i = 0; while (i < w.length - 1 && w[i + 1] <= A.currentTime + .05) i++; return i; }, bagian = () => { const i = posisi(), a = awal(n), akhir = a.at(-1) + 1 + MATERI[n].s.at(-1)[1].reduce((t, x) => t + (typeof x === 'string' ? 1 : x.l ? x.l.length : x.u ? x.u.length : x.n ? 1 : 0), 0); return i >= akhir ? a.length : a.findLastIndex(x => x <= i); };
  const PIRING = '<div class="pir"><div class="pdk"><img alt=""></div><i class="kil"></i></div>';

  function rangka() {
    if (D) return; D = document.createElement('dialog'); D.id = 'pod'; D.tabIndex = -1; D.autofocus = true; D.setAttribute('aria-label', 'Mode podcast'); document.body.append(D);
    D.innerHTML = `<div class="pdh"><button data-p="kecil" aria-label="Kecilkan, audio tetap berjalan">${IK.kecil}</button><span>Podcast Pakan Buatan</span><button data-p="teks" aria-label="Subtitle">${IK.teks}</button></div>
    <div class="pdp"><div class="pdt">${PIRING}<svg class="lgn" viewBox="0 0 80 180" aria-hidden="true"><circle cx="58" cy="22" r="17" fill="#d6e4e7"/><circle cx="58" cy="22" r="8" fill="#0b2a32"/><path d="M58 22v92l-26 36" fill="none" stroke="#d6e4e7" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M39 138l-15 21 9 7 15-21z" fill="var(--klo)"/></svg></div>
    <div class="eq" aria-hidden="true">${Array.from({ length: 28 }, (_, i) => `<i style="--d:${(.55 + (i * 37 % 23) / 26).toFixed(2)}s;--t:${(-(i * 53 % 29) / 11).toFixed(2)}s;--p:${(.35 + .65 * Math.sin((i + .5) / 28 * Math.PI)).toFixed(2)}"></i>`).join('')}</div></div>
    <div class="pdj"><h2></h2><p class="psb"></p></div><div class="pst"><p class="ps0"></p><p class="ps1"></p><p class="ps2"></p></div>
    <div class="pdi"><input type="range" min="0" max="1000" value="0" aria-label="Posisi podcast"><div class="pjm"><span></span><span></span></div>
    <div class="pkn"><button data-p="sblm" aria-label="Bab sebelumnya">${IK.sblm}</button><button data-p="m15" aria-label="Mundur 15 detik">−15</button><button data-p="alih" class="pmn"></button><button data-p="p15" aria-label="Maju 15 detik">+15</button><button data-p="brkt" aria-label="Bab berikutnya">${IK.brkt}</button></div>
    <div class="pik"><button data-l="bab" aria-label="Pilih bab">${IK.bab}</button><button data-l="bagian" aria-label="Pilih bagian">${IK.bagian}</button><button data-p="laju" class="plj"></button></div></div>
    <button class="ptb0" data-p="tutup" aria-label="Tutup pilihan" tabindex="-1"></button><section class="pls" inert><header><h3></h3><button data-p="tutup" aria-label="Tutup">${IK.tutup}</button></header><div class="pli"><ol class="pdf" data-i="bab"></ol><ol class="pbg" data-i="bagian"></ol></div></section>`;
    const P = { kecil: () => D.close(), teks: () => { subt = !subt; simpan('sub', subt); kc = -1; lukis(); }, tutup: () => lembar(), laju: () => { laju = { 1: 1.25, 1.25: 1.5, 1.5: .85, .85: 1 }[laju]; A.playbackRate = laju; lukis(); }, sblm: () => geser(-1), brkt: () => geser(1), m15: () => { stop(); A.currentTime = Math.max(0, A.currentTime - 15); }, p15: () => { stop(); A.currentTime = Math.min(A.duration || 0, A.currentTime + 15); }, alih: () => sl && !Ucap.audio.paused ? (Ucap.audio.pause(), setTimeout(lukis, 60)) : A.paused ? main() : A.pause() };
    D.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const { p, pb, ps, l } = b.dataset; if (l) return lembar(l); if (p) return P[p](); if (pb) putar(+pb); else if (ps) { stop(); A.currentTime = W()[+ps] + .02; main(); } lembar(); });
    D.addEventListener('cancel', e => { if (D.classList.contains('buka')) { e.preventDefault(); lembar(); } });
    $('input', D).oninput = e => { stop(); if (A.duration) A.currentTime = e.target.value / 1000 * A.duration; }; D.addEventListener('close', apung);
    const f = document.createElement('button'); f.id = 'podk'; f.hidden = true; f.setAttribute('aria-label', 'Buka podcast yang sedang diputar'); f.innerHTML = PIRING; f.onclick = () => buka(); document.body.append(f);
  }
  // Pilihan bab, bagian, dan guru muncul sebagai lembar di atas layar yang sama.
  let asal = null;
  function lembar(l) {
    const s = $('.pls', D); D.classList.toggle('buka', !!l); s.inert = !l; if (!l) { asal?.focus({ preventScroll: true, focusVisible: false }); asal = null; return; }
    asal = $(`[data-l=${l}]`, D); $('h3', s).textContent = { bab: 'Pilih bab', bagian: `Bagian Bab ${n}` }[l]; $$('[data-i]', s).forEach(x => { x.hidden = x.dataset.i !== l; }); const k = $(`[data-i=${l}] :is([aria-current],[data-kini],[aria-pressed=true])`, s); $('.pli', s).scrollTop = 0; k?.scrollIntoView({ block: 'center' }); (k || $('header button', s)).focus({ preventScroll: true });
  }
  // Subtitle: naskah tiap blok dipecah per kalimat, lalu waktunya dibagi menurut panjang teksnya.
  function teks() {
    const g = Guru.pita(guru, n), dasar = LISAN.varuna[n], beda = LISAN[g]?.[n] || {}, w = W(), akhir = A.duration || w.at(-1) + 6; C = []; kc = -1;
    w.forEach((t, i) => { const k = (g === 'varuna' ? dasar : beda)[i] ?? dasar[i], P = []; for (const z of k.match(/[^.!?]+(?:[.!?]+(?!\s|$)[^.!?]*)*[.!?]*/g) || [k]) { let s = z.trim(); while (s.length > 96) { let c = s.lastIndexOf(', ', 92); if (c < 30) c = s.lastIndexOf(' ', 88); P.push(s.slice(0, c + 1).trim()); s = s.slice(c + 1).trim(); } if (s) P.push(s); }
      const jml = P.reduce((a, x) => a + x.length + 6, 0), lama = Math.max(.5, (w[i + 1] ?? akhir) - t - .25); let q = t; P.forEach(x => { C.push([q, x]); q += lama * (x.length + 6) / jml; }); });
  }
  function sub() {
    D.classList.toggle('tanpateks', !subt); $('[data-p=teks]', D).setAttribute('aria-pressed', subt); if (!subt || !C.length) return; let i = 0; while (i < C.length - 1 && C[i + 1][0] <= A.currentTime + .08) i++; if (i === kc) return; kc = i;
    ['.ps0', '.ps1', '.ps2'].forEach((s, j) => { $(s, D).textContent = C[i + j - 1]?.[1] || ''; }); const k = $('.pst', D); k.classList.remove('naik'); k.offsetWidth; k.classList.add('naik');
  }
  // Selingan hero di antara dua bagian: piringan, nama, dan subtitle berganti ke hero itu, lalu podcast berlanjut.
  let sl = 0, nomor = 0; const sudahSela = new Set(), stop = () => { if (!sl) return; sl = 0; Ucap.batal(); };
  async function sela(j) { const b = n, id = sl = ++nomor; A.pause(); const u = Ucap.sela(n, j); if (Ucap.kini) Ucap.kini.ubah = lukis; lukis(); await u; if (sl !== id) return; sl = 0; kc = -1; if (n === b) main(); lukis(); }
  const main = () => { if (sl) return Ucap.audio.play().then(lukis, () => Ucap.batal()); Baca.tutup(); return A.play().catch(e => { if (e.name !== 'AbortError' && e.name !== 'NotAllowedError') { salah = true; lukis(); } }); };
  function muat(b, i = 0, t = 0) {
    stop(); sudahSela.clear(); n = b; guru = Baca.jenis; salah = false; A.src = Baca.berkas('bab' + b, Guru.pita(guru, b)); A.defaultPlaybackRate = A.playbackRate = laju; if (i || t) A.addEventListener('loadedmetadata', () => { A.currentTime = i ? W()[i] || 0 : Math.min(t, A.duration - 5); }, { once: true }); info(); daftar(); teks();
  }
  function putar(b, i, t) { if (!ada(b)) return; muat(b, i, t); main(); }
  const geser = d => { let b = n + d; while (b > 0 && b < 15 && !ada(b)) b += d; if (b > 0 && b < 15) putar(b); };
  function daftar() {
    const s = awal(n), w = W(); $('.pbg', D).innerHTML = MATERI[n].s.map((x, j) => `<li><button data-ps="${s[j]}"><small>${jam(w[s[j]] || 0)}</small><span>${x[0]}</span></button></li>`).join('') + (w.length ? `<li><button data-ps="${w.length - MATERI[n].ringkas.length - 1}"><small>${jam(w[w.length - MATERI[n].ringkas.length - 1] || 0)}</small><span>Rangkuman</span></button></li>` : '');
    $('.pdf', D).innerHTML = MODUL.map(m => `<li><button data-pb="${m[0]}" ${ada(m[0]) ? '' : 'disabled'} ${m[0] === n ? 'aria-current="true"' : ''}><small>${m[0]}</small><span>${m[2]}${ada(m[0]) ? '' : '<em>Suara menyusul</em>'}</span></button></li>`).join('');
  }
  // Judul, gambar, dan tombol di layar kunci serta notifikasi HP.
  function info() {
    const M = navigator.mediaSession; if (!M || !window.MediaMetadata) return; try { M.metadata = new MediaMetadata({ title: judul(n), artist: Guru.g(guru).nama, album: 'Book Pakan Buatan', artwork: [{ src: Guru.wajah(guru), sizes: '256x256', type: 'image/webp' }] }); } catch {}
    for (const [k, f] of [['play', main], ['pause', () => { if (sl) Ucap.audio.pause(); A.pause(); lukis(); }], ['previoustrack', () => geser(-1)], ['nexttrack', () => geser(1)], ['seekbackward', () => { stop(); A.currentTime -= 15; }], ['seekforward', () => { stop(); A.currentTime += 15; }], ['seekto', e => { stop(); A.currentTime = e.seekTime; }]]) try { M.setActionHandler(k, f); } catch {}
  }
  function lukis() {
    if (!D || !n) return; const u = sl && Ucap.kini, j = u ? !Ucap.audio.paused : !A.paused, m = D.classList; m.toggle('jalan', j); $('#podk').classList.toggle('jalan', j); m.toggle('tamu', !!u); const hg = u ? u.p[u.i][0] : guru, w = u ? Ucap.gambar(hg) : Guru.wajah(guru); $$('.pdk img').forEach(i => { if (i.dataset.g !== hg) { i.dataset.g = hg; i.src = w; } });
    const t = (s, v) => { const e = $(s, D); if (e.textContent !== v) e.textContent = v; }, b = bagian(); t('h2', judul(n)); if (u) { D.classList.toggle('tanpateks', !subt); t('.ps0', ''); t('.ps1', u.en[u.i]); t('.ps2', u.p[u.i][1]); } else sub(); t('.psb', u ? `${Ucap.NAMA[hg]} menyela sebentar` : salah ? 'Rekaman tidak ditemukan. Folder suara harus ikut bersama Book.' : b < 0 ? 'Pembuka' : b >= MATERI[n].s.length ? 'Rangkuman' : `${n}.${b + 1} ${MATERI[n].s[b][0]}`); t('.plj', laju.toLocaleString('id-ID') + '×'); $('.plj', D).setAttribute('aria-label', 'Kecepatan ' + laju);
    const p = $('.pmn', D); if (p.dataset.j !== '' + j) { p.dataset.j = j; p.innerHTML = j ? IK.jeda : IK.main; p.setAttribute('aria-label', j ? 'Jeda' : 'Putar'); } $$('.pbg button', D).forEach((x, i) => x.toggleAttribute('data-kini', i === b));
    const r = $('.pdi input', D), d = A.duration || 0; r.value = d ? A.currentTime / d * 1000 : 0; r.style.setProperty('--i', r.value / 10 + '%'); D.style.setProperty('--maju', d ? A.currentTime / d : 0); t('.pjm span', jam(A.currentTime)); $('.pjm span:last-child', D).textContent = d ? jam(d) : '';
    try { if (d) navigator.mediaSession.setPositionState({ duration: d, position: Math.min(d, A.currentTime), playbackRate: A.playbackRate }); navigator.mediaSession.playbackState = j ? 'playing' : 'paused'; } catch {}
  }
  const apung = () => { $('#podk').hidden = A.paused || D.open; $('#hpod')?.classList.toggle('jalan', !A.paused); };
  function buka(b) {
    if (!Akses.sah()) return Akses.buka(() => buka(b)); rangka(); const P = ambil('pod', {}), baru = b && b !== n; if (!n || baru || guru !== Baca.jenis) { const c = [b, n, P.n, 1, ...MODUL.map(m => m[0])].find(x => x && ada(x)); if (!c) return; const lain = n === c && guru !== Baca.jenis, i = lain ? posisi() : P.n === c && P.g && P.g !== Baca.jenis ? P.i : 0, lanjut = P.n === c && !i ? P.t : 0; b ? putar(c, i, lanjut) : muat(c, i, lanjut); } if (!D.open) { D.showModal(); D.focus({ preventScroll: true }); } lembar(); $('#podk').hidden = true; lukis();
  }
  // Hanya waktu yang benar-benar diputar yang dihitung. Menggeser penanda waktu tidak menambah.
  let akhirT = 0, akhirW = 0; const sudah = ambil('pdt', {}); const hitung = () => { const t = A.currentTime, w = performance.now(), d = t - akhirT; if (d > 0 && d < (w - akhirW) / 1000 * A.playbackRate * 1.3 + 1) sudah[n] = (sudah[n] || 0) + d; akhirT = t; akhirW = w; };
  A.ontimeupdate = () => { if (sl) return; hitung(); if (!A.paused) { const w = W(), i = posisi(), j = Baca.batas(n, w, i, A.currentTime, A.playbackRate); if (j && !sudahSela.has(j)) { sudahSela.add(j); A.currentTime = w[i + 1]; sela(j); return; } } lukis(); if (Math.abs(A.currentTime - tulis) > 5) { tulis = A.currentTime; simpan('pod', { n, t: Math.floor(tulis), i: posisi(), g: guru }); simpan('pdt', sudah); } }; A.onplay = A.onpause = A.onloadedmetadata = e => { if (e.type === 'loadedmetadata' && D) teks(); lukis(); if (D && !D.open) apung(); }; A.onerror = () => { if (A.getAttribute('src')) { salah = true; lukis(); } };
  A.onended = () => { hitung(); if (sudah[n] >= A.duration * .9) { Akses.didengar(n); sudah[n] = 0; simpan('pdt', sudah); } simpan('pod', { n, t: 0 }); geser(1); };
  document.addEventListener('click', e => { const b = e.target.closest('[data-podcast]'); if (b) { e.preventDefault(); buka(+b.dataset.podcast || 0); } if (e.target.closest('.vdg,#rdg') && !A.paused) A.pause(); });
  return { buka, awal, get audio() { return A; }, get bab() { return n; }, get jalan() { return !A.paused || !!sl; } };
})();
