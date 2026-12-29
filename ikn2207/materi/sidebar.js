// Sidebar: rel ikon di kiri dan panel di sebelahnya. Panel Belajar memakai jalur bab yang mengikuti posisi baca.
const Rel = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], HURUF = 'ABCD';
  const lebar = matchMedia('(min-width:1100px)');
  const ada = (k, d) => { try { return JSON.parse(localStorage.getItem('pb-' + k)) ?? d; } catch { return d; } }, simpan = (k, v) => { try { localStorage.setItem('pb-' + k, JSON.stringify(v)); } catch {} };
  const G = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IK = {
    belajar: G('<path d="M12 6.500C10 4.800 7 4.300 3.500 4.800v13C7 17.300 10 17.800 12 19.500c2-1.700 5-2.200 8.500-1.700v-13C17 4.300 14 4.800 12 6.500zM12 6.500v13"/>'),
    lab: G('<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.500 15h9"/>'),
    rujuk: G('<path d="M4 20V5h4v15M8 20V8h4v12M13 8.500l3.500-1 3.500 12-3.500 1z"/>'),
    cari: G('<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L20.500 20.500"/>'),
    ciut: G('<rect x="3.500" y="4.500" width="17" height="15" rx="3"/><path d="M9 4.500v15M16 9.500L13.500 12l2.500 2.500"/>'),
    tutup: G('<path d="M6 6l12 12M18 6L6 18"/>'), panah: G('<path d="M5 12h14M13 6l6 6-6 6"/>'), main: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.500v13l11-6.500z"/></svg>'
  };
  const cincin = c => `<svg class="cc ${c}" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14"/><circle class="cv" cx="16" cy="16" r="14" pathLength="100"/></svg>`;
  const mod = n => SECT.findIndex(s => n >= s[2] && n <= s[3]), jud = n => MODUL[n - 1][2], nb = n => MATERI[n].s.length;
  let selesai = () => [], baca = ada('bagian', {}), kini = 0, bagian = 1, mode = 'belajar', modul = 0, tunda, LG = '', gmb = () => [];

  /* ---------- Kemajuan baca ---------- */
  // Satu bagian dihitung sudah dibaca setelah berada di layar 4 detik.
  const persen = n => selesai().includes(n) ? 100 : Math.round((baca[n] || []).length / nb(n) * 100);
  function dibaca(n, s) { const a = baca[n] ||= []; if (a.includes(s)) return; a.push(s); simpan('bagian', baca); kemajuan(); Akses.dibaca(n, s); }
  function pulih(b) { baca = b; simpan('bagian', baca); kemajuan(); }

  /* ---------- Isi panel ---------- */
  const baris = a => `<a class="rbr" href="#${a[0]}" data-k="${a[0]}">${Ikon.svg(a[0]) || `<img src="${Plus.ik(a[3])}" alt="">`}<span><b>${a[1]}</b><small>${a[2]}</small></span></a>`;
  const ubin = a => `<a class="ubn" href="#${a[0]}" data-k="${a[0]}">${Ikon.svg(a[0]) || `<img src="${Plus.ik(a[3])}" alt="">`}<span>${a[1]}</span></a>`;
  const jalur = ([n, , a, b], i) => `<section class="jlp" data-m="${i}" hidden><p class="jlh"><b>${n}</b><small>Bab ${a}–${b}</small></p><div class="jlr"><i class="jli" aria-hidden="true"></i><i class="jlt" aria-hidden="true"></i>${MODUL.filter(m => m[0] >= a && m[0] <= b).map(m => `<div class="sbab" data-b="${m[0]}"><a class="sb" href="#bab-${m[0]}" data-k="bab-${m[0]}"><i class="smp">${cincin('')}<em>${m[0]}</em></i><span>${m[2]}</span></a><div class="ssub"><div>${MATERI[m[0]].s.map((s, j) => `<a href="#bab-${m[0]}-${j + 1}" data-s="${j + 1}">${s[0]}</a>`).join('')}</div></div></div>${UJIAN.filter(u => u[0] === m[0]).map(u => `<a class="suj" href="#ujian-${u[2].toLowerCase()}" data-k="ujian-${u[2].toLowerCase()}"><i></i><span><b>${u[2]}</b><small>Minggu ${u[1]}, teori dan praktik</small></span></a>`).join('')}`).join('')}</div></section>`;
  const MODE = [['belajar', 'Belajar'], ['lab', 'Lab'], ['rujuk', 'Rujukan']];

  function nav(logo, sumber, gambar) {
    selesai = sumber; gmb = gambar; LG = logo; const N = Plus.NAV, alat = N.lab;
    $('#sisi').innerHTML = `<div class="rel"><a href="./" class="slg" aria-label="Sampul buku">${LG}</a><div class="rlm"><i class="rlg" aria-hidden="true"></i>${MODE.map(([k, n]) => `<button data-mode="${k}" aria-pressed="false" aria-controls="p-${k}">${IK[k]}<span>${n}</span></button>`).join('')}</div><button data-cr aria-label="Cari di Book ini">${IK.cari}<span>Cari</span></button><button id="rdg" aria-label="Dengarkan bab"><i class="ekl" aria-hidden="true"><u></u><u></u><u></u><u></u></i><span>Dengar</span></button><button id="stt" aria-label="Ciutkan sidebar"><i class="ic1">${IK.ciut}</i><i class="ic2">${IK.tutup}</i><span></span></button></div>
    <div class="pnl"><div class="png"><label class="cp">${IK.cari}<input type="search" id="cp" placeholder="Cari bab, istilah, alat" aria-label="Cari di Book ini" autocomplete="off"><kbd>/</kbd></label></div>
    <div class="sgl"><div class="hsl" hidden aria-live="polite"></div>
    <div class="pmd" id="p-belajar" hidden><a class="lnj" href="#bab-1"><span class="lng" aria-hidden="true"></span><span class="lnc">${cincin('b')}<b></b></span><span class="lnt"><small></small><b></b><em></em></span></a>
    <div class="awl"><a href="#peta" data-k="peta">Peta belajar</a><a href="#kartu" data-k="kartu">Kartu hafalan</a><a href="#peta" data-podcast="0">Podcast</a></div>
    <div class="seg smd" id="smd" role="group" aria-label="Pilih modul">${SECT.map(([n, , a, b], i) => `<button data-m="${i}" aria-pressed="false" aria-label="Modul ${HURUF[i]}. ${n}, Bab ${a} sampai ${b}">${HURUF[i]}<u><i></i></u></button>`).join('')}</div>${SECT.map(jalur).join('')}</div>
    <div class="pmd" id="p-lab" hidden>${alat.map(([n, l]) => `<p class="sj">${n}</p><div class="ubg">${l.map(ubin).join('')}</div>`).join('')}</div>
    <div class="pmd" id="p-rujuk" hidden><p class="sj">Rujukan</p>${N.rujuk.map(baris).join('')}<p class="sj">Mengulang</p>${N.ulang.map(baris).join('')}</div></div>
    <div class="spr"><div class="sgm" aria-hidden="true">${MODUL.map(m => `<i data-b="${m[0]}"></i>`).join('')}</div><small></small></div></div>`;
    pasang();
  }

  function pasang() {
    const el = $('#sisi'), b = $('#menu'), tutup = () => { document.body.classList.remove('laci'); b.setAttribute('aria-expanded', 'false'); label(); };
    const ringkas = on => { document.body.classList.toggle('sempit', on); simpan('sempit', on); label(); setTimeout(() => { dispatchEvent(new Event('resize')); posisi(); }, 340); };
    const label = () => { const s = document.body.classList.contains('sempit'), t = lebar.matches ? (s ? 'Buka' : 'Ciutkan') : 'Tutup'; $('#stt').setAttribute('aria-label', lebar.matches ? t + ' sidebar' : 'Tutup daftar isi'); $('#stt span').textContent = t; };
    document.body.classList.toggle('sempit', lebar.matches && ada('sempit', innerWidth < 1240)); label(); lebar.addEventListener('change', () => { document.body.classList.toggle('sempit', lebar.matches && ada('sempit', innerWidth < 1240)); tutup(); label(); });
    b.onclick = () => { const on = document.body.classList.toggle('laci'); b.setAttribute('aria-expanded', on); if (on) { $('.rlm [aria-pressed=true]').focus({ preventScroll: true }); setTimeout(posisi, 60); } };
    $('#stt').onclick = () => { if (lebar.matches) ringkas(!document.body.classList.contains('sempit')); else { tutup(); b.focus({ preventScroll: true }); } };
    $('#tirai').onclick = tutup; document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && document.body.classList.contains('laci')) { tutup(); b.focus(); }
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && !document.querySelector('dialog[open]') && !document.body.classList.contains('dirak')) { e.preventDefault(); cari(); }
    });
    el.addEventListener('click', e => { if (e.target.closest('a,.hsl button,.fbk')) { tutup(); itp(); } });
    // Rel: klik membuka panel dan halaman ikut bergeser. Klik lagi tombol yang sama untuk menutupnya.
    $$('[data-mode]', el).forEach(x => x.onclick = () => { const s = document.body.classList.contains('sempit'), sama = x.getAttribute('aria-pressed') === 'true'; ganti(x.dataset.mode); bersih(); if (lebar.matches) { if (s) ringkas(false); else if (sama) ringkas(true); } });
    el.onpointerleave = () => itp(); bukaPanel = () => { if (document.body.classList.contains('sempit')) ringkas(false); };
    $('[data-cr]', el).onclick = cari; $('#smd').onclick = e => { const x = e.target.closest('button'); if (x) pilih(+x.dataset.m); };
    // Pencarian langsung di panel.
    const q = $('#cp'), h = $('.hsl'); q.oninput = () => { const t = q.value.trim(); h.hidden = !t; el.classList.toggle('mencari', !!t); if (!t) return; const R = Gaya.telusur(t); h.innerHTML = R.length ? R.map(a => `<button data-h="${a[2]}">${a[3] || Ikon.svg('peta') || ''}<span><b>${a[0]}</b><small>${a[1]}</small></span></button>`).join('') : '<p>Tidak ada yang cocok. Coba kata lain.</p>'; $$('button', h).forEach((x, i) => x.onclick = () => { Gaya.keHasil(R[i]); bersih(); }); };
    q.onkeydown = e => { if (e.key === 'Escape') { e.stopPropagation(); bersih(); q.blur(); } if (e.key === 'Enter') $('button', h)?.click(); if (e.key === 'ArrowDown') { e.preventDefault(); $('button', h)?.focus(); } };
    h.onkeydown = e => { const d = { ArrowDown: 'nextElementSibling', ArrowUp: 'previousElementSibling' }[e.key]; if (d) { e.preventDefault(); (document.activeElement[d] || q).focus(); } };
    // Tombol dengar memutar bab yang sedang atau terakhir dibaca.
    $('#rdg').onclick = () => { if (!kini) MD.go('bab-' + lanjutKe()[0]); setTimeout(() => $('.vdg')?.click(), kini ? 0 : 120); if (!lebar.matches) tutup(); };
    const A = Baca.audio, st = () => { const m = !A.paused && !!Baca.bab; $('#rdg').classList.toggle('bunyi', m); $('#rdg span').textContent = m ? 'Jeda' : 'Dengar'; }; ['play', 'pause', 'ended', 'emptied'].forEach(e => A.addEventListener(e, () => setTimeout(st, 0)));
    // Kartu intip untuk bab yang belum dibuka.
    $$('.sb', el).forEach(a => { const n = +a.parentNode.dataset.b; a.onpointerenter = e => { clearTimeout(a.t); if (e.pointerType === 'mouse' && lebar.matches && n !== kini) a.t = setTimeout(() => itp(n, a), 380); }; a.onpointerleave = () => { clearTimeout(a.t); itp(); }; });
    new ResizeObserver(posisi).observe($('#p-belajar'));
  }
  let bukaPanel = () => {};
  function cari() { if (lebar.matches) { bukaPanel(); } else { document.body.classList.add('laci'); $('#menu').setAttribute('aria-expanded', 'true'); } setTimeout(() => $('#cp').focus({ preventScroll: true }), 40); }
  function bersih() { const q = $('#cp'); if (q.value) { q.value = ''; q.oninput(); } }

  let kartu; function itp(n, a) {
    if (!n) { kartu?.classList.remove('on'); return; } if (!kartu) { kartu = document.createElement('div'); kartu.id = 'itp'; kartu.setAttribute('aria-hidden', 'true'); document.body.append(kartu); }
    kartu.innerHTML = `<div class="itg">${gmb(n).map(o => `<img src="${Lab.berkas(`tahap/${o}.webp`)}" alt="">`).join('')}</div><b>${jud(n)}</b><p>${MODUL[n - 1][3]}</p><small>${nb(n)} bagian, ${MATERI[n].waktu} menit</small>`;
    const r = a.getBoundingClientRect(), s = $('.pnl').getBoundingClientRect(); kartu.style.left = s.right + 14 + 'px'; kartu.style.top = Math.max(14, Math.min(innerHeight - kartu.offsetHeight - 14, r.top - 40)) + 'px'; kartu.classList.add('on');
  }

  /* ---------- Keadaan ---------- */
  function ganti(m) {
    mode = m; const T = $$('[data-mode]'), i = MODE.findIndex(x => x[0] === m); T.forEach(x => x.setAttribute('aria-pressed', x.dataset.mode === m)); $$('.pmd').forEach(p => { p.hidden = p.id !== 'p-' + m; });
    const g = $('.rlg'); g.style.setProperty('--i', i); posisi();
  }
  function pilih(i) { const maju = i >= modul; modul = i; $$('#smd button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.m === i)); $$('.jlp').forEach(p => { p.hidden = +p.dataset.m !== i; p.style.setProperty('--d', maju ? 1 : -1); }); posisi(); }
  // Penanda jalur meluncur ke bagian yang sedang dibaca.
  function posisi() {
    const j = $('.jlp:not([hidden]) .jlr'); if (!j || !j.offsetWidth) return; const a = $('.kini .ssub .di', j) || $('.kini .smp', j) || $('.suj[aria-current] i', j); j.classList.toggle('ada', !!a); if (!a) return;
    const r = a.getBoundingClientRect(), q = j.getBoundingClientRect(); j.style.setProperty('--y', r.top - q.top + (a.tagName === 'A' ? 15 : r.height / 2) + 'px'); j.classList.toggle('titik', a.tagName === 'A');
  }
  const lanjutKe = () => { const d = selesai(); if (kini) return [kini, bagian]; const t = ada('terakhir', null); if (t && !d.includes(t[0])) return t; const n = MODUL.find(m => !d.includes(m[0])); return [n ? n[0] : 14, 1]; };
  function lanjut() {
    const [n, s] = lanjutKe(), p = persen(n), L = $('.lnj'); L.href = `#bab-${n}-${s}`; if (L.dataset.b != n) { L.dataset.b = n; $('.lng', L).innerHTML = `<img src="${Lab.berkas(`tahap/${gmb(n)[0]}.webp`)}" alt="">`; }
    $('.lnt small', L).textContent = kini ? 'Sedang dibaca' : ada('terakhir', null) ? 'Lanjutkan membaca' : 'Mulai di sini'; $('.lnt b', L).textContent = `Bab ${n}. ${jud(n)}`; $('.lnt em', L).textContent = MATERI[n].s[s - 1]?.[0] || ''; $('.lnc b', L).textContent = p + '%'; $('.lnc .cv', L).style.strokeDasharray = p + ' 100';
  }
  function kemajuan() {
    const d = selesai(); $('#sisi .spr small').textContent = `${d.length} dari ${MODUL.length} bab selesai`;
    $$('#sisi .sbab').forEach(b => { const n = +b.dataset.b, x = d.includes(n); b.classList.toggle('slz', x); $('.cv', b).style.strokeDasharray = persen(n) + ' 100'; $$('.ssub a', b).forEach(a => a.classList.toggle('bc', x || !!baca[n]?.includes(+a.dataset.s))); });
    $$('.sgm i').forEach(i => i.style.setProperty('--p', persen(+i.dataset.b) + '%')); SECT.forEach(([, , a, b], i) => { let t = 0; for (let n = a; n <= b; n++) t += persen(n); $(`#smd [data-m="${i}"] u i`).style.width = t / (b - a + 1) + '%'; }); lanjut();
  }
  // k = kunci menu yang aktif, n = nomor bab atau 0.
  function tandai(k, n) {
    kini = n; itp(); $$('#sisi [data-k]').forEach(a => a.dataset.k === k ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); $$('#sisi .sbab').forEach(b => b.classList.toggle('kini', +b.dataset.b === n));
    const a = $(`#sisi [data-k="${k}"]`), m = a?.closest('.pmd')?.id.slice(2) || mode; ganti(m); const j = a?.closest('.jlp'); pilih(j ? +j.dataset.m : k === 'peta' ? mod(lanjutKe()[0]) : modul); kemajuan();
    if (a) setTimeout(() => { const s = $('.sgl'), r = a.getBoundingClientRect(), q = s.getBoundingClientRect(); if (r.height && (r.top < q.top || r.bottom > q.bottom - 120)) s.scrollTo({ top: s.scrollTop + r.top - q.top - q.height * .3, behavior: 'smooth' }); posisi(); }, 340);
  }
  let jam; function sub(n, s) {
    s = +s; bagian = s; $$('#sisi .ssub a').forEach(a => a.classList.toggle('di', +a.closest('.sbab').dataset.b === n && +a.dataset.s === s)); clearTimeout(jam); if (n) { simpan('terakhir', [n, s]); jam = setTimeout(() => { if (kini === n) dibaca(n, s); }, 4000); } if (kini) lanjut(); posisi();
  }
  function hapus() { baca = {}; simpan('bagian', baca); simpan('terakhir', null); kemajuan(); }
  return { nav, tandai, sub, kemajuan, hapus, pulih, get kini() { return kini; } };
})();
