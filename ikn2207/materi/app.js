// Halaman bab, peta belajar, glosarium, kartu hafalan, dan perpindahan halaman.
const Sisi = (() => {
  const RK = Object.keys(REF), HURUF = 'ABCD', GMB = ['ikan pelet piring', 'tong ikan pelet', 'ikan remah larva', 'tepung jagung remah', 'silinder jagung tepung', 'mesin tepung pelet', 'rak pelet jam', 'mesin rongga ekstruder', 'remah jam piring', 'ikan piring larva', 'rendam rongga jam', 'rak ikan piring', 'koin ikan pelet', 'koin rak ikan'];
  const cite = k => `<sup><a href="#pustaka" data-ref="${k}" aria-label="Pustaka nomor ${RK.indexOf(k) + 1}">${RK.indexOf(k) + 1}</a></sup>`, isi = t => t.replace(/\s?\[([a-z]+\d*[a-z]?)\]/g, (m, k) => REF[k] ? cite(k) : m);
  const mod = n => SECT.findIndex(s => n >= s[2] && n <= s[3]), judul = n => MODUL[n - 1][2];
  const G = d => `<svg class="gl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  let aktif = 0, terakhir = 0, io;
  const alat = k => Plus.NAV.lab.flatMap(g => g[1]).find(a => a[0] === k);
  const anim = ([f, j, p, c, d, g]) => `<figure class="mgb anm" data-adegan="${f}"><figcaption><b>${j}</b></figcaption><div class="agi" role="img" aria-label="Animasi 3D: ${polos(j).replace(/"/g, '')}"><img src="materi/img/${f}.webp" width="${d[0]}" height="${d[1]}" loading="lazy" alt=""><canvas></canvas>${p.map((q, i) => `<i style="left:${q[0]}%;top:${q[1]}%" aria-hidden="true">${i + 1}</i>`).join('')}</div><div class="akd"><p class="abc"></p>${g ? `<label>${g.n}<output>${g.v}${g.s}</output><input type="range" min="${g.a}" max="${g.b}" value="${g.v}"></label>` : ''}<div class="atm"><button type="button" class="jdt">Jeda</button><button type="button" class="aus">Ulangi</button><small>Geser gambar untuk memutar</small></div></div><ol class="apg">${p.map(q => `<li><button type="button" aria-pressed="false">${isi(q[2])}</button></li>`).join('')}</ol>${c ? `<p class="act">${isi(c)}</p>` : ''}</figure>`;
  const blok = b => {
    if (typeof b === 'string') return `<p>${isi(b)}</p>`;
    if (b.v) return anim(b.v);
    if (b.l || b.u) { const t = b.u ? 'ol' : 'ul'; return `<${t} class="mli">${(b.l || b.u).map(x => `<li>${isi(x)}</li>`).join('')}</${t}>`; }
    if (b.t) { const [h, ...r] = b.t; return `<figure class="mtb"><div class="gulir" tabindex="0" role="region" aria-label="Tabel ${h[0]}"><table class="kv tb"><tr>${h.map(x => `<th>${isi(x)}</th>`).join('')}</tr>${r.map(q => `<tr>${q.map(x => `<td>${isi(x)}</td>`).join('')}</tr>`).join('')}</table></div>${b.k || b.r ? `<figcaption>${isi(b.k || '')}${b.r ? ` Sumber${cite(b.r)}` : ''}</figcaption>` : ''}</figure>`; }
    if (b.n) return `<div class="mis"><b>${b.n[0]}</b><p>${isi(b.n[1])}</p></div>`;
    if (b.c) return `<div class="mhi"><b>${b.c[0]}</b><ol>${b.c[1].map(x => `<li>${isi(x)}</li>`).join('')}</ol></div>`;
    if (b.a) { const a = alat('lab-' + b.a[1]); return `<button class="mkg" data-go="lab-${b.a[1]}"><img src="${Plus.ik(a[3])}" alt=""><span><small>Kegiatan</small><b>${b.a[0]}</b></span>${G('<path d="M5 12h14M13 6l6 6-6 6"/>')}</button>`; }
    return '';
  };
  const daftarSub = l => `<ol class="tjl" aria-label="Sub-CPMK">${l.map(z => `<li><b>Sub-CPMK ${z}</b><span>${SUB[z]}</span></li>`).join('')}</ol>`;
  function bab(n, s) {
    n = Math.min(14, Math.max(1, n)); const M = MATERI[n], m = MODUL[n - 1], el = $1('#isibab'), i = mod(n);
    if (aktif !== n || !el.innerHTML) {
      el.innerHTML = `<header class="mkp pita"><p class="pk0">Modul ${HURUF[i]}. ${SECT[i][0]}</p><h2>Bab ${n}. ${m[2]}</h2><p class="lead">${isi(M.intro)}</p><div class="pda"><button class="vdg">${G('<path d="M8 5.500v13l11-6.500z"/>')}<span>Dengarkan bab ini</span></button><button class="pcb" data-podcast="${n}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13.500" width="4.500" height="7" rx="1.800"/><rect x="16.500" y="13.500" width="4.500" height="7" rx="1.800"/></svg>Mode podcast</button><small>Minggu ${m[1]}, ${M.waktu} menit membaca</small></div><div class="pgm" aria-hidden="true">${GMB[n - 1].split(' ').map(o => `<img src="${Plus.ik(o)}" alt="">`).join('')}</div></header>
      <section class="tjn" aria-labelledby="tjn-${n}"><h3 id="tjn-${n}">Tujuan belajar</h3><p class="tuj">${m[3]}</p>${daftarSub([M.sub])}</section>
      <details class="isb"><summary>Isi bab ini</summary><ol>${M.s.map((x, j) => `<li><a href="#bab-${n}-${j + 1}">${x[0]}</a></li>`).join('')}</ol></details>
      <details class="isb"><summary>Kaitan dengan dunia kerja</summary><p>${M.kerja}</p><ul>${M.unit.map(u => `<li>${u[1]} <small>(${u[0]})</small></li>`).join('')}</ul><p class="kecil">CPMK ${M.cpmk}: ${CPMK[M.cpmk]}. Indikator ${M.ind}. Bobot ${M.bobot}.</p></details>
      ${M.s.map((x, j) => `<section class="msk" id="m-${n}-${j + 1}" data-s="${j + 1}"><h3><i>${n}.${j + 1}</i>${x[0]}</h3>${x[1].map(blok).join('')}</section>`).join('')}
      <div class="mtp"><section><h3>Rangkuman</h3><ul class="mli">${M.ringkas.map(x => `<li>${isi(x)}</li>`).join('')}</ul></section><section><h3>Coba jawab</h3><ol>${M.tanya.map(x => `<li>${isi(x)}</li>`).join('')}</ol><p class="kecil">Bahas jawabannya di kelas.</p></section></div>
      <h3 class="mlj">Latihan untuk bab ini</h3><div class="mch">${m[5].map(x => `<button data-go="${x[1]}"><img src="${Plus.ik(alat(x[1])[3])}" alt="">${x[0]}</button>`).join('')}<button data-go="kartu">Kartu hafalan</button></div>
      <button class="pri msl" id="msl"></button><p class="kecil">Kemajuan belajar Anda tersimpan di perangkat ini.</p>`;
      $1('#msl').onclick = () => { MD.selesai(n); tb(n); Rel.kemajuan(); };
      if (window.THREE) $n('[data-adegan]', el).forEach(Peraga.pasang);
    }
    aktif = terakhir = n; tb(n); Kuis.kartu(n); io?.disconnect(); io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) Rel.sub(aktif, e.target.dataset.s); }), { rootMargin: '-12% 0px -70% 0px' }); $n('.msk', el).forEach(x => io.observe(x)); Rel.sub(n, s || 1);
    if (s) { const q = $1(`#m-${n}-${s}`), ke = () => q?.scrollIntoView({ block: 'start' }); ke(); setTimeout(ke, 80); }
  }
  const tb = n => { const d = MD.done().includes(n), b = $1('#msl'); b.textContent = d ? `Bab ${n} sudah selesai` : `Tandai Bab ${n} selesai`; b.setAttribute('aria-pressed', d); };
  function ujian(k) {
    const u = UJIAN.find(x => x[2].toLowerCase() === k) || UJIAN[0], c = l => l.map(x => `<button data-go="${x[1]}">${x[0]}</button>`).join(''), a = u[2] === 'UTS' ? [1, 7] : [8, 14];
    $1('#isiuji').innerHTML = `<header class="mkp"><p>Minggu ${u[1]}</p><h2>Ujian ${u[2] === 'UTS' ? 'Tengah' : 'Akhir'} Semester</h2><p class="lead">Bahannya ${u[3]}.</p></header><div class="mtp"><section><h3>Mengulang teori</h3><p>Baca lagi rangkuman setiap bab, lalu uji ingatan Anda.</p><div class="mch">${c(u[4])}</div></section><section><h3>Mengulang praktik</h3><p>Ulangi keterampilannya di laboratorium sampai lancar.</p><div class="mch">${c(u[5])}</div></section></div>
    <h3 class="mlj">Rangkuman ${u[3].toLowerCase().replace('bab', 'Bab')}</h3>${MODUL.filter(m => m[0] >= a[0] && m[0] <= a[1]).map(m => `<details class="isb"><summary>Bab ${m[0]}. ${m[2]}</summary><ul class="mli">${MATERI[m[0]].ringkas.map(x => `<li>${isi(x)}</li>`).join('')}</ul><p><a href="#bab-${m[0]}">Baca lengkapnya</a></p></details>`).join('')}`;
  }
  // Menandai posisi di sidebar dan tombol sebelum serta sesudah.
  function tandai(h, p) {
    const n = p === 'bab' ? aktif : 0; Rel.tandai(n ? 'bab-' + n : h, n);
    const L = $1('#lanjut'), t = (a, l, c) => a ? `<a class="${c}" href="#${a[0]}"><small>${l}</small><b>${a[1]}</b></a>` : '<span></span>', b = i => i >= 1 && i <= 14 ? ['bab-' + i, `Bab ${i}. ${judul(i)}`] : null, uj = e => ['ujian-' + e[2].toLowerCase(), `${e[2]} minggu ${e[1]}`]; let s, z;
    if (n) { const e = UJIAN.find(x => x[0] === n), f = UJIAN.find(x => x[0] === n - 1); s = f ? uj(f) : b(n - 1) || ['peta', 'Peta belajar']; z = e ? uj(e) : b(n + 1); } else if (p === 'ujian') { const e = UJIAN.find(x => h.endsWith(x[2].toLowerCase())); s = b(e[0]); z = b(e[0] + 1); } else if (p === 'peta') z = b(terakhir || store.get('terakhir', [1])[0]); else s = b(terakhir || store.get('terakhir', [1])[0]);
    L.hidden = !s && !z; L.innerHTML = t(s, n || p === 'ujian' ? 'Sebelumnya' : 'Kembali membaca', 'sb') + t(z, n || p === 'ujian' ? 'Berikutnya' : terakhir ? 'Lanjutkan membaca' : 'Mulai membaca', 'sd2');
  }
  return { bab, ujian, tandai, cite, daftarSub, GMB: n => GMB[n - 1].split(' ').map(x => 'p-' + x), nav: () => Rel.nav(LOGO, () => MD.done(), n => GMB[n - 1].split(' ').map(x => 'p-' + x)), get aktif() { return aktif; } };
})();

/* ---------- Peta belajar ---------- */
let done = store.get('done', []); const BK = new Set(['m0']);
function map() {
  $1('#pbar').style.width = done.length / 14 * 100 + '%'; $1('#ptxt').textContent = `${done.length} dari 14 bab selesai`; const lp = (k, on) => `aria-expanded="${on}" data-lip="${k}"`, W = ['#3e87b3', '#8a6a2f', '#2a7a50', '#7a4a9a'], IM = ['ikan', 'mesin', 'rongga', 'koin'];
  $1('#map').innerHTML = SECT.map(([n, s, a, b], k) => { const B = MODUL.filter(m => m[0] >= a && m[0] <= b), on = BK.has('m' + k); return `<div class="mdl" style="--c:${W[k]}"><button class="lpt" ${lp('m' + k, on)}><i class="pt"><img src="${Plus.ik(IM[k])}" alt=""></i><span><b>Modul ${'ABCD'[k]}. ${n}</b><small>${s}</small></span><em>${B.filter(m => done.includes(m[0])).length} dari ${B.length} bab</em></button><div class="lipat${on ? ' bk' : ''}"><div><div class="dlm"><section class="tjn"><h3>Tujuan modul</h3>${Sisi.daftarSub([...new Set(B.map(m => MATERI[m[0]].sub))])}</section><ol class="path">${B.map(m => { const d = done.includes(m[0]), o = BK.has('b' + m[0]), u = UJIAN.find(x => x[0] === m[0]); return `<li id="b-${m[0]}" class="${d ? 'done' : ''}"><button class="no" data-m="${m[0]}" aria-pressed="${d}" aria-label="Tandai Bab ${m[0]} ${d ? 'belum selesai' : 'selesai'}">${d ? '✓' : m[0]}</button><button class="bj lpt" ${lp('b' + m[0], o)}><span><h3>${m[2]}</h3><small>Bab ${m[0]}, minggu ${m[1]}</small></span></button><div class="lipat${o ? ' bk' : ''}"><div><p>${m[3]}</p><div class="row"><button class="chip pri" data-go="bab-${m[0]}">Baca materi</button>${m[5].map(x => `<button class="chip" data-go="${x[1]}">${x[0]}</button>`).join('')}</div></div></div></li>${u ? `<li class="uji"><span class="no">${u[2]}</span><h3>Ujian ${u[2] === 'UTS' ? 'Tengah' : 'Akhir'} Semester</h3><small>Minggu ${u[1]}, ${u[3]}</small><div class="row"><button class="chip" data-go="ujian-${u[2].toLowerCase()}">Buka bahan mengulang</button></div></li>` : ''}`; }).join('')}</ol></div></div></div></div>`; }).join('');
}
$1('#map').addEventListener('click', e => { const l = e.target.closest('.lpt'); if (l) { const k = l.dataset.lip, on = !BK.has(k); on ? BK.add(k) : BK.delete(k); l.setAttribute('aria-expanded', on); l.nextElementSibling.classList.toggle('bk', on); return; } const b = e.target.closest('button.no'); if (!b) return; MD.selesai(+b.dataset.m); Rel.kemajuan(); $1(`.no[data-m="${b.dataset.m}"]`).focus(); });

/* ---------- Glosarium ---------- */
function kamus(t = '') { const c = t.trim().toLowerCase(), L = [...GLOS].sort((a, b) => a[0].localeCompare(b[0], 'id')).filter(g => !c || polos(g[0] + ' ' + g[1]).toLowerCase().includes(c)), H = [...new Set(L.map(g => g[0][0].toUpperCase()))]; $1('#glo').innerHTML = H.map(h => `<section><h3>${h}</h3><dl>${L.filter(g => g[0][0].toUpperCase() === h).map(g => `<div><dt>${g[0]}</dt><dd>${g[1]}${g[2] ? Sisi.cite(g[2]) : ''}</dd></div>`).join('')}</dl></section>`).join('') || '<p>Istilah tidak ditemukan. Coba kata lain.</p>'; }
$1('#q').oninput = e => kamus(e.target.value); kamus();

/* ---------- Kartu hafalan ---------- */
let pile = []; const acak = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function muka() { const c = $1('#card'), k = pile[0]; c.classList.remove('b'); $1('#ctxt').textContent = `${GLOS.length - pile.length} dari ${GLOS.length} hafal`; $1('#cno').disabled = $1('#cyes').disabled = !k; $1('#card .front').innerHTML = k ? `<strong>${k[0]}</strong><small>Apa artinya?</small>` : '<strong>Semua hafal</strong><small>Tekan Ulang dari awal untuk mengocok lagi.</small>'; $1('#card .back').innerHTML = k ? `<span style="all:unset">${k[1]}</span>` : ''; $1('#card .back').setAttribute('aria-hidden', true); $1('#card .front').removeAttribute('aria-hidden'); }
$1('#card').onclick = () => { if (!pile[0]) return; const b = $1('#card').classList.toggle('b'); $1('#card .back').setAttribute('aria-hidden', !b); $1('#card .front').setAttribute('aria-hidden', b); };
$1('#cyes').onclick = () => { pile.shift(); muka(); }; $1('#cno').onclick = () => { const k = pile.shift(); pile.splice(Math.min(pile.length, 4), 0, k); muka(); }; $1('#reset').onclick = () => { pile = acak(GLOS); muka(); }; $1('#reset').click();

/* ---------- Pustaka ---------- */
$1('#refs').innerHTML = Object.entries(REF).map(([k, v]) => `<li id="r-${k}">${v[0]}${v[1] ? ` <a href="${v[1]}" target="_blank" rel="noopener">Buka sumber</a>` : ''}</li>`).join('');

/* ---------- Berpindah halaman ---------- */
let page = '';
function go(h, push = true) {
  const lb = /^lab-(\w+)$/.exec(h || ''); if (lb) { Baca.tutup(); location.href = 'lab.html#' + lb[1]; return; }
  const bb = /^bab-(\d+)(?:-(\d+))?$/.exec(h || ''), uj = /^ujian-(uts|uas)$/.exec(h || ''), p = bb ? 'bab' : uj ? 'ujian' : ['kartu', 'glosarium', 'pustaka'].includes(h) ? h : 'peta'; if (p === 'peta') h = 'peta';
  if (push && location.hash !== '#' + h) { try { history.pushState(null, '', '#' + h); } catch {} } const was = page; page = p; Baca.pindah(p, bb ? +bb[1] : 0);
  $n('main>section').forEach(s => s.classList.toggle('on', s.id === 's-' + p)); if (was !== p || p === 'bab') scrollTo(0, 0);
  if (bb) { Sisi.bab(+bb[1], +bb[2] || 0); BK.add('m' + SECT.findIndex(q => +bb[1] >= q[2] && +bb[1] <= q[3])); } if (uj) Sisi.ujian(uj[1]); if (p === 'peta') map(); Sisi.tandai(h, p);
  document.title = (bb ? `Bab ${Sisi.aktif}. ${MODUL[Sisi.aktif - 1][2]}` : { ujian: 'Ujian', kartu: 'Kartu hafalan', glosarium: 'Glosarium', pustaka: 'Referensi', peta: 'Peta belajar' }[p]) + ' | Pakan Buatan';
}
window.MD = { go, done: () => done, selesai(n) { done = done.includes(n) ? done.filter(x => x !== n) : [...done, n]; store.set('done', done); map(); } };
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'), a = e.target.closest('a[href^="#"]'); if (g) go(g.dataset.go); else if (a) { e.preventDefault(); const r = a.dataset.ref; if (a.dataset.podcast !== undefined) return; go(a.getAttribute('href').slice(1)); if (r) { const li = $1('#r-' + r); li.scrollIntoView({ block: 'center' }); li.style.background = '#e3eff6'; } } });
addEventListener('popstate', () => go(location.hash.slice(1), false));
$1('#sapa').onclick = () => { const a = Ucap.audio; if (!a.paused) return a.pause(); Baca.jeda(); a.src = 'materi/suara/sapa.mp3'; a.play().catch(() => {}); };
$1('#cr2').onclick = () => $1('#sisi [data-cr]').click();
if (document.fullscreenEnabled) { const f = $1('#full'); f.hidden = false; f.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => { f.hidden = true; }); }
$1('#keluar-mk').onclick = () => { try { localStorage.removeItem('ikn2207-masuk'); } catch {} location.href = './'; };
Sisi.nav(); go(location.hash.slice(1), false);
