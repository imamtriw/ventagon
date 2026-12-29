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
  const { MOTIF, LAMBANG, PANAH, sampul, jilid, hero, aur } = Kulit;
  // Urutan di panggung 3D: IKN2211 dulu, lalu buku lain yang sudah siap.
  const SIAP = [...RAK.keys()].filter(i => RAK[i].siap).sort((a, b) => (RAK[b].kode === 'IKN2211') - (RAK[a].kode === 'IKN2211'));
  function rak() {
    const el = $('#rak');
    const siap = SIAP[0], S = RAK[siap];
    el.innerHTML = `<div class="rb">${aur()}<div class="wrap rbi"><button id="rumah" aria-label="Putar lagi layar pembuka Ventagon" title="Layar pembuka"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7M6 9.500V20h12V9.500M10 20v-5.500h4V20"/></svg></button><div class="rbt"><p class="vtg">${Merek.logo()}${Merek.tulis()}</p><p class="rbk"><b>${S.kode}</b> Siap dipelajari</p><h2>${S.judul}</h2><p>${S.ket}</p><div class="row"><button class="neon" id="bukab">Buka buku</button></div></div><div class="rk3"><canvas aria-hidden="true"></canvas>${jilid(S, siap, 1)}<div class="rkn" hidden><button data-rk="-1" aria-label="Buku sebelumnya">${PANAH('M14.500 6l-6 6 6 6')}</button><button data-rk="0" aria-label="Hentikan pergantian buku" aria-pressed="false">${PANAH('M9 6v12M15 6v12')}</button><span class="rkp" aria-hidden="true"><i></i></span><small></small><button data-rk="1" aria-label="Buku berikutnya">${PANAH('M9.500 6l6 6-6 6')}</button></div></div></div></div>
    <div class="wrap lain"><h2>Semua buku</h2><p class="lead">Buku berwarna sudah bisa dibuka. Yang abu‑abu menyusul.</p><div class="tks">${TINGKAT.map(([n, a]) => `<section class="tkt"><h3>${n}</h3><div class="rak">${RAK.map((b, i) => [b, i]).filter(([b]) => b.kode[4] === a).sort((x, y) => !!y[0].siap - !!x[0].siap).map(([b, i]) => jilid(b, i)).join('')}</div></section>`).join('')}</div></div>`;
    $('#rumah').onclick = () => Buka.ulang(); $('#bukab').onclick = () => $('.besar', el).click();
    $$('.buku', el).forEach(e => e.onclick = () => { if (e.classList.contains('besar') && tiga?.barusGeser()) return; buka(RAK[e.dataset.i], e); });
    panggung(el, siap);
  }
  // Panggung buku 3D. Buku CSS tetap menjadi cadangan bila WebGL tidak tersedia.
  let tiga = null;
  async function panggung(el, siap) {
    const w = $('.rk3', el), B = $('.besar', el), h = $('.rbt h2', el), ket = $('.rbt>p:not(.vtg):not(.rbk)', el), kode = $('.rbk', el), tb = $('#bukab'), nav = $('.rkn', el);
    const U = SIAP, D = [...RAK.keys()].map(i => { const b = RAK[i]; return { ...b, motif: MOTIF(), logo: Merek.gambar, lambang: b.hero ? '' : LAMBANG[b.kode], hero: b.hero ? hero(b) : '' }; });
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
