// Halaman bab, peta belajar, glosarium, kartu hafalan, referensi, dan perpindahan halaman.
const $1 = (s, r = document) => r.querySelector(s), $n = (s, r = document) => [...r.querySelectorAll(s)];
const Sisi = (() => {
  const RK = Object.keys(REF), GMB = ['ikan pelet piring', 'larva ikan pelet', 'remah pelet larva', 'tepung jagung remah', 'rendam rongga jam', 'silinder jagung tepung', 'grinder mixer ekstruder', 'pelleter dryer cooler', 'ikan piring larva', 'koin rak ikan'];
  const cite = k => `<sup><a href="#pustaka" data-ref="${k}" aria-label="Pustaka nomor ${RK.indexOf(k) + 1}">${RK.indexOf(k) + 1}</a></sup>`, isi = t => t.replace(/\s?\[([a-z]+\d*[a-z]?)\]/g, (m, k) => REF[k] ? cite(k) : m);
  const mod = n => SECT.findIndex(s => n >= s[2] && n <= s[3]), judul = n => MODUL[n - 1][2];
  const G = d => `<svg class="gl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  let aktif = 0, terakhir = 0, io;
  const alat = k => Plus.NAV.lab.flatMap(g => g[1]).find(a => a[0] === k);
  const anim = ([f, j, p, c, d, g]) => `<figure class="mgb anm" data-adegan="${f}"><figcaption><b>${j}</b></figcaption><div class="agi" role="img" aria-label="Animasi 3D: ${polos(j).replace(/"/g, '')}"><img src="materi/img/${f}.webp" width="${d[0]}" height="${d[1]}" loading="lazy" alt=""><canvas></canvas>${p.map((q, i) => `<i style="left:${q[0]}%;top:${q[1]}%" aria-hidden="true">${i + 1}</i>`).join('')}</div><div class="akd"><p class="abc"></p>${g ? `<label>${g.n}<output>${g.v}${g.s}</output><input type="range" min="${g.a}" max="${g.b}" value="${g.v}"></label>` : ''}<div class="atm"><button type="button" class="jdt">Jeda</button><button type="button" class="aus">Ulangi</button><small>Geser gambar untuk memutar</small></div></div><ol class="apg">${p.map(q => `<li><button type="button" aria-pressed="false">${isi(q[2])}</button></li>`).join('')}</ol>${c ? `<p class="act">${isi(c)}</p>` : ''}</figure>`;
  const mesin = ([id, j, az, el, f]) => { const B = BAGIAN[id], I = f ? f.split(',').map(Number) : B.map((x, i) => i); return `<figure class="mgb anm mes" data-mesin="${id}" data-sudut="${az},${el}" data-fokus="${f}"><figcaption><b>${j}</b></figcaption><div class="agi" role="img" aria-label="Mesin 3D: ${polos(j)}"><img src="materi/img/m-${id}.webp" width="1280" height="720" loading="lazy" alt="">${I.map((b, i) => `<i data-b="${b}" aria-hidden="true">${i + 1}</i>`).join('')}</div><div class="akd"><div class="atm"><button type="button" aria-pressed="true">Bagian dalam</button><button type="button" aria-pressed="false">Uraikan</button><button type="button">Jeda</button><small>Geser untuk memutar. Tekan nama bagian untuk mendekat.</small></div></div><ol class="apg">${I.map(b => `<li><button type="button" aria-pressed="false"><b>${B[b][0]}</b> ${B[b][1]}</button></li>`).join('')}</ol></figure>`; };
  const blok = b => {
    if (b.h) return `<h4>${b.h}</h4>`;
    if (b.m) return mesin(b.m);
    if (typeof b === 'string') return `<p>${isi(b)}</p>`;
    if (b.v) return anim(b.v);
    if (b.l || b.u) { const t = b.u ? 'ol' : 'ul'; return `<${t} class="mli">${(b.l || b.u).map(x => `<li>${isi(x)}</li>`).join('')}</${t}>`; }
    if (b.t) { const [h, ...r] = b.t; return `<figure class="mtb"><div class="gulir" tabindex="0" role="region" aria-label="Tabel ${h[0]}"><table class="kv tb"><tr>${h.map(x => `<th>${isi(x)}</th>`).join('')}</tr>${r.map(q => `<tr>${q.map(x => `<td>${isi(x)}</td>`).join('')}</tr>`).join('')}</table></div>${b.k || b.r ? `<figcaption>${isi(b.k || '')}${b.r ? ` Sumber${cite(b.r)}` : ''}</figcaption>` : ''}</figure>`; }
    if (b.n) return `<div class="mis"><b>${b.n[0]}</b><p>${isi(b.n[1])}</p></div>`;
    if (b.c) return `<div class="mhi"><b>${b.c[0]}</b><ol>${b.c[1].map(x => `<li>${isi(x)}</li>`).join('')}</ol></div>`;
    if (b.d) return `<details class="pdl"><summary>${b.d[0]}</summary>${b.d[1].map(blok).join('')}</details>`;
    if (b.a) { const a = alat('lab-' + b.a[1].split('@')[0]); return `<button class="mkg" data-go="lab-${b.a[1]}"><img src="${Plus.ik(a[3])}" alt=""><span><small>Simulasi</small><b>${b.a[0]}</b></span>${G('<path d="M5 12h14M13 6l6 6-6 6"/>')}</button>`; }
    return '';
  };
  const daftarSub = l => `<ol class="tjl" aria-label="Sub-CPMK">${l.map(z => `<li><b>Sub-CPMK ${z}</b><span>${SUB[z]}</span></li>`).join('')}</ol>`;
  function bab(n, s) {
    n = Math.min(MODUL.length, Math.max(1, n)); const M = MATERI[n], m = MODUL[n - 1], el = $1('#isibab'), i = mod(n);
    if (aktif !== n || !el.innerHTML) {
      el.innerHTML = `<header class="mkp pita"><p class="pk0">CPMK ${i + 1}. ${SECT[i][0]}, minggu ${M.minggu}</p><h2>Bab ${n}. ${m[2]}</h2><p class="lead">${isi(M.intro)}</p><div class="pda"><button class="vdg">${G('<path d="M8 5.500v13l11-6.500z"/>')}<span>Dengarkan bab ini</span></button><button class="pcb" data-podcast="${n}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13.500" width="4.500" height="7" rx="1.800"/><rect x="16.500" y="13.500" width="4.500" height="7" rx="1.800"/></svg>Mode podcast</button><small>${M.waktu} menit membaca</small></div><div class="pgm" aria-hidden="true">${GMB[n - 1].split(' ').map(o => `<img src="${Plus.ik(o)}" alt="">`).join('')}</div></header>
      <section class="tjn" aria-labelledby="tjn-${n}"><h3 id="tjn-${n}">Tujuan belajar</h3><p class="tuj">${m[3]}</p>${daftarSub(M.sub)}</section>
      <details class="isb"><summary>Isi bab ini</summary><ol>${M.s.map((x, j) => `${x[2] ? `<li class="igb">${x[2].h}. ${x[2].n}</li>` : ''}<li value="${j + 1}"><a href="#bab-${n}-${j + 1}">${x[0]}</a></li>`).join('')}</ol></details>
      ${M.s.map((x, j) => `${x[2] ? `<div class="mbg" id="g-${n}-${x[2].h}"><small>Bagian ${x[2].h}</small><h3>${x[2].n}</h3>${x[2].p ? `<p>${x[2].p}</p>` : ''}</div>` : ''}<section class="msk" id="m-${n}-${j + 1}" data-s="${j + 1}"><h3><i>${n}.${j + 1}</i>${x[0]}</h3>${x[1].map(blok).join('')}</section>`).join('')}
      <div class="mtp"><section><h3>Rangkuman</h3><ul class="mli">${M.ringkas.map(x => `<li>${isi(x)}</li>`).join('')}</ul></section></div>
      <h3 class="mlj">Simulasi terkait</h3><div class="mch">${m[5].map(x => `<button data-go="${x[1]}"><img src="${Plus.ik(alat(x[1])[3])}" alt="">${x[0]}</button>`).join('')}</div>
      <button class="pri msl" id="msl"></button><p class="kecil">Kemajuan belajar Anda tersimpan di perangkat ini.</p>`;
      $1('#msl').onclick = () => { MD.selesai(n); tb(n); Rel.kemajuan(); };
      if (window.THREE) { $n('[data-adegan]', el).forEach(Peraga.pasang); $n('[data-mesin]', el).forEach(Mesin.pasang); }
    }
    aktif = terakhir = n; tb(n); Kuis.kartu(n); io?.disconnect(); io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) Rel.sub(aktif, e.target.dataset.s); }), { rootMargin: '-12% 0px -70% 0px' }); $n('.msk', el).forEach(x => io.observe(x)); Rel.sub(n, s || 1);
    if (s) { const q = $1(`#m-${n}-${s}`), ke = () => q?.scrollIntoView({ block: 'start' }); ke(); setTimeout(ke, 80); }
  }
  const tb = n => { const d = MD.done().includes(n), b = $1('#msl'); b.textContent = d ? `Bab ${n} sudah selesai` : `Tandai Bab ${n} selesai`; b.setAttribute('aria-pressed', d); };
  function ujian(k) {
    const u = UJIAN.find(x => x[2].toLowerCase() === k) || UJIAN[0], a = u[2] === 'UTS' ? [1, UJIAN[0][0]] : [UJIAN[0][0] + 1, MODUL.length];
$1('#isiuji').innerHTML = `<header class="mkp"><h2>Rangkuman untuk ${u[2]}</h2><p class="lead">${u[3]}. Baca ringkasannya, lalu buka bab yang masih terasa asing.</p></header>${MODUL.filter(m => m[0] >= a[0] && m[0] <= a[1]).map(m => `<details class="isb"><summary>Bab ${m[0]}. ${m[2]}</summary><ul class="mli">${MATERI[m[0]].ringkas.map(x => `<li>${isi(x)}</li>`).join('')}</ul><p><a href="#bab-${m[0]}">Baca lengkapnya</a></p></details>`).join('')}`;
  }
  // Menandai posisi di sidebar dan tombol sebelum serta sesudah.
  function tandai(h, p) {
    const n = p === 'bab' ? aktif : 0; Rel.tandai(n ? 'bab-' + n : h, n);
    const L = $1('#lanjut'), t = (a, l, c) => a ? `<a class="${c}" href="#${a[0]}"><small>${l}</small><b>${a[1]}</b></a>` : '<span></span>', b = i => i >= 1 && i <= MODUL.length ? ['bab-' + i, `Bab ${i}. ${judul(i)}`] : null, uj = e => ['ujian-' + e[2].toLowerCase(), `Rangkuman untuk ${e[2]}`]; let s, z;
    if (n) { const e = UJIAN.find(x => x[0] === n), f = UJIAN.find(x => x[0] === n - 1); s = f ? uj(f) : b(n - 1) || ['peta', 'Peta belajar']; z = e ? uj(e) : b(n + 1); } else if (p === 'ujian') { const e = UJIAN.find(x => h.endsWith(x[2].toLowerCase())); s = b(e[0]); z = b(e[0] + 1); } else if (p === 'peta') z = b(terakhir || store.get('terakhir', [1])[0]); else s = b(terakhir || store.get('terakhir', [1])[0]);
    L.hidden = !s && !z; L.innerHTML = t(s, n || p === 'ujian' ? 'Sebelumnya' : 'Kembali membaca', 'sb') + t(z, n || p === 'ujian' ? 'Berikutnya' : terakhir ? 'Lanjutkan membaca' : 'Mulai membaca', 'sd2');
  }
  return { sumber() {}, bab, ujian, tandai, cite, daftarSub, GMB: n => GMB[n - 1].split(' ').map(x => 'p-' + x), nav: () => Rel.nav(LOGO, () => MD.done(), n => GMB[n - 1].split(' ').map(x => 'p-' + x)), get aktif() { return aktif; } };
})();

/* ---------- Peta belajar ---------- */
let done = store.get('done', []); const BK = new Set(['m0']);
function map() {
  $1('#pbar').style.width = done.length / MODUL.length * 100 + '%'; $1('#ptxt').textContent = `${done.length} dari ${MODUL.length} bab selesai`; const lp = (k, on) => `aria-expanded="${on}" data-lip="${k}"`, W = ['#3e87b3', '#2a7a50', '#8a6a2f', '#a34b28', '#7a4a9a'], IM = ['pelet', 'ikan', 'jagung', 'mixer', 'koin'];
  $1('#map').innerHTML = SECT.map(([n, s, a, b], k) => { const B = MODUL.filter(m => m[0] >= a && m[0] <= b), on = BK.has('m' + k); return `<div class="mdl" style="--c:${W[k]}"><button class="lpt" ${lp('m' + k, on)}><i class="pt"><img src="${Plus.ik(IM[k])}" alt=""></i><span><b>CPMK ${k + 1}. ${n}</b><small>${a === b ? 'Bab ' + a : `Bab ${a} sampai ${b}`}</small></span><em>${B.filter(m => done.includes(m[0])).length} dari ${B.length} bab</em></button><div class="lipat${on ? ' bk' : ''}"><div><div class="dlm"><section class="tjn"><p>${CPMK[k + 1]}</p>${Sisi.daftarSub([...new Set(B.flatMap(m => MATERI[m[0]].sub))].sort())}</section><ol class="path">${B.map(m => { const d = done.includes(m[0]), o = BK.has('b' + m[0]), u = UJIAN.find(x => x[0] === m[0]); return `<li id="b-${m[0]}" class="${d ? 'done' : ''}"><button class="no" data-m="${m[0]}" aria-pressed="${d}" aria-label="Tandai Bab ${m[0]} ${d ? 'belum selesai' : 'selesai'}">${d ? '✓' : m[0]}</button><button class="bj lpt" ${lp('b' + m[0], o)}><span><h3>${m[2]}</h3><small>Bab ${m[0]}, minggu ${MATERI[m[0]].minggu}, Sub-CPMK ${MATERI[m[0]].sub.join(' dan ')}</small></span></button><div class="lipat${o ? ' bk' : ''}"><div><p>${m[3]}</p><div class="row"><button class="chip pri" data-go="bab-${m[0]}">Baca materi</button>${m[5].map(x => `<button class="chip" data-go="${x[1]}">${x[0]}</button>`).join('')}</div></div></div></li>${u ? `<li class="uji"><span class="no">${u[2]}</span><h3>Rangkuman untuk ${u[2]}</h3><small>${u[3]}</small><div class="row"><button class="chip" data-go="ujian-${u[2].toLowerCase()}">Buka rangkuman</button></div></li>` : ''}`; }).join('')}</ol></div></div></div></div>`; }).join('');
}
$1('#map').addEventListener('click', e => { const l = e.target.closest('.lpt'); if (l) { const k = l.dataset.lip, on = !BK.has(k); on ? BK.add(k) : BK.delete(k); l.setAttribute('aria-expanded', on); l.nextElementSibling.classList.toggle('bk', on); return; } const b = e.target.closest('button.no'); if (!b) return; MD.selesai(+b.dataset.m); Rel.kemajuan(); $1(`.no[data-m="${b.dataset.m}"]`).focus(); });

/* app.rujuk */
/* ---------- Kartu hafalan ---------- */
let pile = [], total = 0; const acak = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
$1('#deck').innerHTML = '<option value="0">Semua istilah</option>' + MODUL.map(m => `<option value="${m[0]}">Bab ${m[0]}. ${m[2]}</option>`).join('');
function bagi() { const n = +$1('#deck').value; pile = acak(n ? Istilah.untuk(n) : GLOS); total = pile.length; muka(); }
function muka() {
  const c = $1('#card'), k = pile[0]; c.style.transition = 'none'; c.classList.remove('b'); void c.offsetWidth; c.style.transition = ''; $1('#ctxt').textContent = `${total - pile.length} dari ${total} hafal`; $1('#cno').disabled = $1('#cyes').disabled = !k;
  $1('.flip').style.setProperty('--field', ['#d8ecc2', '#cfe9ea', '#f3e3bd', '#dfe3f6'][k ? k[0].length % 4 : 1]); $1('#card .front').innerHTML = k ? `<strong>${k[0]}</strong><small>Apa artinya?</small>` : '<strong>Semua hafal</strong><small>Tahan tombol ulang untuk mengocok lagi.</small>'; $1('#card .back').innerHTML = k ? `<span style="all:unset">${k[1]}</span>` : ''; $1('#card .back').setAttribute('aria-hidden', true); $1('#card .front').removeAttribute('aria-hidden');
}
$1('#card').onclick = () => { if (!pile[0]) return; const b = $1('#card').classList.toggle('b'); $1('#card .back').setAttribute('aria-hidden', !b); $1('#card .front').setAttribute('aria-hidden', b); };
$1('#cyes').onclick = () => { pile.shift(); muka(); }; $1('#cno').onclick = () => { const k = pile.shift(); pile.splice(Math.min(pile.length, 4), 0, k); muka(); }; $1('#deck').onchange = bagi; Gaya.tahan($1('#reset'), bagi);

/* ---------- Referensi ---------- */
const Fao = (() => {
  const RK = Object.keys(REF), G = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`, TUTUP = G('<path d="M6 6l12 12M18 6L6 18"/>'), LUAR = G('<path d="M14 5h5v5M19 5l-8 8M11 6H5v13h13v-6"/>'), laman = u => { try { return new URL(u).hostname.replace('www.', ''); } catch { return ''; } }; let K;
  function kartu(k) {
    if (!REF[k]) return; if (!K) { K = document.createElement('dialog'); K.id = 'ksum'; document.body.append(K); K.addEventListener('click', e => { if (e.target === K || e.target.closest('[data-t]')) K.close(); }); }
    const u = REF[k][1], h = laman(u); K.setAttribute('aria-label', 'Sumber'); K.innerHTML = `<button data-t aria-label="Tutup">${TUTUP}</button><p class="kno">Sumber nomor ${RK.indexOf(k) + 1}</p><h3>${REF[k][0]}</h3><div class="row">${u ? `<a class="tb2 pri" href="${u}" target="_blank" rel="noopener">${LUAR}${h === 'doi.org' ? 'Buka artikel' : 'Buka di ' + h}</a>` : ''}<button data-t data-go="pustaka">Lihat semua referensi</button></div>`; K.showModal();
  }
  document.addEventListener('click', e => { const a = e.target.closest('a[data-ref]'); if (a) { e.preventDefault(); e.stopPropagation(); kartu(a.dataset.ref); } }, true);
  const W = ['#12808a', '#0e5c8a', '#148068', '#0c5468', '#3c8442', '#1789a0', '#0e4f7c', '#54802a'];
  // Sampul bergaya jilid buku. Gambarnya buatan sendiri, bukan sampul asli penerbit.
  const jilid = o => `<span class="jilid" style="--w:${o.w}"><span class="jk">${o.kode}</span><strong>${o.judul}</strong><img src="${Plus.ik(o.img)}" alt="" loading="lazy"><span class="jp">${o.oleh}</span></span>`;
  const rapikan = k => { const t = polos(REF[k][0]), y = (t.match(/\b(19|20)\d\d\b/g) || [''])[0], m = /^(.*?)\.?\s\(?(?:19|20)\d\d\)?\.\s(.*)$/.exec(t); return { k, y, oleh: m ? m[1].split(',')[0].replace(/ dkk$/, '') + (/,| dkk/.test(m[1]) ? ' dkk.' : '') : '', judul: (m ? m[2] : t).split(/\.\s/)[0], sisa: (m ? m[2] : '').split(/\.\s/)[1] || '' }; };
  function rak() {
    const jn = k => /^fn/.test(k) ? 0 : /^nrc|^lov|^par|^fao/.test(k) ? 1 : /sni|SNI|Kementerian|KKP|Peraturan|Permen|Codex|BSN/.test(REF[k][0]) ? 2 : 3, L = [[], [], [], []]; RK.forEach(k => L[jn(k)].push(k));
    const baris = k => { const r = rapikan(k); return `<a href="${REF[k][1] || '#pustaka'}" data-ref="${k}"><b>${r.judul}</b><span>${[r.oleh, r.sisa.replace(/[.,;].*$/, ''), r.y].filter(Boolean).join(', ')}</span></a>`; };
    const topik = [['Kebutuhan nutrisi ikan', 'bab-2', 'ikan'], ['Nutrien dan aditif', 'bab-2-9', 'larva'], ['Bahan baku', 'bab-4', 'jagung'], ['Formulasi', 'bab-6', 'silinder'], ['Tahapan dan mesin', 'bab-7', 'ekstruder'], ['Evaluasi biologis', 'bab-10', 'rak']];
    $1('#rakp').innerHTML = `<div class="acu"><button class="acs" data-sumber="${L[0][0]}" aria-label="Lihat sumber Fish Nutrition">${jilid({ w: '#0e4f7c', kode: 'Edisi 4, 2021', judul: 'Fish Nutrition', img: 'ikan', oleh: 'Hardy dan Kaushik' })}</button><div class="act"><p>Buku acuan utama</p><h3>Fish Nutrition</h3><p>Hardy dan Kaushik, edisi keempat, Academic Press, 2021. Berbahasa Inggris. Isinya diringkas di buku ini dengan kalimat sendiri.</p></div><div class="row"><button class="neon" data-sumber="${L[0][0]}">Lihat sumber</button><button class="acc2" data-go="bab-2">Baca ringkasannya</button></div></div>
      <h3 class="ach">Langsung ke topiknya</h3><div class="acb">${topik.map(t => `<button data-go="${t[1]}"><img src="${Plus.ik(t[2])}" alt=""><b>${t[0]}</b></button>`).join('')}</div>
      <h3 class="ach">Semua sumber</h3><div class="acl">${['Bab di dalam Fish Nutrition', 'Buku teks lain', 'Standar dan aturan', 'Artikel dan laporan'].map((n, i) => L[i].length ? `<details><summary><b>${n}</b><span>${L[i].length}</span></summary><div>${L[i].map(baris).join('')}</div></details>` : '').join('')}</div>`;
    $n('[data-sumber]').forEach(b => b.onclick = () => kartu(b.dataset.sumber));
  }
  return { kartu, rak };
})();
Fao.rak(); Istilah.pasang(); bagi();
$1('#refs').innerHTML = Object.entries(REF).map(([k, v]) => `<li id="r-${k}">${v[0]}${v[1] ? ` <a href="${v[1]}" target="_blank" rel="noopener">Buka sumber</a>` : ''}</li>`).join('');

/* ---------- Panggung Varuna di halaman depan ---------- */
function panggung() {
  const el = $1('#panggung'), g = Guru.g(Baca.jenis); el.style.setProperty('--kc', g.w); el.innerHTML = `<div class="pg gft" style="--gw:${g.w}"><img src="${Guru.badan(g.id)}" alt="${g.nama}, pemandu buku ini"></div><div class="pgt"><div class="hn"><b>${g.nama}</b><i lang="en">${g.gelar}</i><span>Pemandu suara buku ini.</span></div><div class="hal2"><button class="hb" id="sapa" aria-label="Dengar sapaan ${g.nama}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10z"/><path d="M17 9q2 3 0 6M19.500 6.500q4 5.500 0 11"/></svg></button></div></div><div class="hs" role="group" aria-label="Pilih guru">${[g, ...Guru.D.filter(x => x.id !== g.id).slice(0, 3)].map(x => `<button data-pilih-guru aria-pressed="${x.id === g.id}" aria-label="${x.id === g.id ? `Guru ${x.nama}, lihat semua guru` : `Lihat guru ${x.nama}`}" style="--c:${x.w}" class="${Guru.siap(x.id) ? '' : 'belum'}"><img src="${Guru.wajah(x.id)}" alt=""><span>${x.nama}</span></button>`).join('')}</div>`;
  const pg = $1('.pg', el), hidup = () => { if (!$1('#pguru[open]')) Hero.guru(pg, g.id); }; hidup(); $1('#sapa').onclick = () => { const a = Ucap.audio; if (!a.paused) return a.pause(); Baca.jeda(); Hero.ulang(); Ucap.sapa(g.id); };
}
document.addEventListener('close', e => { if (e.target.id === 'pguru' && page === 'peta') panggung(); }, true);

/* ---------- Berpindah halaman ---------- */
let page = '';
function go(h, push = true) {
  const lb = /^lab-(\w+)(@[\w-]+)?$/.exec(h || ''); if (lb) { Baca.tutup(); location.href = alamat(h); return; }
  const bb = /^bab-(\d+)(?:-(\d+))?$/.exec(h || ''), uj = /^ujian-(uts|uas)$/.exec(h || ''), p = bb ? 'bab' : uj ? 'ujian' : ['kartu', 'glosarium', 'pustaka'].includes(h) ? h : 'peta'; if (p === 'peta') h = 'peta';
  if (push && location.hash !== '#' + h) { try { history.pushState(null, '', '#' + h); } catch {} } const was = page; page = p; Baca.pindah(p, bb ? +bb[1] : 0);
  $n('main>section').forEach(s => s.classList.toggle('on', s.id === 's-' + p)); if (was !== p || p === 'bab') scrollTo(0, 0); document.documentElement.style.overflow = '';
  if (bb) { Sisi.bab(+bb[1], +bb[2] || 0); BK.add('m' + SECT.findIndex(q => +bb[1] >= q[2] && +bb[1] <= q[3])); } if (uj) Sisi.ujian(uj[1]); if (p === 'peta') { map(); panggung(); } Sisi.tandai(h, p); Gaya.halaman(h, p);
  document.title = (bb ? `Bab ${Sisi.aktif}. ${MODUL[Sisi.aktif - 1][2]}` : { ujian: 'Rangkuman', kartu: 'Kartu hafalan', glosarium: 'Glosarium', pustaka: 'Referensi', peta: 'Peta belajar' }[p]) + ' | Pakan Buatan';
}
window.MD = { go, page: () => page, done: () => done, pulih(l) { done = l; }, selesai(n) { done = done.includes(n) ? done.filter(x => x !== n) : [...done, n]; store.set('done', done); map(); } };
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'), a = e.target.closest('a[href^="#"]'); if (g) go(g.dataset.go); else if (a) { e.preventDefault(); const r = a.dataset.ref; if (a.dataset.podcast !== undefined || 'pilihGuru' in a.dataset) return; go(a.getAttribute('href').slice(1)); if (r) { const li = $1('#r-' + r); li.scrollIntoView({ block: 'center' }); li.style.background = '#e3eff6'; } } });
addEventListener('popstate', () => go(location.hash.slice(1), false));
if (document.fullscreenEnabled) { const f = $1('#full'); f.hidden = false; f.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => { f.hidden = true; }); }
$1('#keluar-mk').onclick = () => { try { localStorage.removeItem('ikn2207-masuk'); } catch {} location.href = './'; };
Sisi.nav(); Gaya.mulai(); go(location.hash.slice(1), false);
