// Halaman materi IKN2207: sidebar, pembaca, dan podcast memakai komponen modul Pakan Alami.
const $1 = (s, r = document) => r.querySelector(s), $n = (s, r = document) => [...r.querySelectorAll(s)];
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('pb-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('pb-' + k, JSON.stringify(v)); } catch {} } };
const LOGO = '<img src="ventagon.webp" alt="">';
// Penghubung kecil supaya komponen Pakan Alami bisa dipakai apa adanya.
const Lab = { berkas: k => 'materi/img/' + k.split('/').pop() }, Ikon = { svg: () => '' };
const Akses = { url: '', sah: () => true, buka: f => f?.(), dibaca() {}, didengar() {}, ditandai() {} };
const AKSES = { url: '' }, Hero = { diam() {} };
Lab.berkas = k => /^suara\//.test(k) ? 'materi/suara/' + k.slice(6).replace('-varuna.webm', '.mp3') : 'materi/img/' + k.split('/').pop();
const Guru = { SIAP: ['varuna'], siap: id => id === 'varuna', g: id => id === 'varuna' ? { id, nama: 'Varuna' } : null, pita: id => id, wajah: () => 'materi/img/w-varuna.webp' };
const Ucap = { audio: new Audio(), kini: null, SELING: [], NAMA: {}, gambar: () => Guru.wajah(), batal() { this.audio.pause(); }, async sela() {}, sapa() {}, kartu: () => '' };
const Plus = { ik: k => `materi/img/p-${k}.webp`, NAV: {
  lab: [['Pabrik dan formula', [['lab-pabrik', 'Pabrik 3D', 'Keliling pabrik dan setiap mesinnya', 'mesin'], ['lab-formulasi', 'Formulasi', 'Susun formula termurah', 'silinder']]], ['Uji mutu', [['lab-fisik', 'Uji fisik', 'Daya apung, tahan air, dan debu', 'rendam'], ['lab-kimia', 'Uji kimia', 'Proksimat dan kesegaran', 'tepung']]], ['Uji pada ikan', [['lab-biologi', 'Uji biologis', 'Kinerja ikan uji', 'ikan'], ['lab-statistika', 'Statistika', 'ANOVA dan uji lanjut', 'rak']]]],
  rujuk: [['glosarium', 'Glosarium', 'Daftar istilah', 'remah'], ['pustaka', 'Referensi', 'Buku acuan dan sumber lain', 'padat'], ['lab-pustaka', 'Pustaka lab', 'Sumber angka di simulasi', 'jam']],
  ulang: [['kartu', 'Kartu hafalan', 'Ulangi istilah', 'pelet'], ['peta', 'Peta belajar', '14 bab, UTS, dan UAS', 'piring']] } };
const polos = s => s.replace(/<[^>]+>/g, '');
const Gaya = (() => {
  let D; const data = () => D ||= [...Plus.NAV.lab.flatMap(g => g[1]).concat(Plus.NAV.rujuk, Plus.NAV.ulang).map(a => [a[1], a[2], a[0], `<img src="${Plus.ik(a[3])}" alt="" width="28">`, 0]), ...MODUL.map(m => [`Bab ${m[0]}. ${m[2]}`, `Minggu ${m[1]}`, 'bab-' + m[0], '', 1]), ...MODUL.flatMap(m => MATERI[m[0]].s.map((s, j) => [s[0], `Bab ${m[0]}, bagian ${m[0]}.${j + 1}`, `bab-${m[0]}-${j + 1}`, '', 2])), ...GLOS.map(g => [g[0], polos(g[1]), 'glosarium', '', 3])];
  const telusur = t => { t = t.toLowerCase(); return data().map(a => [a[0].toLowerCase().startsWith(t) ? 0 : a[0].toLowerCase().includes(t) ? 1 : a[1].toLowerCase().includes(t) ? 2 : 9, a]).filter(a => a[0] < 9).sort((a, b) => a[0] - b[0] || a[1][4] - b[1][4]).slice(0, 9).map(a => a[1]); };
  return { telusur, keHasil: a => { MD.go(a[2]); if (a[2] === 'glosarium') { $1('#q').value = a[0]; kamus(a[0]); } } };
})();

