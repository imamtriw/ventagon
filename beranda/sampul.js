// Bagian sampul yang dipakai bersama oleh home dan halaman depan tiap buku.
const Kulit = (() => {
  const dasar = document.currentScript.src, hero = b => new URL(`${b.hero}.webp`, dasar).href;
  const PANAH = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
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
  const sampul = b => `<svg class="mot" viewBox="0 0 220 308" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${MOTIF()}</svg><span class="cvk">${Merek.logo()}<i>${Merek.tulis()}</i><span class="kode">${b.kode}</span></span><strong>${b.judul}</strong>${b.hero ? `<img src="${hero(b)}" alt="">` : `<svg class="lbg" viewBox="-4 0 128 102" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LAMBANG[b.kode]}</svg>`}`;
  const jilid = (b, i, besar) => `<button class="buku${besar ? ' besar' : ''}${b.siap ? '' : ' belum'}" data-i="${i}" style="--w:${b.warna}" aria-label="Buka Book ${b.judul}${b.siap ? '' : ', isi menyusul'}"><span class="b3"><span class="blk"></span><span class="kr"></span><span class="kb"></span><span class="pgg">${b.kode}</span><span class="sampul">${sampul(b)}</span></span></button>`;
  const aur = () => `<div class="aur" aria-hidden="true"><i></i><i></i><i></i>${Array.from({ length: 16 }, (_, i) => `<b style="--x:${(i * 61.8 + 7) % 100}%;--y:${(i * 38.2 + 11) % 92}%;--u:${3 + i % 4 * 2}px;--w:${7 + i * 5 % 9}s;--t:-${i * 1.7}s"></b>`).join('')}</div>`;
  return { MOTIF, LAMBANG, PANAH, sampul, jilid, hero, aur };
})();

// Halaman depan satu buku: sampul 3D, tombol Buka buku, lalu buku terbuka, kertasnya berbalik, dan cahaya memenuhi layar.
// Sampul.pasang('IKN2207', { sah: () => sudah masuk atau belum, masuk: () => Promise<boolean>, tujuan: 'lab.html' })
const Sampul = (() => {
  const $ = (s, r = document) => r.querySelector(s), diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function pasang(kode, { sah, masuk, tujuan }) {
    const i = RAK.findIndex(b => b.kode === kode), b = RAK[i], el = $('#rak'); let tiga = null, sibuk = false;
    el.innerHTML = `<div class="rb">${Kulit.aur()}<div class="wrap rbi"><a id="rumah" href="../" aria-label="Semua buku Ventagon" title="Semua buku">${Kulit.PANAH('M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-5.5h4V20')}</a><div class="rbt"><p class="vtg">${Merek.logo()}${Merek.tulis()}</p><p class="rbk"><b>${b.kode}</b> Siap dipelajari</p><h2>${b.judul}</h2><p>${b.ket}</p><div class="row"><button class="neon" id="bukab">Buka buku</button></div></div><div class="rk3"><canvas aria-hidden="true"></canvas>${Kulit.jilid(b, i, 1)}</div></div></div>`;
    const w = $('.rk3', el), siap = Rak3D.pasang($('canvas', w), [{ ...b, motif: Kulit.MOTIF(), logo: Merek.gambar, lambang: b.hero ? '' : Kulit.LAMBANG[b.kode], hero: b.hero ? Kulit.hero(b) : '' }], { ganti() {} }).then(t => { tiga = t; if (t) w.classList.add('tiga'); }).catch(e => console.warn('Sampul 3D', e));
    async function buka() {
      if (sibuk) return; sibuk = true;
      try { if (!sah() && !await masuk()) return; if (diam) { location.href = tujuan; return; } await siap; await animasi(); } finally { sibuk = false; }
    }
    // Sama dengan buku IKN2211. Halaman tujuan melanjutkan cahayanya lewat beranda/tiba.js.
    async function animasi() {
      $('.rb', el).classList.add('masuk'); scrollTo({ top: 0, behavior: 'instant' });
      const t = document.createElement('div'); t.className = 'sinar'; t.innerHTML = '<i></i>'; document.body.append(t);
      const terang = () => t.firstChild.animate([{ opacity: 0, transform: 'scale(.02)' }, { opacity: .9, transform: 'scale(.16)', offset: .4 }, { opacity: 1, transform: 'scale(1)' }], { duration: 1500, fill: 'forwards', easing: 'cubic-bezier(.5,.05,.7,.6)' }).finished;
      await (tiga ? tiga.terbuka(terang) : terang());
      try { sessionStorage.setItem('vtg-tiba', '1'); } catch { /* penyimpanan ditutup */ } location.href = tujuan;
    }
    // Tombol kembali di browser: sampul dimuat ulang, bukan berhenti di layar bercahaya.
    addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
    $('#bukab').onclick = buka; $('.besar', el).onclick = () => { if (!tiga?.barusGeser()) buka(); };
    // Dari home (?buka) buku langsung dibuka.
    if (/[?&]buka\b/.test(location.search)) { history.replaceState(null, '', location.pathname); siap.then(buka); }
  }
  return { pasang };
})();
