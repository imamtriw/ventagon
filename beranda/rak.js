// Rak semua buku Ventagon. Menambah buku: isi siap: 1, alamat (folder buku dari akar situs), dan ket di baris bukunya.
const TINGKAT = [['Tahun pertama', '1'], ['Tahun kedua', '2'], ['Tahun ketiga', '3']];
const RAK = [
  { kode: 'IKN2101', judul: 'Akuakultur Umum', warna: '#1789a0' },
  { kode: 'IKN2102', judul: 'Biologi Ikan dan Avertebrata Air', warna: '#148068' },
  { kode: 'IKN2205', judul: 'Operasional dan Perawatan Sarpras Akuakultur', warna: '#0c5468' },
  { kode: 'IKN2207', judul: 'Teknik Produksi dan Pengelolaan Pakan', warna: '#3c8442', hero: 'varuna', siap: 1, alamat: 'ikn2207/', ket: 'Jelajahi pabrik pakan 3D, susun formula termurah, lalu uji mutu pakannya sampai ke ikan.' },
  { kode: 'IKN2208', judul: 'Teknik Produksi Larva dan Benih', warna: '#0f7488' },
  { kode: 'IKN2211', judul: 'Teknik Produksi dan Rekayasa Pakan Alami', warna: '#0b6a78', hero: 'cyst', siap: 1, alamat: 'ikn2211/?buka', ket: 'Kenali pakan hidup larva, kulturkan dari satu tabung sampai bak massal, lalu tingkatkan gizinya.' },
  { kode: 'IKN2212', judul: 'Kecerdasan Buatan untuk Akuakultur', warna: '#0e4f7c' },
  { kode: 'IKN2213', judul: 'Industri Akuakultur', warna: '#12808a' },
  { kode: 'IKN2216', judul: 'Rancangan Percobaan dan Penulisan Karya Ilmiah', warna: '#1f7058' },
  { kode: 'IKN2303', judul: 'Etika Profesi Akuakultur', warna: '#0a4654' },
  { kode: 'IKN2304', judul: 'Manajemen Pembenihan Ikan Air Tawar', warna: '#2f8049' },
  { kode: 'IKN2305', judul: 'Manajemen Pembenihan Ikan Air Payau dan Laut', warna: '#0e5c8a' },
  { kode: 'IKN2307', judul: 'Wirausaha Akuakultur', warna: '#54802a' }
];

// Narator menyambut di rak. Siapa pun yang mematikan suara di dalam buku juga tidak disapa di sini.
const Baca = (() => {
  const N = new Audio(); let tunda = 0;
  const bisu = () => { try { return localStorage.getItem('md-sapa') === '0'; } catch { return false; } };
  return {
    narator(k, nanti = 0) { clearTimeout(tunda); N.pause(); if (bisu()) return Promise.resolve(); return new Promise(r => { tunda = setTimeout(() => { N.src = `beranda/narator-${k}.mp3`; N.play().then(() => r(true), () => r(false)); }, nanti); }); },
    jeda() { clearTimeout(tunda); N.pause(); }
  };
})();

(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  // Urutan di panggung 3D: IKN2211 dulu, lalu buku lain yang sudah siap.
  const SIAP = [...RAK.keys()].filter(i => RAK[i].siap).sort((a, b) => (RAK[b].kode === 'IKN2211') - (RAK[a].kode === 'IKN2211'));
  function rak() {
    const el = $('#rak');
    const jilid = (b, i, besar) => `<button class="buku${besar ? ' besar' : ''}${b.siap ? '' : ' belum'}" data-i="${i}" style="--w:${b.warna}" aria-label="Buka Book ${b.judul}${b.siap ? '' : ', isi menyusul'}"><span class="b3"><span class="blk"></span><span class="kr"></span><span class="kb"></span><span class="pgg">${b.kode}</span><span class="sampul">${sampul(b)}</span></span></button>`, siap = SIAP[0], S = RAK[siap];
    el.innerHTML = `<div class="rb"><div class="aur" aria-hidden="true"><i></i><i></i><i></i>${Array.from({ length: 16 }, (_, i) => `<b style="--x:${(i * 61.8 + 7) % 100}%;--y:${(i * 38.2 + 11) % 92}%;--u:${3 + i % 4 * 2}px;--w:${7 + i * 5 % 9}s;--t:-${i * 1.7}s"></b>`).join('')}</div><div class="wrap rbi"><button id="rumah" aria-label="Putar lagi layar pembuka Ventagon" title="Layar pembuka"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7M6 9.500V20h12V9.500M10 20v-5.500h4V20"/></svg></button><div class="rbt"><p class="vtg">${Merek.logo()}${Merek.tulis()}</p><p class="rbk"><b>${S.kode}</b> Siap dipelajari</p><h2>${S.judul}</h2><p>${S.ket}</p><div class="row"><button class="neon" id="bukab">Buka buku</button></div></div><div class="rk3"><canvas aria-hidden="true"></canvas>${jilid(S, siap, 1)}<div class="rkn" hidden><button data-rk="-1" aria-label="Buku sebelumnya">${PANAH('M14.500 6l-6 6 6 6')}</button><button data-rk="0" aria-label="Hentikan pergantian buku" aria-pressed="false">${PANAH('M9 6v12M15 6v12')}</button><span class="rkp" aria-hidden="true"><i></i></span><small></small><button data-rk="1" aria-label="Buku berikutnya">${PANAH('M9.500 6l6 6-6 6')}</button></div></div></div></div>
    <div class="wrap lain"><h2>Semua buku</h2><p class="lead">Buku berwarna sudah bisa dibuka. Yang abu‑abu menyusul.</p><div class="tks">${TINGKAT.map(([n, a]) => `<section class="tkt"><h3>${n}</h3><div class="rak">${RAK.map((b, i) => [b, i]).filter(([b]) => b.kode[4] === a).sort((x, y) => !!y[0].siap - !!x[0].siap).map(([b, i]) => jilid(b, i)).join('')}</div></section>`).join('')}</div></div>`;
    $('#rumah').onclick = () => Buka.ulang(); $('#bukab').onclick = () => $('.besar', el).click();
    $$('.buku', el).forEach(e => e.onclick = () => { if (e.classList.contains('besar') && tiga?.barusGeser()) return; buka(RAK[e.dataset.i], e); });
    panggung(el, siap);
  }
  const PANAH = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  // Panggung buku 3D. Buku CSS tetap menjadi cadangan bila WebGL tidak tersedia.
  let tiga = null;
  async function panggung(el, siap) {
    const w = $('.rk3', el), B = $('.besar', el), h = $('.rbt h2', el), ket = $('.rbt>p:not(.vtg):not(.rbk)', el), kode = $('.rbk', el), tb = $('#bukab'), nav = $('.rkn', el);
    const U = SIAP, D = [...RAK.keys()].map(i => { const b = RAK[i]; return { ...b, motif: MOTIF(), logo: 'beranda/ventagon.webp', lambang: b.hero ? '' : LAMBANG[b.kode], hero: b.hero ? `beranda/${b.hero}.webp` : '' }; });
    let tinggi = 0; const ganti = n => { const b = RAK[U[n]]; if (+B.dataset.i !== U[n]) [kode, h, ket].forEach((e, i) => e.animate?.([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: i * 50, fill: 'backwards', easing: 'cubic-bezier(.2,.8,.2,1)' })); B.dataset.i = U[n]; B.setAttribute('aria-label', `Buka Book ${b.judul}${b.siap ? '' : ', isi menyusul'}`); kode.innerHTML = `<b>${b.kode}</b> ${b.siap ? 'Siap dipelajari' : 'Isi menyusul'}`; h.textContent = b.judul; ket.textContent = b.siap ? b.ket : 'Buku ini sedang disiapkan.'; tb.disabled = !b.siap; tb.textContent = b.siap ? 'Buka buku' : 'Segera hadir'; $('small', nav).textContent = `${n + 1} dari ${U.length}`; if (tinggi) sisa(); };
    // tinggi judul disamakan dengan judul terpanjang, supaya halaman tidak naik turun saat buku berganti
    const sisa = () => { ket.style.marginBottom = `${Math.max(0, tinggi - h.offsetHeight) + 22}px`; }, rata = () => { const kini = h.textContent; tinggi = Math.max(...U.map(i => RAK[i]).map(b => { h.textContent = b.judul; return h.offsetHeight; })); h.textContent = kini; sisa(); };
    try { tiga = await Rak3D.pasang($('canvas', w), U.map(i => D[i]), { ganti }); } catch (e) { console.warn('Rak 3D', e); }
    if (!tiga) return; w.classList.add('tiga'); nav.hidden = U.length < 2; rata(); let lebar = innerWidth; addEventListener('resize', () => { if (lebar !== innerWidth) { lebar = innerWidth; rata(); } });
    const jeda = $('[data-rk="0"]', nav), garis = $('.rkp i', nav); tiga.maju = v => { garis.style.transform = `scaleX(${v})`; }; const tulis = () => { jeda.setAttribute('aria-pressed', tiga.henti); jeda.setAttribute('aria-label', tiga.henti ? 'Lanjutkan pergantian buku' : 'Hentikan pergantian buku'); jeda.innerHTML = PANAH(tiga.henti ? 'M9 6l9 6-9 6z' : 'M9 6v12M15 6v12'); }; tulis();
    nav.onclick = e => { const b = e.target.closest('[data-rk]'); if (!b) return; if (b === jeda) { tiga.henti = !tiga.henti; tulis(); } else tiga.geserKe(+b.dataset.rk); };
    // rak di bawah memakai potret model yang sama
    for (const e of $$('.lain .buku', el)) { await new Promise(r => (window.requestIdleCallback || setTimeout)(r, { timeout: 700 })); const b = D.find(d => d.kode === RAK[e.dataset.i].kode), u = await Rak3D.foto(b); $('.b3', e).insertAdjacentHTML('beforebegin', `<span class="b3f" style="--g:url(${u})"><img src="${u}" alt=""></span>`); e.classList.add('foto3'); }
    Rak3D.usaiFoto();
  }
  // Lambang sampul digambar garis, satu gaya untuk semua buku. Kanvas 120 × 100.
  const IKAN = 'M14 50C26 28 58 24 84 44L104 30C100 44 100 56 104 70L84 56C58 76 26 72 14 50z';
  const LAMBANG = {
    IKN2101: `<path d="${IKAN}"/><circle cx="32" cy="46" r="3.500"/><path d="M46 36c5 9 5 19 0 28M8 88q13 -9 26 0t26 0t26 0t26 0"/>`,
    IKN2102: `<path d="${IKAN}"/><circle cx="30" cy="46" r="3.500"/><path d="M42 50h42M48 40v20M56 37v26M64 38v24M72 41v18"/>`,
    IKN2205: '<circle cx="60" cy="50" r="17"/><circle cx="60" cy="50" r="6"/><path d="M60 20v13M60 67v13M30 50h13M77 50h13M39 29l9 9M72 62l9 9M81 29l-9 9M48 62l-9 9M8 90h104"/>',
    IKN2207: '<path d="M26 34h68l-8 52H34zM36 34c0-14 48-14 48 0"/><circle cx="48" cy="54" r="5"/><circle cx="66" cy="52" r="5"/><circle cx="57" cy="68" r="5"/><circle cx="75" cy="68" r="5"/>',
    IKN2208: '<path d="M10 46C22 28 42 32 54 42C74 52 92 48 112 40C94 60 74 62 54 58C40 68 18 66 10 46z"/><circle cx="24" cy="45" r="5.500"/><path d="M34 60c4 9 18 8 20-1"/><circle cx="30" cy="86" r="6"/><circle cx="52" cy="90" r="6"/><circle cx="74" cy="84" r="6"/>',
    IKN2212: `<path d="${IKAN}"/><circle cx="34" cy="48" r="5"/><circle cx="54" cy="38" r="4"/><circle cx="56" cy="60" r="4"/><circle cx="76" cy="50" r="4"/><path d="M38 46l12-6M38 51l14 7M58 40l14 8M60 58l12-6M60 6v12M44 90h32"/>`,
    IKN2213: '<path d="M10 88V46l26 14V46l26 14V46l26 14V18h16v70z"/><path d="M24 74h12M48 74h12M72 74h12"/>',
    IKN2216: '<path d="M16 12v74h92"/><path d="M34 86V58h14v28M58 86V38h14v48M82 86V22h14v64"/><path d="M28 44l24-14 20-8 26-14"/>',
    IKN2303: '<path d="M60 10l38 14v24c0 24-18 36-38 44c-20-8-38-20-38-44V24z"/><path d="M42 50l13 13 24-27"/>',
    IKN2304: '<path d="M10 50C20 34 54 30 80 46L108 34C102 46 102 56 108 68L80 56C54 70 20 66 10 50z"/><circle cx="26" cy="46" r="3"/><path d="M12 54C4 58 4 66 0 68M16 58C12 66 14 72 10 76M44 36c8-8 22-8 30 5M6 92q14 -8 28 0t28 0t28 0t28 0"/>',
    IKN2305: '<path d="M12 48C22 22 60 16 86 40L106 28V68L86 58C60 80 22 74 12 48z"/><circle cx="32" cy="42" r="4"/><path d="M38 26l6-12 8 9 7-11 7 12 8-7 4 14M48 34c5 10 5 20-1 32M4 84q10 -10 20 0t20 0t20 0t20 0t20 0M4 96q10 -10 20 0t20 0t20 0t20 0t20 0"/>',
    IKN2307: '<path d="M16 40l8-22h72l8 22zM22 40v48h76V40M44 88V62h20v26"/><path d="M16 40c0 12 18 12 18 0c0 12 18 12 18 0c0 12 18 12 18 0c0 12 18 12 18 0c0 12 16 12 16 0"/><circle cx="82" cy="66" r="7"/>'
  };
  // Pecahan kristal simetris seperti logo Ventagon, dengan sapuan cahaya dan garis tepi terang.
  const MOTIF = () => `<path d="M0 0H220L0 190z" fill="#ffffff12"/><path d="M-12 308L-23 255L-12 226L4 308z" fill="#fff" fill-opacity="0.149"/><path d="M40 308L22 255L-12 226L4 308z" fill="#fff" fill-opacity="0.057"/><path d="M180 308L198 247L232 218L216 308z" fill="#fff" fill-opacity="0.149"/><path d="M232 308L243 247L232 218L216 308z" fill="#fff" fill-opacity="0.057"/><path d="M20 308L13 221L32 186L44 308z" fill="#fff" fill-opacity="0.149"/><path d="M84 308L69 221L32 186L44 308z" fill="#fff" fill-opacity="0.057"/><path d="M136 308L151 215L188 180L176 308z" fill="#fff" fill-opacity="0.149"/><path d="M200 308L207 215L188 180L176 308z" fill="#fff" fill-opacity="0.057"/><path d="M68 308L74 196L110 150L110 308z" fill="#fff" fill-opacity="0.149"/><path d="M152 308L146 196L110 150L110 308z" fill="#fff" fill-opacity="0.057"/><path d="M110 150L146 196M110 150L74 196" stroke="#c9f26b" stroke-opacity=".55" stroke-width="1.4" fill="none"/>`;
  const sampul = b => `<svg class="mot" viewBox="0 0 220 308" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${MOTIF()}</svg><span class="cvk">${Merek.logo()}<i>${Merek.tulis()}</i><span class="kode">${b.kode}</span></span><strong>${b.judul}</strong>${b.hero ? `<img src="${`beranda/${b.hero}.webp`}" alt="">` : `<svg class="lbg" viewBox="-4 0 128 102" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LAMBANG[b.kode]}</svg>`}`;
  function buka(b, e) {
    if (b.siap) { location.href = b.alamat; return; } // tiap buku punya halaman dan pintu masuk sendiri
    const r = $('.b3f,.b3', e).getBoundingClientRect(), t = document.createElement('div'), W = Math.min(340, innerWidth * (innerWidth < 700 ? .44 : .3)), H = W * 1.4, s = r.width / W;
    t.className = 'buka'; t.style.setProperty('--w', b.warna); t.setAttribute('role', 'dialog'); t.setAttribute('aria-label', b.judul);
    t.innerHTML = `<div class="buk" style="width:${W}px;height:${H}px"><div class="hal dasar"><b>Isi buku ini menyusul</b><span>Buku ini sedang disiapkan.</span><button class="pri" id="tutup">Kembali ke rak</button></div><div class="hal depan"><span class="sampul">${sampul(b)}</span><span class="dalam"></span></div></div>`;
    document.body.append(t); const k = $('.buk', t), cx = innerWidth / 2 - W / 2, cy = innerHeight / 2 - H / 2, o = { fill: 'forwards', easing: 'cubic-bezier(.4,0,.2,1)' };
    e.style.visibility = 'hidden'; t.animate([{ background: '#04252d00' }, { background: '#04252df2' }], { duration: 500, fill: 'forwards' });
    k.animate([{ transform: `translate(${r.left}px,${r.top}px) scale(${s})` }, { transform: `translate(${cx + W / 2}px,${cy}px) scale(1)` }], { duration: 750, ...o });
    // Urutan tumpukan diatur dengan zIndex: sebelum tegak di tumpukan kanan, sesudahnya di tumpukan kiri.
    const putar = (x, d, lama, n) => { x.style.zIndex = 9 - n; x.animate([{ transform: 'rotateY(0deg)', zIndex: 9 - n }, { transform: 'rotateY(-90deg)', zIndex: 9 - n, offset: .5 }, { transform: 'rotateY(-90.1deg)', zIndex: 20 + n, offset: .501 }, { transform: 'rotateY(-180deg)', zIndex: 20 + n }], { duration: lama, delay: d, fill: 'forwards', easing: 'ease-in-out' }); };
    putar($('.depan', t), 620, 900, 0);
    const tutup = () => { t.remove(); e.style.visibility = ''; e.focus({ preventScroll: true }); };
    $('#tutup', t).onclick = tutup; t.onclick = x => { if (x.target === t) tutup(); }; t.onkeydown = x => { if (x.key === 'Escape') tutup(); }; $('#tutup', t).focus();
  }
  rak();
})();
