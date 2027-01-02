// Komponen antarmuka modul Pakan Alami untuk buku ini: menu, pembaca, podcast, guru, hero, sertifikat, reward, istirahat, dan glosarium.
// Penghubung supaya komponen modul Pakan Alami bisa dipakai apa adanya di buku ini.
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('pb-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('pb-' + k, JSON.stringify(v)); } catch {} } };
try { if (localStorage.getItem('pb-susunan') !== '10') { ['done', 'bagian', 'pod', 'pdt', 'best', 'coba', 'saran', 'terakhir', 'tuntas', 'tuntasb'].forEach(k => localStorage.removeItem('pb-' + k)); localStorage.setItem('pb-susunan', '10'); } } catch {}
const LOGO = '<img src="ventagon.webp" alt="">';
const Lab = { berkas(k) {
  const f = k.split('/').pop(); if (k === 'guru/varuna.webp') return 'varuna.webp'; if (/^(guru|peta)\//.test(k)) return 'materi/guru/' + f; if (!/^suara\//.test(k)) return 'materi/img/' + f;
  if (/^sapa-varuna/.test(f)) return 'materi/suara/sapa.mp3'; if (/^(popup|narator|lagu|asli)-/.test(f)) return '../ikn2211/suara/' + f; return 'materi/suara/' + f.replace(/-(\w+)\.webm$/, (m, g) => (g === 'varuna' ? '' : '-' + g) + '.mp3');
} };
const AKSES = { url: '' }, KOLEKSI = [];
const Ucap = { audio: new Audio(), kini: null, SELING: [], NAMA: {}, gambar: g => Guru.wajah(g), batal() { this.audio.pause(); }, async sela() {}, kartu: () => '', sapa(id) { const a = this.audio; a.src = Lab.berkas(`suara/sapa-${id}.mp3`); return a.play().catch(() => {}); } };
const polos = s => s.replace(/<[^>]+>/g, '');
const Plus = { ik: k => `materi/img/p-${k}.webp`, uji: { URUT: [{ k: 'kartu', n: 'Kartu hafalan' }, { k: 'glosarium', n: 'Glosarium' }, { k: 'pustaka', n: 'Referensi' }] }, NAV: {
  lab: [['Pabrik dan formula', [['lab-pabrik', 'Pabrik Industri', 'Keliling pabrik dan setiap mesinnya', 'mesin'], ['lab-mandiri', 'Pakan Mandiri', 'Pabrik pakan skala kecil', 'pelet'], ['lab-formulasi', 'Formulasi', 'Susun formula termurah', 'silinder']]], ['Uji mutu', [['lab-fisik', 'Uji fisik', 'Daya apung, tahan air, dan debu', 'rendam'], ['lab-kimia', 'Uji kimia', 'Analisis proksimat', 'tepung'], ['lab-canggih', 'Lab canggih', 'Asam amino, asam lemak, serat, NIR, mineral', 'ekstruder'], ['lab-k3', 'K3 lab', 'Simbol bahaya, alat pelindung, dan tindakan darurat', 'apar']]], ['Uji pada ikan', [['lab-metabolisme', 'Perjalanan pakan di tubuh ikan', 'Dari mulut, usus, sampai ke dalam sel', 'organ'], ['lab-riset', 'Riset pakan (feed research)', 'Rancang, formulasikan, uji, dan laporkan', 'larva'], ['lab-biologi', 'Uji biologis', 'Kinerja ikan uji', 'ikan'], ['lab-rancangan', 'Rancangan percobaan', 'RAL, RAK, RAF, regresi, korelasi', 'piring'], ['lab-statistika', 'Statistika', 'ANOVA dan uji lanjut', 'rak']]]],
  rujuk: [['glosarium', 'Glosarium', 'Daftar istilah', 'remah'], ['pustaka', 'Referensi', 'Buku acuan dan sumber lain', 'padat'], ['lab-pustaka', 'Pustaka lab', 'Sumber angka di simulasi', 'jam']],
  ulang: [['kartu', 'Kartu hafalan', 'Ulangi istilah', 'pelet'], ['peta', 'Peta belajar', 'Empat CPMK, 10 bab', 'piring']] } };
// Alamat halaman simulasi. Kunci "lab-x" dipakai di seluruh buku.
const alamat = h => /^lab-metabolisme/.test(h) ? 'metabolisme.html' + h.slice(15).replace('@', '#') : h === 'lab-mandiri' ? 'mandiri.html' : /^lab-/.test(h) ? 'lab.html#' + h.slice(4) : 'materi.html#' + h;

// Dibuat oleh render/tulisan.py. Huruf V, e, n, t, a, g, o, n.
const TULISAN = { kotak: '-6 -140 4696 1030', huruf: ['M236 660 18 0H175L331 538H344L501 0H656L437 660Z', 'M973 674Q908 674 858 656Q807 638 772 604Q737 570 718 520Q700 470 700 407Q700 345 718 292Q735 240 769 202Q803 163 852 142Q901 121 963 121Q1023 121 1070 140Q1117 160 1148 199Q1180 238 1194 294Q1209 351 1205 424L793 428V349L1122 346L1071 386Q1078 333 1064 299Q1050 265 1024 249Q997 233 965 233Q927 233 898 253Q869 273 853 312Q837 350 837 404Q837 489 874 529Q912 569 973 569Q1001 569 1020 562Q1040 554 1052 542Q1065 530 1072 515Q1080 500 1085 485L1210 512Q1201 549 1184 578Q1166 608 1137 630Q1108 651 1068 662Q1027 674 973 674Z', 'M1300 660V342V135H1418L1417 292H1437Q1450 235 1474 197Q1498 159 1534 140Q1571 121 1621 121Q1712 121 1760 185Q1807 249 1807 386V660H1662V402Q1662 318 1638 280Q1613 241 1566 241Q1526 241 1499 266Q1472 291 1458 332Q1445 372 1444 422V660Z', 'M2116 672Q2028 672 1986 626Q1945 579 1945 477V248H1869L1871 135H1924Q1955 135 1970 126Q1985 117 1988 93L2001 18H2083V135H2216V252H2083V471Q2083 507 2100 523Q2117 539 2152 539Q2171 539 2188 535Q2206 531 2219 522V656Q2188 666 2162 669Q2136 672 2116 672Z', 'M2431 674Q2387 674 2353 656Q2319 639 2300 606Q2281 573 2281 524Q2281 481 2298 452Q2314 423 2346 405Q2378 387 2425 375Q2472 363 2532 354Q2564 349 2584 344Q2605 340 2615 330Q2625 319 2625 299Q2625 271 2605 251Q2585 231 2542 231Q2513 231 2488 241Q2464 251 2446 271Q2429 291 2421 322L2294 283Q2306 242 2328 212Q2351 182 2383 162Q2415 141 2456 131Q2497 121 2545 121Q2622 121 2670 146Q2719 170 2743 222Q2767 273 2767 354V444Q2767 479 2768 515Q2770 551 2772 588Q2775 624 2778 660H2651Q2647 635 2644 602Q2640 570 2638 537H2620Q2606 575 2580 606Q2554 637 2516 656Q2479 674 2431 674ZM2492 570Q2511 570 2530 563Q2550 556 2568 544Q2587 531 2602 512Q2618 493 2628 469L2626 385L2649 390Q2631 403 2607 410Q2583 418 2558 422Q2532 426 2507 431Q2482 436 2462 444Q2443 452 2432 466Q2420 479 2420 503Q2420 534 2440 552Q2460 570 2492 570Z', 'M3091 843Q3005 843 2950 830Q2894 816 2868 790Q2842 764 2842 725Q2842 679 2878 650Q2915 621 2986 615V595Q2932 595 2903 584Q2874 572 2874 543Q2874 515 2902 493Q2931 471 2997 458V438Q2935 434 2900 398Q2865 362 2865 305Q2865 255 2893 216Q2921 176 2976 152Q3032 129 3113 129H3379V239L3214 216V239Q3278 248 3306 271Q3335 294 3335 335Q3335 376 3308 407Q3281 438 3232 456Q3182 473 3113 473Q3100 473 3085 472Q3070 471 3035 467Q3016 481 3006 492Q2995 502 2995 511Q2995 518 3002 523Q3010 528 3022 530Q3035 532 3048 532H3198Q3218 532 3250 534Q3282 537 3314 550Q3346 563 3368 592Q3390 620 3390 673Q3390 731 3358 769Q3325 807 3258 825Q3192 843 3091 843ZM3107 728Q3168 728 3202 722Q3236 715 3250 700Q3265 686 3265 664Q3265 644 3256 633Q3248 622 3234 618Q3221 613 3208 612Q3194 610 3184 610H3058Q3016 614 2998 632Q2979 651 2979 675Q2979 697 2993 708Q3007 719 3036 724Q3064 728 3107 728ZM3105 398Q3153 398 3177 374Q3201 351 3201 313Q3201 273 3176 247Q3152 221 3105 221Q3059 221 3033 246Q3007 272 3007 312Q3007 337 3018 356Q3030 376 3052 387Q3074 398 3105 398Z', 'M3657 151Q3730 98 3802 151L3956 263Q4029 316 4001 402L3943 583Q3915 668 3825 668L3634 668Q3544 668 3517 583L3458 402Q3430 316 3503 263zM3702 297Q3730 277 3757 297L3834 353Q3861 373 3851 405L3822 495Q3811 528 3777 528L3682 528Q3648 528 3638 495L3608 405Q3598 373 3625 353z', 'M4131 660V342V135H4249L4248 292H4268Q4281 235 4305 197Q4329 159 4366 140Q4402 121 4452 121Q4543 121 4591 185Q4638 249 4638 386V660H4493V402Q4493 318 4469 280Q4444 241 4397 241Q4357 241 4330 266Q4303 291 4290 332Q4276 372 4275 422V660Z'] };

// Merek Ventagon: logo yang bergerak dan tulisan bergradasi. Satu huruf khas: o berbentuk pentagon limau.
const Merek = (() => {
  const [X, , L] = TULISAN.kotak.split(' ').map(Number), O = 6, D = TULISAN.huruf.filter((_, i) => i !== O).join(' '), WARNA = [[0, '#ffffff'], [.35, '#a9f3f2'], [.7, '#4fd6e6'], [1, '#c9f8ff']], LIMAU = [[0, '#f0ffb0'], [.45, '#c8f560'], [1, '#7fdc3c']];
  const st = a => a.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join(''); let n = 0;
  const tulis = () => { const i = ++n; return `<svg class="tul" viewBox="${TULISAN.kotak}" role="img" aria-label="Ventagon"><defs><linearGradient id="tg${i}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${L}" y2="300">${st(WARNA)}</linearGradient><linearGradient id="th${i}" x1="0" y1="0" x2=".6" y2="1">${st(LIMAU)}</linearGradient></defs><path fill="url(#tg${i})" d="${D}"/><path class="tuo" fill="url(#th${i})" fill-rule="evenodd" d="${TULISAN.huruf[O]}"/></svg>`; };
  const logo = () => { const u = Lab.berkas('peta/ventagon.webp'); return `<span class="lgo" style="--lg:url(${u})"><img src="${u}" alt=""></span>`; };
  // Untuk kanvas (sampul 3D, sertifikat, poster): X kiri, y garis dasar, u ukuran huruf. Mengembalikan lebarnya.
  function kanvas(x, kiri, y, u, polos) { const s = u / 1000, g = x.createLinearGradient(0, 0, L, 300), h = x.createLinearGradient(3300, 100, 3800, 660); WARNA.forEach(a => g.addColorStop(...a)); LIMAU.forEach(a => h.addColorStop(...a)); x.save(); x.translate(kiri, y - 660 * s); x.scale(s, s); x.fillStyle = polos || g; x.fill(new Path2D(D)); x.fillStyle = polos || h; x.fill(new Path2D(TULISAN.huruf[O]), 'evenodd'); x.restore(); return L * s; }
  document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-merek]').forEach(e => { e.innerHTML = logo() + tulis(); }));
  return { tulis, logo, kanvas, O: TULISAN.huruf[O] };
})();

// Satu keluarga ikon: bidang 96, sudut membulat, garis 3, tiga warna per kelompok.
const Ikon = (() => {
  const W = { fito: ['#e3f5df', '#c4e6bd', '#7cc47f', '#256b3d'], zoo: ['#e2effc', '#c4dcf6', '#86b6e6', '#21588f'], bentos: ['#fdeadd', '#f8d0b7', '#e99a6b', '#8f4220'], menu: ['#eef6fb', '#d9ebf5', '#a5cde4', '#366c8d'] };
  const M = {}, tambah = (g, o) => Object.entries(o).forEach(([k, v]) => { M[k] = [g, v]; });
  const s = (d, w = 3) => `<path d="${d}" fill="none" stroke="$c" stroke-width="${w}"/>`, p = (d, i = '$m') => `<path d="${d}" fill="${i}" stroke="$c" stroke-width="3"/>`, o = (x, y, r, i = '$m') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i}" stroke="$c" stroke-width="3"/>`, t = (x, y, r, i = '$c') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i}"/>`, e = (x, y, a, b, i = '$m', q = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${i}" stroke="$c" stroke-width="3" ${q}/>`, r = (x, y, w, h, z = 5, i = '$m') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${z}" fill="${i}" stroke="$c" stroke-width="3"/>`;
  const cacing = (d, w, i = '$m') => `<path d="${d}" fill="none" stroke="$c" stroke-width="${w + 6}"/><path d="${d}" fill="none" stroke="${i}" stroke-width="${w}"/>`;
  tambah('fito', {
    nanno: [[34, 36], [58, 30], [66, 54], [42, 60], [56, 74]].map(a => o(a[0], a[1], 10) + t(a[0] - 2, a[1] + 2, 3.5)).join(''),
    chlorella: o(48, 48, 27) + `<path d="M30 40a20 20 0 1 0 36 0q-4 18 -18 18t-18 -18z" fill="$c" opacity=".55"/>` + t(48, 38, 5, '#fff'),
    chaeto: s('M35 34Q24 26 14 20M61 34Q72 26 82 20M35 62Q24 70 14 76M61 62Q72 70 82 76') + r(33, 32, 30, 32, 6) + s('M33 42H63M33 54H63') + t(48, 48, 4),
    spirulina: cacing('M14 58Q22 24 32 48T50 48T68 48T82 38', 7),
    tisochrysis: s('M42 32Q34 24 34 12M54 32Q62 24 62 12M48 30V18', 2.6) + e(48, 56, 20, 26) + p('M34 50q2 24 14 26q12 -2 14 -26q-6 14 -14 14t-14 -14z', '$m2') + t(48, 46, 4),
    pavlova: s('M40 34Q24 28 22 12M56 32Q64 30 68 24', 2.6) + p('M30 48Q34 30 52 32Q70 36 68 56Q64 80 48 80Q30 74 30 48z') + p('M37 52q2 18 12 20q10 -2 12 -18q-12 10 -24 -2z', '$m2'),
    tetraselmis: s('M44 34Q38 22 24 16M46 34Q44 20 38 10M50 34Q52 20 58 10M52 34Q58 22 72 16', 2.6) + p('M48 36Q56 28 66 36Q76 56 62 74Q48 88 34 74Q20 56 30 36Q40 28 48 36z') + p('M34 46q-2 22 14 28q16 -6 14 -28q-6 14 -14 14t-14 -14z', '$m2') + t(48, 68, 3.5, '#fff'),
    rhodomonas: s('M36 28Q26 22 24 10M40 26Q38 16 42 8', 2.6) + p('M32 32Q46 18 60 34Q70 50 58 82Q34 74 30 50Q28 40 32 32z') + s('M40 34Q48 48 44 62') + t(52, 46, 4),
    schizochytrium: [[36, 38, 14], [62, 40, 13], [50, 63, 15]].map(a => o(...a) + [[-5, -3], [4, 1], [-1, 6]].map(b => t(a[0] + b[0], a[1] + b[1], 3, '#fff')).join('')).join('')
  });
  const kop = (l, a, x = '') => s(`M48 ${26}Q${48 - a} 20 ${48 - a - 6} ${a > 26 ? 38 : 32}M48 26Q${48 + a} 20 ${48 + a + 6} ${a > 26 ? 38 : 32}`) + s('M44 62V76L38 86M52 62V76L58 86') + x + p(`M48 16Q${48 + l} 22 ${48 + l - 1} 44Q${48 + l - 4} 60 54 65H42Q${48 - l + 4} 60 ${48 - l + 1} 44Q${48 - l} 22 48 16z`) + s(`M${48 - l + 3} 40H${48 + l - 3}M${48 - l + 4} 50H${48 + l - 4}`, 2.4) + t(48, 25, 3.2);
  tambah('zoo', {
    paramecium: `<path d="M20 62Q18 40 44 24Q70 12 78 30Q82 48 58 68Q30 84 20 62z" fill="none" stroke="$c" stroke-width="9" stroke-dasharray="2 5" stroke-linecap="butt"/>` + p('M20 62Q18 40 44 24Q70 12 78 30Q82 48 58 68Q30 84 20 62z') + s('M36 38Q50 44 54 56') + o(38, 58, 6, '#fff') + t(60, 36, 5),
    brachionus: s('M48 72V84L43 90M48 84L53 90') + p('M32 26L30 14L39 22L44 12L48 21L52 12L57 22L66 14L64 26Q74 48 62 68L56 74H40L34 68Q22 48 32 26z') + t(48, 34, 4) + p('M40 46q8 -6 16 0q2 12 -8 16q-10 -4 -8 -16z', '$m2') + o(68, 74, 8, '#fff'),
    proales: s('M50 78L45 88M54 78L59 88') + p('M38 24Q48 14 58 24Q68 44 60 66L55 80H48L40 66Q30 44 38 24z') + s('M38 24Q34 16 38 10M46 19Q44 12 47 7M54 20Q55 12 53 7M60 26Q64 18 60 12', 2.4) + t(52, 32, 3.4) + e(49, 50, 7, 11, '$m2'),
    colurella: s('M60 66L74 80L80 78M74 80L76 86') + p('M24 50Q24 24 52 22Q74 26 74 48Q72 66 58 70Q36 72 24 50z') + s('M24 50Q42 56 58 70') + s('M26 38L16 34M24 46L14 46', 2.4) + t(40, 38, 3.4),
    euplotes: s('M34 66L28 82M44 72L42 86M54 73L56 86M64 68L70 82M74 56L86 60', 3) + p('M20 48Q22 24 48 22Q76 24 78 48Q74 72 48 74Q24 72 20 48z') + s('M26 34L18 28M32 28L26 20M40 24L36 15', 2.6) + s('M34 36Q30 52 44 58') + s('M56 34Q68 48 58 60', 5),
    daphnia: s('M40 26Q24 24 16 12M40 26Q26 32 14 28M66 76L76 90') + p('M34 34Q34 18 50 18Q58 20 60 28Q78 42 72 66Q68 78 60 78Q38 74 34 54Q28 46 34 34z') + t(45, 29, 5.5) + s('M52 34Q46 52 56 66', 5) + o(63, 48, 5, '#fff') + o(64, 60, 5, '#fff'),
    moina: s('M36 28Q22 28 12 18M36 28Q24 36 12 36') + p('M32 32Q34 16 52 18Q80 28 76 56Q70 78 48 76Q34 66 38 50Q28 44 32 32z') + t(43, 30, 5) + s('M50 34Q42 50 50 64', 5) + [[62, 40], [66, 52], [60, 62]].map(a => o(a[0], a[1], 5, '#fff')).join(''),
    acartia: kop(14, 34), parvocalanus: kop(18, 24),
    oithona: kop(12, 28, e(33, 72, 5, 10, '#fff', 'transform="rotate(18 33 72)"') + e(63, 72, 5, 10, '#fff', 'transform="rotate(-18 63 72)"')), apocyclops: kop(20, 18, e(31, 72, 7, 11, '#fff', 'transform="rotate(22 31 72)"') + e(65, 72, 7, 11, '#fff', 'transform="rotate(-22 65 72)"')), pseudodiaptomus: kop(16, 34, o(48, 73, 9, '#fff')),
    artemia: s('M34 44L24 26M44 46L38 26M54 48L52 28M34 54L22 70M44 56L36 74M54 56L50 76M62 54L62 72') + cacing('M20 48Q46 50 82 58', 8) + s('M82 58L90 52M82 58L90 66') + s('M18 42L10 34M18 54L10 62') + t(18, 48, 6),
    trochophore: s('M48 22V8M42 23L38 12M54 23L58 12', 2.6) + p('M48 22Q74 28 74 50Q66 78 48 84Q30 78 22 50Q22 28 48 22z') + s('M20 48H76', 6) + [26, 36, 48, 60, 70].map(x => s(`M${x} 48v-8M${x} 48v8`, 2)).join('') + t(48, 64, 4),
    streptocephalus: s('M30 40L24 22M40 36L36 18M50 36L50 18M60 40L64 22') + cacing('M18 48Q46 30 80 66', 9) + s('M80 66L90 68M80 66L82 78') + s('M16 54Q10 62 18 68M20 56Q18 66 26 68') + t(17, 48, 5),
    mysid: s('M30 52L24 68M38 52L34 70M46 52L44 70M54 52L54 68') + s('M18 38Q8 30 10 16M20 36Q16 24 24 14') + cacing('M22 42Q56 34 70 56Q74 70 66 82', 10) + s('M66 82L56 88M66 82L74 90') + t(24, 41, 5)
  });
  tambah('bentos', {
    amphipoda: s('M38 52L30 66M46 48L40 66M54 50L52 68M62 56L62 72') + s('M24 46Q12 40 10 26M26 42Q20 30 26 18') + cacing('M26 48Q44 26 64 42Q78 56 66 78', 12) + s('M36 32L40 46M48 28L49 42M60 33L56 46M71 45L62 53M74 60L61 62', 2.4) + t(28, 47, 4),
    tubifex: p('M12 66Q30 58 48 64T84 64V80Q48 90 12 80z', '$m2') + ['M28 64Q18 48 30 38T28 16', 'M44 64Q36 50 46 38T44 14', 'M58 64Q68 50 56 40T62 18', 'M72 64Q80 50 70 40T78 24'].map(d => s(d, 5)).join(''),
    lumbricus: cacing('M14 62Q26 26 44 48T82 34', 11) + `<path d="M36 41L46 51" stroke="$m2" stroke-width="13" stroke-linecap="butt"/>` + s('M20 46l9 6M56 52l3 10M66 48l5 9M75 40l5 7', 2.4),
    perinereis: [18, 27, 36, 45, 54, 63, 72].map((x, i) => s(`M${x} ${[52, 44, 42, 46, 52, 54, 50][i] - 5}l-3 -11M${x} ${[52, 44, 42, 46, 52, 54, 50][i] + 5}l-3 11`, 2.6)).join('') + cacing('M14 56Q32 32 50 50T82 46', 9) + s('M84 44L92 38M84 48L92 52') + t(80, 45, 2.6),
    panagrellus: cacing('M14 36Q26 14 40 34T66 34T84 22', 3) + cacing('M12 66Q26 46 40 64T66 62T84 54', 3) + cacing('M26 86Q38 72 50 82T76 78', 3),
    hermetia: p('M14 48Q18 34 36 32H66Q82 36 84 48Q82 60 66 64H36Q18 62 14 48z') + s('M28 34V62M39 32V64M50 32V64M61 32V64M72 35V61', 2.4) + t(20, 48, 3.4),
    chironomus: s('M24 36L18 46M28 38L26 50') + cacing('M22 30Q40 22 46 42T64 66Q74 74 82 62', 10, '$m2') + s('M80 60L88 70M76 66L80 78') + s('M38 26l-2 11M48 34l-9 6M52 48l-9 5M60 58l-6 9', 2.4) + t(20, 29, 5),
    culex: s('M10 18H86', 3) + s('M10 18q9.500 6 19 0t19 0t19 0t19 0', 2) + s('M66 20L60 36') + cacing('M58 36Q46 48 40 62', 9) + s('M52 34l12 10M46 44l12 8M41 54l11 6', 2.4) + s('M62 36L74 40M62 38L72 48', 2.6) + o(35, 72, 10) + s('M28 80L20 86M34 83L32 92M42 80L48 88', 2.6) + t(31, 72, 2.6) + t(39, 73, 2.6),
    enchytraeus: cacing('M22 34Q46 12 62 32T46 58T28 76Q50 88 74 72', 6, '#fff') + s('M34 24l3 9M57 27l-7 5M58 45l-8 -4M40 60l5 7', 2)
  });
  tambah('menu', {
    pendahuluan: p('M16 48Q34 26 62 42L80 32V64L62 54Q34 70 16 48z') + t(30, 45, 4) + e(40, 57, 10, 7, '$m2'),
    peta: p('M16 26L36 20L60 28L80 20V70L60 78L36 70L16 76z') + s('M36 20V70M60 28V78', 2.6) + s('M24 58Q34 40 48 50T72 36', 3) + t(72, 36, 5),
    jenis: [[20, 20], [52, 20], [20, 52], [52, 52]].map((a, i) => r(a[0], a[1], 24, 24, 8, i === 1 ? '$m2' : '$m')).join('') + t(32, 32, 4) + t(64, 64, 4),
    model: p('M48 14L78 30V64L48 82L18 64V30z') + s('M18 30L48 46L78 30M48 46V82') + p('M48 46L78 30V64L48 82z', '$m2'),
    mikroskop: p('M44 16L58 10L70 38L56 44z') + s('M63 42Q78 58 62 74', 5) + s('M24 82H76', 5) + s('M28 60H54', 4) + s('M50 46L46 38', 4) + s('M50 74H68', 4),
    klasifikasi: s('M48 32V46M24 62V48H72V62M48 46V62') + o(48, 24, 9, '$m2') + [24, 48, 72].map(x => o(x, 69, 8)).join(''),
    reproduksi: s('M24 40A26 26 0 0 1 70 34M72 56A26 26 0 0 1 26 62', 4) + s('M72 22V36H58M24 74V60H38', 4) + o(48, 48, 9, '$m2'),
    ukuran: p('M14 48Q26 22 54 26L74 32L58 46L74 62L54 68Q26 74 14 48z') + t(42, 38, 4.5) + s('M84 28V66M79 28H89M79 66H89M80 47H88', 2.8),
    skala: r(10, 50, 14, 28, 6) + r(32, 36, 20, 42, 6) + r(60, 18, 26, 60, 6) + s('M12 64H22M34 54H50M62 40H84', 4),
    sistem: p('M24 24V58L44 80H52L72 58V24') + s('M16 24H80', 5) + `<path d="M26 40H70V57L51 78H45L26 57z" fill="$m2"/>` + [[40, 52], [54, 46], [48, 62]].map(a => o(a[0], a[1], 3.6, '#fff')).join(''),
    kultur: p('M38 14H58M40 14V38L20 74Q18 82 26 82H70Q78 82 76 74L56 38V14') + `<path d="M31 60H65L72 74Q73 79 68 79H28Q23 79 24 74z" fill="$m2"/>` + t(42, 70, 3.6, '#fff') + t(55, 66, 3, '#fff'),
    hitung: r(16, 16, 64, 64, 8) + s('M37 16V80M59 16V80M16 37H80M16 59H80', 2.4) + [[26, 27], [47, 44], [52, 52], [69, 25], [70, 70], [27, 68], [44, 68]].map(a => t(a[0], a[1], 4)).join(''),
    'rekayasa-kaya': p('M42 14Q66 42 64 58Q60 78 42 78Q22 76 20 58Q20 42 42 14z') + s('M30 58q2 10 12 11', 3) + o(70, 32, 13, '$m2') + s('M70 26V38M64 32H76'),
    'rekayasa-media': r(28, 32, 40, 50, 9) + r(36, 14, 24, 14, 4, '$m2') + s('M28 50H68M28 66H68', 2.6) + s('M40 62V54L48 62V54', 2.6),
    'rekayasa-lingkungan': o(58, 36, 14, '$m2') + s('M58 12V16M82 36H78M75 19L72 22M75 53L72 50M41 19L44 22') + r(22, 24, 14, 42, 7, '#fff') + o(29, 70, 11) + s('M29 64V40', 4),
    'rekayasa-strain': s('M32 14Q32 32 48 48T64 82M64 14Q64 32 48 48T32 82', 4) + s('M36 24H60M40 35H56M40 61H56M36 72H60', 3),
    'rekayasa-metode': r(20, 16, 56, 64, 9) + [32, 48, 64].map(y => t(32, y, 4) + s(`M42 ${y}H66`)).join(''),
    evaluasi: r(16, 34, 64, 28, 8) + s('M26 34V46M36 34V42M46 34V46M56 34V42M66 34V46') + s('M20 76H76M20 76l7 -5M20 76l7 5M76 76l-7 -5M76 76l-7 5', 2.8) + t(48, 22, 4),
    kalkulator: r(22, 12, 52, 72, 9) + r(31, 21, 34, 15, 4, '#fff') + [48, 60, 72].map(y => [35, 48, 61].map(x => t(x, y, 3.8)).join('')).join(''),
    statistik: s('M16 16V80H82', 4) + r(25, 52, 12, 26, 3) + r(43, 36, 12, 42, 3, '$m2') + r(61, 24, 12, 54, 3) + s('M31 44L49 27L67 14', 2.8),
    riset: p('M26 12H58L74 28V84H26z') + p('M58 12V28H74', '$m2') + s('M36 42H64M36 54H64M36 66H54'),
    kartu: `<g transform="rotate(-10 44 48)">${r(20, 24, 44, 52, 8, '$m2')}</g>` + r(32, 20, 44, 52, 8) + s('M44 38H64M44 50H58'),
    latihan: o(48, 48, 32) + s('M33 49L44 60L64 37', 5),
    octo: p('M30 16H66V38Q64 56 48 58Q32 56 30 38z') + s('M30 22H18Q18 40 32 42M66 22H78Q78 40 64 42') + s('M48 58V70', 4) + p('M34 70H62V80H34z', '$m2') + t(48, 34, 5),
    glosarium: r(16, 16, 64, 64, 12) + s('M26 64L38 32L50 64M30 54H46', 4) + s('M70 48V64M70 56a8 8 0 1 0 -1 6', 4),
    pustaka: r(18, 20, 14, 58, 3) + r(34, 28, 14, 50, 3, '$m2') + `<g transform="rotate(-12 64 78)">${r(54, 22, 15, 56, 3)}</g>` + s('M12 82H86', 4)
  });
  // Tahap larva dan bahan, dipakai di Pendahuluan dan Rekayasa.
  tambah('zoo', {
    artNau: s('M36 40L16 28L12 38M60 40L80 28L84 38M40 34L32 18M56 34L64 18') + p('M48 26Q66 30 62 54L54 82H42L34 54Q30 30 48 26z') + t(48, 38, 4.5) + s('M48 52V72', 4),
    copNau: s('M34 38L16 30M34 48L14 50M62 38L80 30M62 48L82 50M38 30L30 14M58 30L66 14') + p('M48 24Q70 28 66 52Q62 76 48 80Q34 76 30 52Q26 28 48 24z') + t(48, 36, 4) + s('M42 80V88M54 80V88'),
    cyst: o(48, 48, 27, '$m2') + s('M34 38Q44 28 58 32M40 58Q52 66 64 54', 3) + t(40, 48, 3, '#fff') + t(54, 44, 3, '#fff'),
    rotEgg: s('M44 66V80') + p('M30 24L28 12L37 20L42 10L46 19L50 10L55 20L64 12L62 24Q71 46 60 64H33Q22 46 30 24z') + t(46, 32, 4) + o(36, 76, 9, '#fff') + o(58, 76, 9, '#fff'),
    copepodid: kop(13, 22, e(48, 74, 6, 8, '#fff'))
  });
  W.larva = ['#e2f5f3', '#bfe6e2', '#6cc3bb', '#14605a'];
  const ikan = (b, y) => p(`M20 48Q24 ${48 - b} 42 ${48 - b}Q62 ${50 - b * .8} 84 46Q62 ${48 + b * .8} 42 ${48 + b}Q24 ${48 + b} 20 48z`) + s('M84 46L92 38V56z', 3) + t(32, 45, 4) + (y ? e(44, 48 + b, 13, y, '#ffd98a') : '');
  tambah('larva', {
    telur: o(48, 48, 28, '#fff') + s('M34 52Q36 34 54 36Q66 40 62 54', 6) + o(46, 56, 8, '#ffd98a') + t(60, 52, 3),
    larvaKuning: ikan(10, 12), larvaMulut: ikan(12, 0) + s('M20 48L30 53', 2.6), benih: ikan(20, 0) + s('M44 28L58 18L62 33M46 66L56 76L60 62') + s('M40 38Q46 48 40 58', 2.6),
    induk: p('M10 50Q24 22 52 24Q72 28 80 44L92 32V66L80 54Q70 76 46 76Q22 74 10 50z') + s('M40 24L52 12L64 27') + t(26, 45, 4) + s('M36 38Q42 50 36 62', 2.6) + [[52, 56], [60, 52], [58, 62], [48, 64], [66, 58]].map(a => t(a[0], a[1], 3.6, '#ffb54a')).join(''),
    udNau: s('M36 40L18 26M34 50L14 54M60 40L78 26M62 50L82 54') + p('M48 24Q66 30 62 54Q58 72 48 78Q38 72 34 54Q30 30 48 24z') + t(48, 38, 4) + s('M42 78L38 90M54 78L58 90'),
    udZoea: p('M48 12Q68 16 66 34Q62 44 54 44H42Q34 44 30 34Q28 16 48 12z') + t(40, 24, 3.6) + t(56, 24, 3.6) + s('M34 40L18 50M62 40L78 50M36 44L24 60M60 44L72 60') + p('M43 44H53V74L62 88M43 44V74L34 88') + s('M43 56H53M43 66H53', 2.4),
    udMysis: s('M34 46L28 62M42 48L38 66M50 48L48 66') + s('M22 40L8 30M22 44L8 46') + cacing('M24 42Q54 32 68 52T62 78', 10) + s('M62 78L50 88M62 78L70 90') + t(26, 40, 4),
    udang: s('M34 54L30 70M42 56L40 74M50 56L50 74M66 62L74 74') + s('M20 40Q10 20 34 12M20 42Q6 36 6 18') + cacing('M24 46Q52 26 70 46Q80 62 68 76', 14) + s('M24 40L8 40') + s('M40 32L44 48M54 32L52 48M67 41L58 53M74 56L62 60', 2.4) + s('M68 76L56 88M68 76L76 90') + t(26, 43, 4),
    krVel: p('M22 40H74Q78 74 48 80Q18 74 22 40z') + s('M20 38Q34 26 48 34Q62 26 76 38', 4) + [28, 36, 44, 52, 60, 68].map(x => s(`M${x} 31V20`, 2.2)).join('') + t(42, 56, 3.4),
    krUmbo: p('M30 34Q40 18 54 30Q80 36 78 58Q70 82 46 80Q18 76 18 54Q20 40 30 34z') + s('M28 46Q46 34 68 50M26 58Q46 48 68 64', 2.4) + t(48, 66, 4),
    spat: p('M20 62Q18 30 50 16Q82 32 78 62Q66 82 48 80Q30 82 20 62z') + s('M50 18V78M50 18Q34 44 34 76M50 18Q66 44 64 76M22 58Q48 44 76 58', 2.4),
    tiram: p('M16 58Q14 32 40 22Q72 14 82 44Q84 70 58 78Q26 82 16 58z') + s('M24 56Q28 36 48 32M32 64Q36 46 58 42M44 70Q48 56 70 52', 2.6)
  });
  tambah('menu', {
    k3: p('M48 12L78 22V46Q78 70 48 84Q18 70 18 46V22z') + s('M34 48L44 58L63 37', 7),
    cahaya: s('M48 8V18') + p('M22 34Q22 18 48 18Q74 18 74 34z') + `<path d="M38 34H58Q58 44 48 44Q38 44 38 34z" fill="#ffd76a"/>` + s('M28 46L20 58M48 52V64M68 46L76 58', 4) + s('M16 78Q26 70 36 78T56 78T80 78', 4),
    dekapsulasi: s('M26 72A30 30 0 0 1 40 20M56 20A30 30 0 0 1 78 48', 7) + o(50, 52, 18, '$m2') + [[44, 48], [54, 46], [50, 58], [58, 56]].map(a => t(a[0], a[1], 2.8, '#fff')).join('') + s('M70 72L82 84M74 62L88 68M60 76L64 90', 3.4),
    bioenkapsulasi: p('M34 18H62Q72 18 72 34V62Q72 80 48 80Q24 80 24 62V34Q24 18 34 18z', '#fff') + s('M24 48H72') + [[36, 60], [48, 66], [60, 58], [44, 56], [54, 72]].map(a => o(a[0], a[1], 4.5, '$m2')).join('') + s('M48 10V34M40 26L48 35L56 26', 3.4),
    hijau: r(14, 24, 68, 56, 8, '#fff') + '<path d="M16 40H80V72Q80 78 74 78H22Q16 78 16 72z" fill="#9fd6a2"/>' + s('M14 40H82') + p('M30 58Q42 46 56 56L66 50V66L56 60Q42 70 30 58z') + t(38, 57, 2.6) + [[24, 50], [70, 72], [48, 72], [62, 45]].map(a => t(a[0], a[1], 3, '#256b3d')).join('')
  });
  const svg = (k, ubin = true) => { const m = M[k]; if (!m) return ''; const w = W[m[0]]; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" aria-hidden="true">${ubin ? `<rect width="96" height="96" rx="25" fill="${w[0]}"/>` : ''}<g stroke-linecap="round" stroke-linejoin="round" transform="translate(9.6 9.6) scale(.8)">${m[1].replaceAll('$m2', w[2]).replaceAll('$m', w[1]).replaceAll('$c', w[3])}</g></svg>`; };
  const uri = {}, AL = { keselamatan: 'k3', 'rekayasa-bio': 'bioenkapsulasi', artNau2: 'bioenkapsulasi', copepoda: 'acartia', rotifera: 'brachionus', trokofor: 'trochophore' }, url = k => uri[k] ??= M[AL[k] || k] ? 'data:image/svg+xml,' + encodeURIComponent(svg(AL[k] || k)) : '';
  return { M, svg, url };
})();

// Panggung hero OctoQuiz (efek WebGL dan suara hero). Mesin efeknya diambil dari OctoQuiz milik pengajar.
const Hero = (() => {
  const HERO = {
    cyst: ['Cyst', 'The Child Who Slept Among Stars', '#eab308', 'Artemia', 'kista yang tidur sampai air kembali', 'artemia', '“Four hundred years… and nobody woke me up?”', .7, 7],
    dov: ['Dov', 'Claw of the Broken Moment', '#7e22ce', 'Daphnia', 'kutu air yang melompat cepat', 'daphnia', '“In three seconds, you will fall. I am already there.”', .95, 8],
    vermor: ['Vermor', 'Bearer of the Crimson Chain', '#991b1b', 'Bloodworm', 'larva Chironomus yang merah oleh hemoglobin', 'jenis-chironomus', '“You cannot break what the dead still hold!”', .97, 6],
    grace: ['Grace', 'Healer of the Crimson Bloom', '#be123c', 'Rumput laut merah', 'mewakili alga di dasar rantai makanan', 'jenis-tetraselmis', '“Where my blood falls, the dead reef wakes.”', .92, 11]
  };
  const TITIK = { varuna: [[13.6, 13, 13, 7, 97], [84.5, 49, 8, 14]], elver: [[20.9, 46, 12, 9], [84.5, 16, 9, 10]], thalvor: [[17, 73, 21.7, 4, 53], [67, 40, 4.5, 0], [28, 60, 7, 8]], vermor: [[11.1, 79.7, 24, 4, 60], [89.7, 42.2, 9, 6]], dov: [[55.6, 31.7, 12.5, 8], [55.6, 15.8, 5, 0], [25.3, 20.1, 7, 7, 100]], cyst: [[74.7, 13.4, 11.5, 10], [46.1, 91.6, 12.5, 7, 100]], grace: [[84.4, 9.9, 10, 11], [31.7, 53.3, 12, 11]],
    han: [[32.7, 14.6, 12, 6], [87.3, 40.2, 6.5, 6]], mahasura: [[77.5, 35, 11, 9], [21, 49.6, 9, 8], [48.3, 75.9, 9, 11]], nerovant: [[74.6, 43.9, 13, 9], [12.6, 68.5, 7.5, 6]], kaudira: [[74.6, 8.9, 11.5, 10], [20.4, 50.8, 11.5, 10]], nyxara: [[14.1, 16.7, 11.6, 8], [31.9, 33, 3.7, 0]], kohaku: [[79.5, 53.7, 9.5, 11], [24.4, 14.3, 9.5, 11]],
    galvann: [[18.5, 18.7, 10, 1], [79.5, 41.9, 10.5, 8]], kairon: [[23.4, 52.2, 6.9, 6], [13.6, 66.5, 6, 6]], naevira: [[21.2, 19.2, 10, 9], [81.6, 34.3, 10, 3]], aurel: [[21.4, 10.4, 12.5, 1], [82.5, 19.2, 7.5, 1]], ryuzar: [[79.5, 14.3, 11, 2], [18.5, 72.9, 29, 4, 70], [54.9, 10.4, 3.4, 0]], varkhan: [[48, 6.4, 10.5, 1], [81.5, 62.6, 10.5, 3], [73.6, 50.8, 4.4, 0]], thalassor: [[28.3, 17.3, 11, 1], [53, 26.1, 3.4, 0]], nori: [[84.2, 30.1, 11, 5], [16.6, 35.9, 9.3, 8]],
    vaelkris: [[17.5, 69.5, 24, 4, 73], [10.6, 86.2, 7.5, 3], [53.9, 13.3, 3.4, 0]], duya: [[84, 21.6, 11, 5], [12.9, 27.1, 8, 9]], stoma: [[31.6, 43.8, 11, 1], [34, 30.8, 5, 0], [77.9, 46.5, 20, 4, 70]], neotra: [[20.2, 9.7, 9, 1], [79.3, 9.7, 9, 1], [80.2, 26.1, 9.5, 8]], pagu: [[23.7, 15.5, 11, 8], [75.9, 54.7, 11, 5]], sal: [[50.4, 37.6, 12, 7, 100], [50.4, 8, 9, 9]], ras: [[77.4, 17.8, 12, 10], [48.4, 14.2, 3.6, 0]], megalodon: [[25.5, 44.8, 11.5, 1], [77.9, 44.8, 11.5, 1]] };
  // guru di Pilih Guru: [warna, suasana latar, ruang kosong di atas kepala]
  const GURU = { varuna: ['#38a3f1', 7, .015], han: ['#f97316', 6, .015], mahasura: ['#34d399', 8, .253], nerovant: ['#f5b041', 6, .015], vermor: ['#e11d48', 6, .285], grace: ['#e11d5c', 11, .015], kaudira: ['#a78bfa', 10, .015], nyxara: ['#10b981', 8, .05], kohaku: ['#fb7155', 11, .015],
    galvann: ['#3b82f6', 1, .015], kairon: ['#fb8c2b', 6, .015], naevira: ['#5eead4', 9, .062], aurel: ['#a855f7', 1, .015], ryuzar: ['#93c5fd', 2, .015], varkhan: ['#38a3f1', 8, .015], thalassor: ['#38bdf8', 1, .015], nori: ['#4ade80', 5, .183],
    vaelkris: ['#f43f5e', 3, 0.015], duya: ['#4ade80', 5, 0.12], stoma: ['#c084fc', 1, 0.015], neotra: ['#38bdf8', 8, 0.015], pagu: ['#34d399', 5, 0.015], sal: ['#fb923c', 7, 0.016], ras: ['#a78bfa', 10, 0.015], megalodon: ['#22d3ee', 1, 0.015], elver: ['#a5e3f5', 9, 0.015], thalvor: ['#5fc3e4', 12, 0.05] };
  var AC = null, bus = null, bisu = false;
  var AWAL = '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n', DERAU = 'float H(float n){return fract(sin(n*12.9898)*4375.5453);}float N(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(H(i),H(i+1.),f);}' +
    'float N2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=i.x+i.y*57.;return mix(mix(H(n),H(n+1.),f.x),mix(H(n+57.),H(n+58.),f.x),f.y);}float fb(vec2 p){return N2(p)*.55+N2(p*2.1+3.)*.3+N2(p*4.3+7.)*.15;}mat2 R(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}';
  // browser membuang cahaya di piksel beralfa 0 → tepinya tampak terpotong. P1 menjaga alfa >= warna, plus derau halus supaya gradasi tidak bergaris
  var P1 = 'vec4 P1(vec3 c,float a){c=max(c,0.);a=clamp(max(a,max(c.r,max(c.g,c.b))),0.,1.);float n=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.*step(.0005,a);return vec4(min(c,1.)+n,a+n);}';
  var VS = 'attribute vec2 a;uniform vec2 uR,uP,uS;uniform mediump float uB;varying vec2 p;void main(){p=vec2(a.x*1.3-.15,a.y*1.12-.02);vec2 q=uP+vec2((p.x-.5)*uS.x,p.y*uS.y*uB);gl_Position=vec4(q/uR*2.-1.,0.,1.);}';
  var FS = '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n' + P1 + 'varying vec2 p;uniform sampler2D uT,uG;uniform vec3 uC;uniform vec2 uX;uniform mediump float uB;uniform float t,uO,uF,uK,uL,uH,uJ,uN;' + DERAU +
    'vec4 g(vec2 q){q.y=q.y*(1.-uK)+uK;vec2 s=step(vec2(0.),q)*step(q,vec2(1.));return texture2D(uT,q)*s.x*s.y;}' +
    'vec3 m(vec2 q){return texture2D(uG,(q+vec2(.15,.02))/vec2(1.3,1.12)).rgb;}' + // peta cahaya: R sinar luar, G tepi halus, B titik jurus
    'void main(){vec2 q=p;float h=q.y,x=q.x-.5,w=smoothstep(.09,.46,abs(x)),b=sin(t*1.6)*.007;' +
    'if(uB<0.)q.x+=sin(h*46.+t*2.6)*(.004+h*.03);' + // riak pantulan
    'q.x+=(sin(h*8.-t*1.7+x*5.)*.6+sin(h*17.+t*1.15)*.3)*.013*w*smoothstep(.05,.4,h);' + // kain, rambut
    'q.y+=cos(x*9.+t*1.3)*.006*w*smoothstep(.05,.3,h);' +
    'q.y/=1.+b*smoothstep(.08,.7,h);float d=(h-.62)/.16;q.x=.5+(q.x-.5)/(1.+b*1.1*exp(-d*d));' + // napas
    'q.x-=uL*h*h;' + // condong saat bergerak
    'vec4 c=g(q);float a=c.a;vec3 z=c.rgb;' +
    'if(uB>0.){vec3 n=g(q+vec2(uX.x,0.)).rgb+g(q-vec2(uX.x,0.)).rgb+g(q+vec2(0.,uX.y)).rgb+g(q-vec2(0.,uX.y)).rgb;z=clamp(z+(z*4.-n)*.22,vec3(0.),vec3(a));}' + // penajaman detail
    'vec3 k=m(q);float e=a*clamp((m(q-vec2(.012,.010)).g-m(q+vec2(.012,.010)).g)*1.5,0.,1.);e=e*e*(3.-2.*e);' + // cahaya tepi lembut dari kanan atas
    'float f=a*smoothstep(.97,.55,k.g);' +
    'float y=pow(.5+.5*sin(q.x*19.+sin(q.y*13.+t*.9)*2.2+t*.7),6.)*pow(.5+.5*sin(q.y*15.-t*.8+sin(q.x*11.)*2.),2.);' + // cahaya air
    'vec3 r=z*(.84+.24*uF)*(.88+.2*h);r+=z*vec3(.55,.85,1.)*y*(.25+.3*uF);' +
    'r+=mix(vec3(.55,.8,1.),uC,.5)*(e*.62+f*.16)*(.25+.75*uF);' +
    'r+=(vec3(a)-r)*clamp(z*k.b*(.75+.3*sin(t*2.7)+uJ*.8)*(.3+.7*uF),0.,.7);' + // bagian yang memang bercahaya menyala
    'r=mix(vec3(.02,.09,.2)*a,r,.5+.5*uH);' + // kabut kedalaman
    'vec3 A=vec3(0.);if(uN>.5&&uB>0.){float M=0.;for(int i=0;i<6;i++){float s=float(i)/6.;vec4 j=g(q+vec2((fb(vec2(q.x*8.+s*2.,q.y*6.-t*.9))-.5)*.11*s,-s*.1));M+=smoothstep(.08,.34,j.b-j.r)*smoothstep(.42,.78,j.b)*(1.-s*.8);}' + // api biru abadi: tumbuh ke atas dari sisik biru naga itu sendiri, jadi selalu menempel pada bentuknya
      'M=min(1.,M/2.6);float n=fb(vec2(q.x*13.+sin(q.y*9.-t)*.4,q.y*9.-t*1.5)),l=M*smoothstep(.3,.78,n+M*.22);A=(mix(vec3(.04,.26,1.),vec3(.5,.93,1.),l*l)*l*(.85-.6*a)+vec3(.03,.2,.6)*M*(1.-a)*.55)*(.35+.65*uF)*(1.+uJ*.5);}' +
    'float u=uB>0.?k.r*(1.-a)*uF*(.2+.05*sin(t*2.)+uJ*.2):0.;' +
    'float v=uB<0.?.34*pow(max(0.,1.-h*4.4),1.6):1.;vec3 k2=(min(r,vec3(a))+uC*u+A)*uO*v;gl_FragColor=P1(k2,a*uO*v);}';
  // jurus di bola tongkat, senjata, mata: tiap jenis punya gerak sendiri; semuanya memudar sebelum tepi bidang supaya tidak pernah terlihat terpotong
  var VK = 'attribute vec2 a;uniform vec2 uR,uP;uniform float uS;varying vec2 d;void main(){d=a*2.-1.;gl_Position=vec4((uP+d*uS)/uR*2.-1.,0.,1.);}';
  var FK = AWAL + P1 + 'varying vec2 d;uniform vec3 uC;uniform float t,uI,uE,uJ,uA,uY;' + DERAU + 'void main(){float r=length(d),v=max(0.,1.-r),W=smoothstep(1.,.6,r),L=0.,P=0.,c=exp(-r*r*46.),h=v*v*v*.4;vec3 K=uC;' +
    'if(uE>13.5){K=vec3(.1,.5,1.);float y=(d.y+.34)/1.05,f=fb(vec2(d.x*4.5,d.y*3.2-t*1.9)),z=fb(vec2(d.x*8.+4.,d.y*5.-t*3.1)),x=d.x+(f-.47)*.5*smoothstep(0.,.5,y),w=.2*pow(max(0.,1.-y),.75)*smoothstep(-.16,.1,y)+.004,e=exp(-x*x/(w*w)*1.1)*smoothstep(-.17,.02,y)*smoothstep(1.,.25,y+(1.-f)*.45);' +
      'L=e*(.7+1.5*f)*1.3+exp(-dot(d-vec2(0.,-.22),d-vec2(0.,-.22))*9.)*.3;P=e*e*smoothstep(.75,.0,y)*(.45+z)*.95;}' + // api biru di telapak tangan
    'else if(uE>12.5){vec2 q=R(uA)*d;K=vec3(.1,.5,1.);float B=uJ,x=max(0.,q.x),l=.016+pow(x,.85)*.3,f=fb(vec2(x*6.-t*4.6,q.y/l*.9+t*.3)),z=fb(vec2(x*13.-t*7.5,q.y/l*2.+5.)),y=q.y/l+(f-.47)*.75*smoothstep(0.,.3,x),m=smoothstep(-.012,.03,q.x)*smoothstep(B*1.25,B*1.25-.55,x+f*.12)*smoothstep(.98,.62,r);' +
      'float e=exp(-y*y*1.25)*m*B;L=e*(.75+1.5*f*f+.7*z*z)*1.45+exp(-r*r*110.)*B*.7;P=exp(-y*y*4.2)*m*B*exp(-x*1.5)*(.75+.7*z)*1.15+exp(-r*r*850.)*B;W*=smoothstep(uY*.1,uY*1.5,gl_FragCoord.y);}' + // napas Vrakon: api biru besar yang mengalir halus; uJ = kekuatan semburan, serempak dengan auman di VO
    'else if(uE<.5){L=h;P=c+(max(0.,1.-abs(d.y)*22.)*max(0.,1.-abs(d.x)))*v*v*.8;}' + // mata
    'else if(uE<1.5){L=h*1.2;P=c*.9;for(int i=0;i<5;i++){float k=float(i),s=floor(t*6.+k*.37)*3.1+k*17.;vec2 q=R(H(s)*6.283)*d;float y=(N(q.x*7.+s)-.5)*.6*q.x+(N(q.x*21.+s)-.5)*.14*smoothstep(0.,.2,q.x),b=max(0.,.011/(abs(q.y-y)+.008)-.08)*step(0.,q.x)*smoothstep(.95,.1,q.x)*(.4+.6*H(s+5.));L+=b;P+=b*.6;}}' + // petir
    'else if(uE<2.5){vec2 q=R(t*.13)*d;float a=mod(atan(q.y,q.x)+.5236,1.0472)-.5236,x=r*cos(a),y=abs(r*sin(a)),z=.007/(y+.007)*smoothstep(.8,.05,x);for(int i=0;i<3;i++){float b=.2+float(i)*.15;z+=.006/(abs(y-(x-b)*1.3)+.007)*step(b,x)*smoothstep(b+.17,b,x);}z*=.75+.25*sin(t*1.6);' + // kristal beku
      'vec2 g=d*8.+vec2(sin(t*.6)*.4,t*.7),n=floor(g);float m=H(n.x+n.y*31.);z+=smoothstep(.22,0.,length(fract(g)-.5-(vec2(m,H(m*9.))-.5)*.5))*step(.55,m)*(.5+.5*sin(t*4.+m*40.))*.8;L=h*.8+z*.55+fb(d*3.+t*.2)*v*v*.35;P=c*.6+z*.5;}' +
    'else if(uE<3.5){vec2 q=R(r*1.6-t*.25)*d;float f=fb(q*2.3+vec2(t*.1,-t*.35));L=f*f*3.*v+h*.5;P=c*.45;}' + // kabut
    'else if(uE<4.5){vec2 q=R(uA)*d;float x=fract(t*.3)*2.8-1.4,e=q.x-x,y=q.y*q.y;L=exp(-y*2400.)*.3+exp(-e*e*26.)*exp(-y*900.)*.8;P=exp(-e*e*160.)*exp(-y*1500.)*1.2+exp(-e*e*2600.)*exp(-y*34.)*.75+uJ*0.+exp(-y*3000.)*uJ*step(.001,uJ)*(1.-uJ)*2.4;}' + // kilat menyapu bilah
    'else if(uE<5.5){L=h*.7;P=c*.25;for(int i=0;i<8;i++){float k=float(i),T=fract(t*(.15+H(k)*.14)+H(k+3.)),a=.05+H(k+5.)*.09;vec2 q=d-vec2((H(k+9.)-.5)*1.15+sin(t*2.+k)*.06,-.6+T*1.35);float e=length(q),f=sin(T*3.1416);L+=(smoothstep(.022,0.,abs(e-a))*.75+smoothstep(a,0.,e)*.12)*f;P+=exp(-dot(q-a*vec2(-.4,.4),q-a*vec2(-.4,.4))*1500.)*f;}}' + // gelembung
    'else if(uE<6.5){L=h+fb(d*3.2+vec2(0.,-t*1.9))*v*v*1.1;P=c*.8;for(int i=0;i<12;i++){float k=float(i),T=fract(t*(.35+H(k)*.4)+H(k+2.)),a=H(k+7.)*6.283;vec2 q=d-vec2(cos(a),sin(a))*T*.62-vec2(sin(t*3.+k)*.04,T*T*.3);float e=exp(-dot(q,q)*1500.)*(1.-T);L+=e*1.3;P+=e*.7;}}' + // bara
    'else if(uE<7.5){vec2 q=R(uA)*d,g=q-vec2(.39,0.);K=vec3(1.,.66,.2);float x=fract(t*.36)*2.5-1.05,e=q.x-x,o=length(g*vec2(1.,1.25)),b=exp(-pow((x-.42)*3.4,2.)),y=q.y*q.y;' +
      'L=exp(-o*o*20.)*(.42+.1*sin(t*2.)+b*.75)+(exp(-y*5200.)*exp(-e*e*30.)+exp(-y*600.)*exp(-e*e*90.)*.4+exp(-y*5200.)*step(e,0.)*exp(e*3.5)*.35)*smoothstep(.68,.5,q.x);' + // kilau naik di sepanjang tongkat
      'P=exp(-y*7000.)*exp(-e*e*160.)*smoothstep(.68,.5,q.x)+exp(-o*o*300.)*(.25+b*.9)+(max(0.,1.-abs(g.x)*60.)*exp(-g.y*g.y*70.)+max(0.,1.-abs(g.y)*60.)*exp(-g.x*g.x*40.))*b*.7;' + // saat tiba di trisula: ledakan emas bersilang
      'L+=exp(-abs(d.x+.075)*30.)*smoothstep(.3,.5,d.y)*smoothstep(1.,.5,d.y)*(.22+b*.6);}' + // sorot emas ke langit
    'else if(uE<8.5){float a=atan(d.y,d.x),n=.7+.6*N2(d*5.+t),w=pow(.5+.5*sin(a*2.+r*12.-t*3.),6.)*exp(-pow((r-.4)*5.5,2.))*.8*n+pow(.5+.5*sin(a*3.-r*15.-t*2.2),9.)*exp(-pow((r-.6)*8.,2.))*.5*n;L=h+w;P=c*.8+w*.35;}' + // pusaran air
    'else if(uE<9.5){float a=atan(d.y,d.x),q=pow(.5+.5*sin(a*7.+t*.5)*sin(a*11.-t*.35),3.);L=h+q*v*v*1.6+exp(-pow((r-.5)*24.,2.))*.35;P=c+q*v*v*v*.7;}' + // cahaya suci
    'else if(uE<10.5){float a=atan(d.y,d.x);L=h*.8+pow(.5+.5*sin(a*2.-log(r+.05)*4.+t*.9),4.)*v*v*.7;P=c*.7;for(int i=0;i<10;i++){float k=float(i),b=k*2.399+t*(.5-k*.03),m=.14+.068*k;vec2 q=d-vec2(cos(b),sin(b)*.8)*m;float z=pow(.5+.5*sin(t*2.6+k*2.),3.);P+=(exp(-dot(q,q)*3200.)+max(0.,1.-abs(q.x)*70.)*max(0.,1.-abs(q.y)*10.)*.6+max(0.,1.-abs(q.y)*70.)*max(0.,1.-abs(q.x)*10.)*.6)*z;}K=mix(uC,.55+.45*cos(vec3(0.,2.1,4.2)+a+t*.6),.45);}' + // bintang
    'else{L=h*.6;P=c*.3;for(int i=0;i<9;i++){float k=float(i),b=k*.7+t*(.45+H(k)*.25);vec2 q=R(b*1.7+k)*(d-vec2(cos(b)*(.3+.32*H(k+4.)),sin(b)*.36+sin(t*.9+k)*.14));float e=length(q*vec2(1.,2.3+sin(t*2.+k)));L+=smoothstep(.11,.05,e)*.85;P+=smoothstep(.06,.0,e)*.35;}}' + // kelopak
    'gl_FragColor=P1((K*L+mix(uC,vec3(1.),.78)*P)*W*uI,0.);}';
  // latar: cahaya & suasana mengikuti hero yang masuk; dua suasana dicampur menurut jaraknya ke tengah sehingga perpindahan menyatu
  var VL = 'attribute vec2 a;void main(){gl_Position=vec4(a*2.-1.,0.,1.);}';
  var FL = AWAL + P1 + 'uniform vec2 uR,uP;uniform vec3 uC;uniform float t,uF,uJ,uE,uE2,uM;uniform vec4 uQ;' + DERAU + 'vec2 u,c;' +
    'float S(float e){float L=0.;' +
    'if(e<1.5){float s=floor(t*.5),l=fract(t*.5),x=uP.x+(H(s+2.)-.5)*uR.x/uR.y*.95,y=(N(u.y*6.+s*9.)-.5)*.26+(N(u.y*24.+s)-.5)*.05,b=abs(u.x-x-y);L=(.004/(b+.003)*.8*smoothstep(uP.y-.02,uP.y+.12,u.y)+.16*exp(-abs(u.x-x)*2.2))*exp(-l*6.)*smoothstep(0.,.03,l)*step(.3,H(s))+pow(fb(u*vec2(2.,4.)+vec2(t*.07,0.)),2.)*.35*smoothstep(uP.y,1.,u.y);}' +
    'else if(e<3.5&&e>2.5){float f=fb(vec2(u.x*2.4-t*.07,u.y*4.2+t*.04)+fb(u*3.+t*.05));L=f*f*.85*smoothstep(uP.y+.45,uP.y-.12,u.y);}' +
    'else if(e>6.5&&e<7.5){vec2 q=u*vec2(38.,2.2)-vec2(0.,t*.9);float o=H(floor(q.x))*9.,m=H(floor(q.x)*5.+floor(q.y+o)*3.),y=fract(q.y+o);L=smoothstep(.22,0.,abs(fract(q.x)-.5))*smoothstep(0.,.5,y)*smoothstep(.62,.5,y)*step(.84,m)*.3;' +
      'for(int i=0;i<3;i++){float k=float(i),w=uP.y+.08+k*.24+sin(u.x*(5.+k*2.)+t*(.5+k*.2))*.03+N(u.x*7.+t*.6+k*9.)*.05,z=w-u.y;L+=exp(-abs(z)*70.)*.34+step(0.,z)*exp(-z*14.)*.13;}}' + // hujan yang naik di antara permukaan laut
    'else if(e>7.5&&e<8.5){float k=abs(sin(u.x*15.+sin(u.y*11.+t*.7)*1.6+t*.5)+sin(u.y*18.-sin(u.x*10.-t*.6)*1.7));L=pow(max(0.,1.-k*.62),5.)*.4*smoothstep(1.2,.2,length(c))*(1.-.7*smoothstep(uP.y+.22,uP.y+.38,u.y));}' +
    'else if(e>8.5&&e<9.5){float a=atan(c.y,c.x);L=pow(.5+.5*sin(a*9.+t*.22)*sin(a*14.-t*.17),3.)*smoothstep(.95,.08,length(c))*.6;}' +
    'else if(e>11.5){vec2 q=R(-.22)*u*vec2(46.,2.6)+vec2(0.,t*3.4);float m=H(floor(q.x)*7.+floor(q.y+H(floor(q.x))*9.)*3.);vec2 f=vec2(fract(q.x)-.5,fract(q.y+H(floor(q.x))*9.));L=smoothstep(.2,0.,abs(f.x))*smoothstep(0.,.25,f.y)*smoothstep(.6,.25,f.y)*step(.72,m)*.55;}' +
    'else{for(int i=0;i<3;i++){float k=float(i),z=6.+k*4.5,y=e<2.5||e>10.5?t*(.55+k*.2):e>9.5?0.:-t*(.45+k*.22);vec2 g=u*z+vec2(sin(t*.35+k*2.)*.5+k*3.7,y),n=floor(g),f=fract(g)-.5;float m=H(n.x+n.y*37.+k*11.);f-=(vec2(m,H(m*7.))-.5)*.5;float q=length(f),w=step(e>3.5&&e<5.5?.76:.52,m)*(.9-k*.2);' +
      'if(e<2.5)L+=smoothstep(.13,0.,q)*w*.6;else if(e<5.5){float a=.06+m*.12;L+=(smoothstep(.03,0.,abs(q-a))*.5+smoothstep(a,0.,q)*.12+exp(-dot(f-a*vec2(-.4,.4),f-a*vec2(-.4,.4))*900.)*.6)*w;}' +
      'else if(e<6.5)L+=exp(-q*q*240.)*w*(.6+.5*sin(t*5.+m*50.));else if(e<10.5)L+=(exp(-q*q*700.)+max(0.,1.-abs(f.x)*50.)*max(0.,1.-abs(f.y)*6.)*.5+max(0.,1.-abs(f.y)*50.)*max(0.,1.-abs(f.x)*6.)*.5)*w*pow(.5+.5*sin(t*1.8+m*60.),3.);' +
      'else{f=R(t*(.6+m)+m*9.)*f;L+=smoothstep(.16,.08,length(f*vec2(1.,2.4)))*w*.5;}}if(e<2.5){vec2 b=min(gl_FragCoord.xy,uR-gl_FragCoord.xy)/uR.y;L+=smoothstep(.2,0.,min(b.x,b.y))*fb(u*11.)*.7;}if(e>9.5&&e<10.5)L+=pow(fb(u*2.2+t*.03),2.)*.5;}return L;}' +
    'void main(){u=gl_FragCoord.xy/uR.y;c=u-uP;float r=length(c),f=fb(u*1.7+vec2(t*.04,-t*.03)+fb(u*2.6-t*.05)),E=.3+.7*uF;vec3 z=uC*f*f*.55*E*smoothstep(1.15,.05,r);' +
    'z+=uC*exp(-dot(c-vec2(0.,.12),c-vec2(0.,.12))*9.)*(.08+.26*uF);' + // cahaya di belakang hero
    'vec2 o=u-vec2(uP.x,1.35);float a=atan(o.x,-o.y);z+=mix(vec3(.6,.85,1.),uC,.6)*pow(.5+.5*sin(a*17.+t*.24)*sin(a*29.-t*.33),2.)*smoothstep(.62,0.,abs(a))*smoothstep(uP.y-.1,1.,u.y+.25)*(.07+.27*uF);' + // sorot dari permukaan
    'z+=mix(uC,vec3(1.),.35)*(S(uE)*uM+S(uE2)*(1.-uM))*E*.75;' +
    'vec2 q=(u-uQ.xy)/uQ.zw;float g=length(q),J=step(.001,uJ),j1=1.-pow(1.-uJ,2.2),k=clamp((uJ-.22)/.78,0.,1.),j2=1.-pow(1.-k,2.2);' + // detak: dua riak lahir tepat di lingkaran lantai lalu melebar dengan kemiringan yang sama
    'vec3 T=mix(uC,vec3(1.),.3);z+=T*(exp(-pow((g-1.-j1*2.3)/(.07+j1*.3),2.))*pow(1.-uJ,1.7)*.75+exp(-pow((g-1.-j2*1.5)/(.06+j2*.25),2.))*pow(1.-k,1.7)*step(.001,k)*.45)*J;' +
    'float s=sqrt(max(0.,1.-q.x*q.x)),y=u.y-uQ.y+uQ.w*s;z+=T*smoothstep(1.,.55,abs(q.x))*smoothstep(0.,.02,y)*exp(-y*(5.+uJ*9.))*pow(1.-uJ,2.)*smoothstep(0.,.08,uJ)*.4;' + // tirai cahaya naik dari lingkaran
    'gl_FragColor=P1(z,clamp(.36*uF*smoothstep(.12,.9,r)+.1,0.,.5));}';
  var VP = 'attribute vec4 a;uniform vec2 uR,uP,uS;uniform float t,uD;varying float o;void main(){float l=fract(a.y+t*(.05+a.z*.09));vec2 q=uP+vec2((a.x-.5)*uS.x+sin(t*.8+a.w*40.)*9.*uD,l*uS.y);o=sin(l*3.1416)*(.35+.65*a.z);gl_Position=vec4(q/uR*2.-1.,0.,1.);gl_PointSize=(2.+a.z*5.)*uD;}';
  var FP = AWAL + P1 + 'varying float o;uniform vec3 uC;void main(){float d=length(gl_PointCoord-.5)*2.;float v=pow(max(0.,1.-d),2.)*o;gl_FragColor=P1(mix(uC,vec3(1.),.45)*v,0.);}';
  function mesinLatar(cv) {
    var gl = null, P, U = {}; try { gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' }); } catch (e) {} if (!gl) return null;
    P = gl.createProgram(); [[gl.VERTEX_SHADER, VL], [gl.FRAGMENT_SHADER, FL]].forEach(function (x) { var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); gl.attachShader(P, s); }); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return null;
    ['uR', 'uP', 'uC', 't', 'uF', 'uJ', 'uE', 'uE2', 'uM', 'uQ'].forEach(function (n) { U[n] = gl.getUniformLocation(P, n); }); var a = gl.getAttribLocation(P, 'a');
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0); gl.useProgram(P);
    return { gl: gl, lukis: function (o) { gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.uR, cv.width, cv.height); gl.uniform2f(U.uP, o.x, o.y); gl.uniform3fv(U.uC, o.c); gl.uniform1f(U.t, o.t); gl.uniform1f(U.uF, o.f); gl.uniform1f(U.uJ, o.j); gl.uniform1f(U.uE, o.e); gl.uniform1f(U.uE2, o.e2); gl.uniform1f(U.uM, o.m); gl.uniform4fv(U.uQ, o.q); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } };
  }
  function mesin(cv) {
    var gl = null; try { gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' }); } catch (e) {}
    if (!gl) return null;
    var prog = function (v, f) { var P = gl.createProgram(); [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(function (x) { var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); gl.attachShader(P, s); }); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return null;
      var U = {}; for (var i = 0, n = gl.getProgramParameter(P, gl.ACTIVE_UNIFORMS); i < n; i++) { var nm = gl.getActiveUniform(P, i).name; U[nm] = gl.getUniformLocation(P, nm); } return { p: P, u: U, a: gl.getAttribLocation(P, 'a') }; };
    var A = prog(VS, FS), B = prog(VP, FP), D = prog(VK, FK); if (!A || !B || !D) return null;
    var isi = function (d) { var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); return b; };
    var kotak = isi([0, 0, 1, 0, 0, 1, 1, 1]), biji = [], NB = 54; for (var i = 0; i < NB * 4; i++) biji.push(Math.random()); biji = isi(biji);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    return {
      gl: gl,
      tekstur: function (img) { var T = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, T); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); return T; },
      kilau: function (o) { var u = D.u; gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(D.p); gl.bindBuffer(gl.ARRAY_BUFFER, kotak); gl.enableVertexAttribArray(D.a); gl.vertexAttribPointer(D.a, 2, gl.FLOAT, false, 0, 0); gl.uniform2f(u.uR, cv.width, cv.height); gl.uniform2f(u.uP, o.x, o.y); gl.uniform1f(u.uS, o.s); gl.uniform3fv(u.uC, o.c); gl.uniform1f(u.t, o.t); gl.uniform1f(u.uI, o.i); gl.uniform1f(u.uE, o.e); gl.uniform1f(u.uJ, o.j); gl.uniform1f(u.uA, o.a); gl.uniform1f(u.uY, o.d); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); },
      mulai: function () { gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); },
      hero: function (o) { var u = A.u; gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(A.p); gl.bindBuffer(gl.ARRAY_BUFFER, kotak); gl.enableVertexAttribArray(A.a); gl.vertexAttribPointer(A.a, 2, gl.FLOAT, false, 0, 0); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, o.M); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, o.T); gl.uniform1i(u.uT, 0); gl.uniform1i(u.uG, 1); gl.uniform2f(u.uX, o.px[0], o.px[1]); gl.uniform1f(u.uJ, o.j);
        gl.uniform2f(u.uR, cv.width, cv.height); gl.uniform2f(u.uP, o.x, o.y); gl.uniform2f(u.uS, o.w, o.h); gl.uniform1f(u.uB, o.b); gl.uniform3fv(u.uC, o.c); gl.uniform1f(u.t, o.t); gl.uniform1f(u.uO, o.o); gl.uniform1f(u.uF, o.f); gl.uniform1f(u.uK, o.k); gl.uniform1f(u.uL, o.l); gl.uniform1f(u.uH, o.o); gl.uniform1f(u.uN, o.n);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); },
      partikel: function (o) { var u = B.u; gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(B.p); gl.bindBuffer(gl.ARRAY_BUFFER, biji); gl.enableVertexAttribArray(B.a); gl.vertexAttribPointer(B.a, 4, gl.FLOAT, false, 0, 0); gl.uniform2f(u.uR, cv.width, cv.height); gl.uniform2f(u.uP, o.x, o.y); gl.uniform2f(u.uS, o.w, o.h); gl.uniform1f(u.t, o.t); gl.uniform1f(u.uD, o.d); gl.uniform3fv(u.uC, o.c); gl.drawArrays(gl.POINTS, 0, NB); }
    };
  }
  // peta cahaya kecil per hero (dihitung sekali saat gambar dimuat) + warna asli tiap titik jurus
  function petaCahaya(img, titik, kosong) {
    var W = 112, H = 128, c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }), sx = W / 1.3, sy = H / 1.12, th = sy / (1 - kosong), i, n = W * H; c.width = W; c.height = H;
    x.imageSmoothingQuality = 'high'; x.drawImage(img, 0.15 * sx, 0.1 * sy, sx, th); x.clearRect(0, 1.1 * sy, W, H);
    var D = x.getImageData(0, 0, W, H), d = D.data, a = new Float32Array(n), e = new Float32Array(n); for (i = 0; i < n; i++) a[i] = d[i * 4 + 3] / 255;
    var warnaTitik = titik.map(function (p) { var px = (0.15 + p[0] / 100) * sx, py = 0.1 * sy + p[1] / 100 * th, r = Math.max(2, p[2] / 100 * sx), s = [0, 0, 0], b = 0.0001;
      for (var y = Math.max(0, Math.floor(py - r)); y <= Math.min(H - 1, py + r); y++) for (var k = Math.max(0, Math.floor(px - r)); k <= Math.min(W - 1, px + r); k++) { var q = Math.hypot(k - px, y - py) / r; if (q >= 1) continue; var o = (y * W + k) * 4, R = d[o] / 255, G = d[o + 1] / 255, B = d[o + 2] / 255, mx = Math.max(R, G, B), v = a[y * W + k] * mx * mx * (0.15 + mx - Math.min(R, G, B)); s[0] += R * v; s[1] += G * v; s[2] += B * v; b += v; e[y * W + k] = Math.max(e[y * W + k], Math.max(0, mx - 0.42) / 0.58 * a[y * W + k] * (1 - q * q)); }
      var z = Math.max(s[0], s[1], s[2], 0.0001); return s.map(function (v) { return Math.pow(v / z, 1.5); }); });
    var kabur = function (s, r) { var t = new Float32Array(n), u = new Float32Array(n), y, k, j, v; for (y = 0; y < H; y++) for (k = 0; k < W; k++) { v = 0; for (j = -r; j <= r; j++) if (k + j >= 0 && k + j < W) v += s[y * W + k + j]; t[y * W + k] = v / (2 * r + 1); }
      for (y = 0; y < H; y++) for (k = 0; k < W; k++) { v = 0; for (j = -r; j <= r; j++) if (y + j >= 0 && y + j < H) v += t[(y + j) * W + k]; u[y * W + k] = v / (2 * r + 1); } return u; };
    var g = kabur(kabur(a, 1), 1), l = kabur(kabur(kabur(a, 4), 4), 3); e = kabur(e, 1);
    for (i = 0; i < n; i++) { var kx = i % W, ky = (i - kx) / W, tp = Math.min(1, Math.min(kx, W - 1 - kx, ky) / 7); d[i * 4] = l[i] * 255 * tp; d[i * 4 + 1] = g[i] * 255; d[i * 4 + 2] = e[i] * 255; d[i * 4 + 3] = 255; }
    x.putImageData(D, 0, 0); return { c: c, w: warnaTitik };
  }
  var warna = function (h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16) / 255; }); };

  /* ---------- Suara: hanya setelah pengguna mengetuk ---------- */
  const VO = {}; let bicara = null;
  function siap() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch { return Promise.resolve(false); } const k = AC.createDynamicsCompressor(); bus = AC.createGain(); bus.gain.value = .34; bus.connect(k); k.connect(AC.destination); } return AC.state === 'running' ? Promise.resolve(true) : AC.resume().then(() => true, () => false); }
  const muat = k => VO[k] ||= (async () => { const u = Lab.berkas(`suara/${k}.mp3`); let b; if (u.startsWith('data:')) { const x = atob(u.split(',')[1]), a = new Uint8Array(x.length); for (let i = 0; i < x.length; i++) a[i] = x.charCodeAt(i); b = a.buffer; } else b = await (await fetch(u)).arrayBuffer(); return AC.decodeAudioData(b); })().catch(() => null);
  function diam() { if (bicara) { try { bicara.stop(); } catch {} bicara = null; } }
  async function bunyi(k, f = k) { if (bisu || !await siap()) return; diam(); const b = await muat(f); if (!b || bisu) return; diam(); const s = bicara = AC.createBufferSource(), g = AC.createGain(); s.buffer = b; g.gain.value = .9; s.connect(g); g.connect(AC.destination); s.start(); }

  /* ---------- Panggung satu hero ---------- */
  const hemat = matchMedia('(prefers-reduced-motion: reduce)').matches; let P = null;
  const LATIN = { cyst: 'Artemia franciscana', dov: 'Daphnia magna', vermor: 'Chironomus spp.', grace: 'Gracilaria spp.' }, URUT = Object.keys(HERO);
  const IK = { on: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>', off: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9.500l5 5M22 9.500l-5 5"/>', jeda: '<path d="M8 5v14M16 5v14"/>', main: '<path d="M7 5l12 7-12 7z"/>' }, ikn = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IK[k]}</svg>`;
  function jurus(G, x, n, hx, y0, ww, hh, jam, dt, ledak) { TITIK[n].forEach((p, m) => { const j = p[3], l = j === 4; G.kilau({ d: y0, x: hx + (p[0] / 100 - .5) * ww, y: y0 + (1 - p[1] / 100) * hh, s: p[2] / 100 * ww * (l ? 1.15 : j === 7 ? 7 : j === 3 ? 3.3 : j ? 2.7 : 2.6) * (l || j === 7 ? 1 : 1 + ledak * .35), a: (p[4] || 0) * Math.PI / 180, c: x.w[m], t: jam + m, i: .65 * (.8 + .2 * Math.sin(jam * 2.7 + m * 2.1)) * (1 + ledak * .8) * (j ? 1.15 : .8), e: j, j: dt < .9 ? dt / .9 : 0 }); }); }
  function panggung(el) {
    if (P) { P.ukur(); return; }
    el.innerHTML = `<div class="pg"><canvas class="hl" aria-hidden="true"></canvas><canvas class="hh" aria-hidden="true"></canvas></div><div class="pgt"><div class="hn" aria-live="polite"><b></b><i></i><span></span></div><div class="hal2"><button class="hb" aria-label="Suara hero"></button><button class="hj" aria-label="Geser otomatis"></button></div></div><div class="hs" role="group" aria-label="Pilih hero">${URUT.map(k => `<button data-k="${k}" aria-label="${LATIN[k]}, hero ${HERO[k][0]}" style="--c:${HERO[k][2]}"><img src="${Lab.berkas(`hero/${k}.webp`)}" alt=""><span>${HERO[k][0]}</span></button>`).join('')}</div>`;
    const pg = el.querySelector('.pg'), cl = el.querySelector('.hl'), ch = el.querySelector('.hh'), G = mesin(ch), B = G && mesinLatar(cl), TX = {}; let k = 'cyst', lama = null, arah = 1, geser = 1, seret = 0, jam = 0, lalu = 0, tiba = -9, mulai = 0, tampak = true, otomatis = !hemat, tunggu = 0;
    if (!G) { ch.remove(); const i = new Image(); i.className = 'hp'; i.alt = ''; pg.prepend(i); }
    const tex = n => { if (!G || TX[n]) return; const im = new Image(); TX[n] = {}; im.onload = () => { const q = petaCahaya(im, TITIK[n], 0); TX[n] = { T: G.tekstur(im), M: G.tekstur(q.c), w: q.w, px: [1 / im.width, 1 / im.height] }; gambar(); }; im.src = Lab.berkas(`hero/${n}.webp`); };
    const pilih = (n, suara, a) => { if (n !== k) { lama = k; arah = a || (URUT.indexOf(n) > URUT.indexOf(k) ? 1 : -1); geser = hemat ? 1 : 0; } k = n; tiba = jam; mulai = jam; tunggu = 0; const h = HERO[k]; el.style.setProperty('--kc', h[2]); el.classList.remove('gn'); el.offsetWidth; el.classList.add('gn'); el.querySelector('.hn b').textContent = LATIN[k]; el.querySelector('.hn i').textContent = `${h[0]}, ${h[1]}`; el.querySelector('.hn span').innerHTML = `<a href="#${h[5]}">${h[3]}</a>, ${h[4]}.`; el.querySelectorAll('.hs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); if (!G) el.querySelector('.hp').src = Lab.berkas(`hero/${k}.webp`); else { tex(k); setTimeout(() => tex(URUT[(URUT.indexOf(k) + 1) % 4]), 400); } if (suara) bunyi(k); if (hemat) gambar(); };
    const lanjut = (a, s) => pilih(URUT[(URUT.indexOf(k) + a + 4) % 4], s, a);
    const ukur = () => { const W = pg.clientWidth, H = pg.clientHeight, d = Math.min(devicePixelRatio || 1, 1.75); if (!W || !G) return; ch.width = W * d; ch.height = H * d; if (B) { cl.width = W * .55; cl.height = H * .55; } gambar(); };
    // Satu hero pada pergeseran dx (satuan lebar panggung). Gambar mengisi hampir seluruh tinggi panggung.
    function satu(n, dx, W, H) {
      const x = TX[n], h = HERO[n], c = warna(h[2]), dt = jam - tiba, ledak = n === k ? Math.exp(-dt * 2.2) : 0, hh = Math.min(H * .96, W * 1.32) * Math.min(1, h[7] + .06) * (n === "cyst" || n === "vermor" ? 1.12 : 1) * (1 + .03 * Math.sin(Math.min(Math.PI, dt * 8))), ww = hh * .75, hx = W * (.5 + dx), y0 = H * .02; if (!x?.T || Math.abs(dx) > 1.1) return;
      [-1, 1].forEach(b => { G.hero({ T: x.T, M: x.M, px: x.px, j: ledak, x: hx, y: y0, w: ww, h: hh, b, c, t: jam, o: 1, f: 1, k: 0, l: 0, n: 0 }); if (b > 0) jurus(G, x, n, hx, y0, ww, hh, jam, dt, ledak); });
    }
    function gambar() {
      if (!G || !ch.width) return; const W = ch.width, H = ch.height, h = HERO[k], c = warna(h[2]), dt = jam - tiba, q = geser < 1 ? 1 - (1 - geser) ** 3 * Math.cos(geser * 4.2) : 1, s = seret / pg.clientWidth, hh = H * .98 * h[7], ww = hh * .75;
      if (B) B.lukis({ x: W / H * .5, y: .42, c, t: jam, f: 1 + .35 * Math.exp(-dt * 2.5), j: dt < 1.7 ? dt / 1.7 : 0, q: [W / H * (.5 + s * .3), .1, ww / H * .42, ww / H * .1], e: h[8], e2: h[8], m: 1 });
      G.mulai(); if (lama && geser < 1) satu(lama, -arah * q + s, W, H); satu(k, (geser < 1 ? arah * (1 - q) : 0) + s, W, H); if (s) satu(URUT[(URUT.indexOf(k) + (s < 0 ? 1 : 3)) % 4], s + (s < 0 ? 1 : -1), W, H);
      if (!hemat) G.partikel({ x: W * .5, y: H * .1, w: W * .9, h: H * .85, t: jam, d: Math.max(1, W / pg.clientWidth), c });
    }
    const jalan = t => { requestAnimationFrame(jalan); if (!tampak || document.hidden || !pg.clientWidth) { lalu = t; return; } if (t - lalu < 30) return; const dt = Math.min(.06, (t - lalu) / 1000); lalu = t; jam += dt; if (geser < 1) geser = Math.min(1, geser + dt / .85); if (otomatis && !d) { tunggu += dt; if (tunggu > 7) lanjut(1, !bisu && navigator.userActivation?.hasBeenActive); } gambar(); };
    let d = null; pg.onpointerdown = e => { d = { x: e.clientX, t: Date.now() }; pg.setPointerCapture?.(e.pointerId); }; pg.onpointermove = e => { if (d) { seret = e.clientX - d.x; const n = URUT[(URUT.indexOf(k) + (seret < 0 ? 1 : 3)) % 4]; tex(n); if (hemat) gambar(); } };
    pg.onpointerup = pg.onpointercancel = e => { if (!d) return; const s = seret, w = pg.clientWidth; d = null; if (Math.abs(s) > w * .18) { const a = s < 0 ? 1 : -1; seret = 0; lanjut(a, 1); geser = hemat ? 1 : Math.min(.45, Math.abs(s) / w * .5); } else { if (Math.abs(s) < 6 && e.type === 'pointerup') { tiba = jam; bunyi(k); seret = 0; } else if (hemat) { seret = 0; gambar(); } else Gaya.pegas(s, 0, 0, v => { if (!d) seret = v; }); } };
    if ('IntersectionObserver' in window) new IntersectionObserver(e => { tampak = e[e.length - 1].isIntersecting; if (!tampak) diam(); }).observe(pg);
    el.querySelectorAll('.hs button').forEach(b => b.onclick = () => pilih(b.dataset.k, 1)); const hb = el.querySelector('.hb'), hj = el.querySelector('.hj'), tb = () => { hb.innerHTML = ikn(bisu ? 'off' : 'on'); hb.setAttribute('aria-pressed', !bisu); hj.innerHTML = ikn(otomatis ? 'jeda' : 'main'); hj.setAttribute('aria-pressed', otomatis); };
    hb.onclick = () => { bisu = !bisu; tb(); if (bisu) diam(); else bunyi(k); }; hj.onclick = () => { otomatis = !otomatis; tunggu = 0; tb(); }; tb(); pg.tabIndex = 0; pg.setAttribute('role', 'group'); pg.setAttribute('aria-label', 'Hero pakan alami, geser atau pakai tombol panah'); pg.onkeydown = e => { if (e.key === 'ArrowRight') lanjut(1, 1); if (e.key === 'ArrowLeft') lanjut(-1, 1); };
    [ch, cl].forEach(c => c.addEventListener('webglcontextlost', e => e.preventDefault())); pilih('cyst'); new ResizeObserver(ukur).observe(pg); if (!hemat && G) requestAnimationFrame(jalan);
    P = { ukur, gambar, pilih, maju: s => { jam += s; if (geser < 1) geser = Math.min(1, geser + s / .85); gambar(); } };
  }
  /* ---------- Jurus guru: satu kanvas yang dipindah ke dialog yang sedang terbuka ---------- */
  const Q = { jam: 0, tiba: -9, id: null, el: null, TX: {} };
  function lukisGuru() {
    const { G, B, ch, id, jam } = Q, W = ch.width, H = ch.height, g = GURU[id], x = Q.TX[id]; if (!W) return;
    const c = warna(g[0]), dt = jam - Q.tiba, ledak = Math.exp(-dt * 2), hh = Math.min(H * .94 / (1 - g[2]), W * (H > W * 1.7 ? 1.5 : 1.3)) * (1 + .035 * Math.sin(Math.min(Math.PI, dt * 8))), ww = hh * .75, y0 = H > W * 1.7 ? H * .15 : H * .03;
    if (B) B.lukis({ x: W / H * .5, y: .42, c, t: jam, f: 1 + .5 * ledak, j: dt < 1.7 ? dt / 1.7 : 0, q: [W / H * .5, .09, ww / H * .42, ww / H * .1], e: g[1], e2: g[1], m: 1 });
    G.mulai(); if (x?.T) { [-1, 1].forEach(b => G.hero({ T: x.T, M: x.M, px: x.px, j: ledak, x: W * .5, y: y0, w: ww, h: hh, b, c, t: jam, o: 1, f: 1, k: 0, l: 0, n: 0 })); jurus(G, x, id, W * .5, y0, ww, hh, jam, dt, ledak); }
    if (!hemat) G.partikel({ x: W * .5, y: H * .08, w: W * .95, h: H * .9, t: jam, d: Q.d, c });
  }
  const ulang = () => { Q.tiba = hemat ? Q.jam - 9 : Q.jam; };
  // Pasang di el (berisi gambar biasa sebagai cadangan bila WebGL tidak ada).
  function guru(el, id) {
    if (!Q.siap) {
      Q.siap = 1; const n = Q.el = document.createElement('div'); n.className = 'gjr'; n.innerHTML = '<canvas></canvas><canvas></canvas>'; n.setAttribute('aria-hidden', 'true'); [Q.cl, Q.ch] = n.children; Q.G = mesin(Q.ch); Q.B = Q.G && mesinLatar(Q.cl);
      n.childNodes.forEach(c => c.addEventListener('webglcontextlost', e => { e.preventDefault(); n.parentElement?.classList.remove('hidup'); Q.G = null; n.remove(); }));
      if (Q.G) {
        new ResizeObserver(() => { const W = n.clientWidth, H = n.clientHeight; if (!W || !Q.G) return; Q.d = Math.min(devicePixelRatio || 1, 1.75); Q.ch.width = W * Q.d; Q.ch.height = H * Q.d; Q.cl.width = W * .55; Q.cl.height = H * .55; lukisGuru(); }).observe(n);
        let lalu = 0; const jalan = t => { requestAnimationFrame(jalan); if (!Q.G || document.hidden || !n.isConnected || !n.clientWidth) { lalu = t; return; } if (t - lalu < 30) return; Q.jam += Math.min(.06, (t - lalu) / 1000); lalu = t; lukisGuru(); }; if (!hemat) requestAnimationFrame(jalan);
      }
    }
    if (!Q.G) return; Q.id = id; ulang(); el.append(Q.el);
    const hidup = () => { Q.el.parentElement?.classList.add('hidup'); if (hemat) lukisGuru(); };
    if (Q.TX[id]?.T) return hidup(); if (Q.TX[id]) return; Q.TX[id] = {}; const im = new Image();
    im.onload = () => { if (!Q.G) return; const q = petaCahaya(im, TITIK[id], 0); Q.TX[id] = { T: Q.G.tekstur(im), M: Q.G.tekstur(q.c), w: q.w, px: [1 / im.width, 1 / im.height] }; if (Q.id === id) { ulang(); hidup(); } }; im.src = Lab.berkas(`guru/${id}.webp`);
  }
  return { guru, ulang, efek: id => ({ titik: TITIK[id] || [], warna: (HERO[id] || [])[2] || (GURU[id] || [])[0] || '#7ff0e0', FK }), majuGuru: s => { Q.jam += s; if (Q.G) lukisGuru(); }, HERO, panggung, bunyi, diam, get P() { return P; } };
})();

const LAKON = {"varuna":{"p":[430,300],"unsur":"Sea & Bluefire","peran":"Heir of Atlantis","senjata":"Trisula emas","tempat":"Atlantis, di laut yang sangat biru dan sangat sunyi.","kuat":"Silent Bluefire. Apa pun yang ia tatap dapat larut menjadi air laut, jadi ia menatap seperlunya saja.","kata":"","kisah":["Varuna adalah pewaris Atlantis. Ia berjalan bersama Vrakon, naga berapi biru yang lebih mirip sahabat daripada tunggangan.","Tatapannya dapat melarutkan benda menjadi air laut. Karena itu ia menyimpan kain sutra biru di trisulanya, dan lebih suka mendengar daripada memandang."]},"han":{"kuat":"Menjadikan rasa ingin tahu sebagai bahan bakar. Sains adalah kekuatannya untuk membangun.","kisah":["Prof. Han dibuat di dalam tangki kaca pada suatu hari Selasa. Orang-orang menguncinya dan menyebutnya percobaan. Han tidak sempat marah karena terlalu sibuk bertanya.","Begitu bebas, ia pergi mencari api yang mengawali segalanya. Sampai hari ini ia masih mencari, mencatat, dan mengulang. Hanya satu permintaannya: tolong jangan biarkan ia berteriak “Aha!”. Biasanya ia tetap berteriak."]},"mahasura":{"kuat":"Membaca watak air. Siapa pun yang jatuh ke sungainya akan dibawa kembali ke tepian.","kisah":["Orang datang dari jauh untuk menanyakan rahasia terbesarnya. Mahasura menyuruh mereka duduk, lalu menuangkan teh. Katanya, sungailah gurunya; ia hanya bertugas memegangi mantel muridnya.","Seorang murid pernah jatuh enam ribu kali di depan matanya. Mahasura tidak menolong dan tidak menegur, hanya tehnya yang tumpah berkali-kali karena cemas. “Panjatlah,” katanya sambil memalingkan muka. “Aku tidak melihat.”"]},"nerovant":{"kuat":"Menyimpan setiap kisah samudra agar tak ada makhluk yang lupa siapa dirinya.","kisah":["Nerovant bicaranya pelan, tetapi ia tidak pernah lupa. Cangkangnya spiral berisi empat ribu bilik, dan setiap bilik menyimpan satu kenangan: pasang yang pertama, dentang Trident, kelahiran setiap pahlawan.","Bilik tertua bukan tentang laut. Isinya wajah seseorang yang ia cintai. Suatu saat ingatan itu harus dilepas demi menyelamatkan ingatan seluruh laut. Nerovant melepasnya, dan sampai sekarang ia hanya tahu bahwa pernah ada yang hilang."]},"vermor":{"kuat":"Menggenggam ujung rantai yang tidak akan pernah ia lepaskan.","kisah":["Dengarkan bunyi rantai itu. Setiap matanya dulu adalah tangan seseorang. Seekor monster menelan mereka semua, tetapi sampai akhir tak satu pun mau melepaskan genggaman.","Vermor memungut rantai itu dan memegang ujungnya. Ke mana pun monster lari, sampai ke tepi laut sekalipun, ada yang menahannya. Kepada murid yang hampir menyerah ia hanya berkata: aku memegangmu, bertahanlah."]},"grace":{"kuat":"Menjahit karang yang mati dengan benang dari hatinya sampai mekar kembali.","kisah":["Terumbu itu putih seperti tulang. Semua tahu, tetapi tidak ada yang datang. Maka Grace yang datang.","Ia tidak membawa obat. Ia menarik sehelai benang merah dari hatinya sendiri, lalu menjahit laut yang robek itu. Setiap yang disembuhkannya membawa sedikit bagian dirinya. Karena itu Grace selalu meminta satu hal: diamlah sebentar, nanti kau mekar lagi."]},"nyxara":{"kuat":"Bersama bulan, ia menarik laut pasang dan surut dua kali sehari agar setiap pantai bisa bernapas.","kisah":["Nyxara memerintah Emerald Isles. Dengan satu gerakan tangan, ombak naik setinggi gunung. Dulu ia yakin, berkuasa berarti tidak perlu mendengarkan siapa pun.","Sampai suatu hari ia tersinggung, dan sebuah kerajaan tenggelam oleh amarahnya. Setelah itu Nyxara diam seratus tahun, hanya mendengarkan. Sekarang tak ada ombak yang bergerak di wilayahnya sebelum semua suara didengar."]},"kohaku":{"kuat":"Tariannya membangunkan mata air. Setiap tetes laut pernah menjadi bagian dari sungainya.","kisah":["Kohaku tidak lahir sebagai legenda. Ia lahir di kolam lumpur yang sesak, satu dari sepuluh ribu ikan mas kusam yang dibesarkan untuk dijual. Sisiknya kelabu, siripnya robek, dan pemilik kolam memanggilnya “Spare”, si cadangan.","Ia bukan yang terbesar, bukan pula yang tercepat. Namun ada satu hal yang luput dihitung orang: setiap pagi, seburuk apa pun hari kemarin, ia bangun dan berenang lagi. Seribu kali ia jatuh dari air terjun. Pada kali yang keseribu satu, ia sampai di puncak."]},"kairon":{"kuat":"Bersama patrolinya ia menanam, membersihkan, dan menyembuhkan karang, rumah bagi seperempat kehidupan laut.","kisah":["Kairon lahir di keluarga paling riuh di terumbu: selusin ikan badut dalam satu anemon besar. Mereka hidup dengan aturan kuno. Satu keluarga dipimpin satu ratu. Bila sang ratu tiada, jantan terkuat akan berubah dan menggantikannya.","Giliran itu jatuh kepada Kairon. Ia menolak dengan sopan, meninggalkan anemon, lalu menanam terumbunya sendiri dari nol. Kini ia bekerja sambil tertawa, dan karang tumbuh di belakangnya."]},"ryuzar":{"kuat":"Mahkota esnya mendinginkan seluruh dunia, sehingga laut hangat tidak terbakar dan warna terumbu tidak pudar.","kisah":["Tubuh Ryuzar begitu dingin sampai pusaran air membeku dalam satu embusan napasnya. Di lengannya melingkar naga roh dari kristal hidup. Sejak kecil ia dididik untuk diam, tegak, dan sendiri, sebab apa pun yang terlalu lama disentuhnya berubah menjadi es.","Kemudian ia jatuh hati kepada seseorang dari laut yang hangat. Keduanya paham, bertemu berarti saling memadamkan. Maka Ryuzar memilih cara mencintai yang paling sunyi: tetap di utara, dan mengirimkan sejuknya dari jauh."]},"thalassor":{"kuat":"Menjaga cerobong hangat yang memberi laut dalam panas dan mineral.","kisah":["Mula-mula hanya ada air, gelap, dan api di bawah laut. Di Emberdeep, sebuah gunung mengembuskan air hangat ke dalam gelap, dan di kehangatan itu kehidupan pertama menggeliat. Thalassor menyaksikannya. Ia anak pertama sang gunung, dan ia hidup sampai sekarang.","Semua sahabatnya sudah tiada. Semua kerajaan yang dikenalnya sudah menjadi pasir. Thalassor masih menjaga api, dan ia menyayangi setiap makhluk kecil yang lahir dari hangatnya."]},"megalodon":{"kuat":"Selama ia menahan pintu, tidak ada monster yang lolos ke atas.","kisah":["“Lapar” adalah kata pertama yang dikenal Megalodon. Seluruh samudra tercium seperti sarapan. Bagi makhluk sebesar dirinya, menghabiskan laut hanyalah soal waktu.","Karena itu ia memilih tempat paling gelap dan berdiri di depan pintunya. Yang ia tahan bukan hanya monster di dalam, tetapi juga laparnya sendiri. Setiap hari ia menang, meski tidak ada yang melihat."]},"thalvor":{"kuat":"Menjaga Great Conveyor tetap berputar, arus tanpa henti yang membawa hangat, makanan, dan napas ke semua laut.","kisah":["Sebelum menjadi penjaga, Thalvor hanyalah seorang ayah. Pasangannya, Saelin, adalah penyanyi terbaik di kawanan utara. Suaranya sanggup memanggil arus, semudah orang memanggil sahabat. Mereka punya dua anak: Ilka yang tak pernah berhenti bertanya, dan Orrin kecil yang tidur menempel di sisi ayahnya.","Lalu musim dingin menutup laut. Tiga suara masih terdengar bernyanyi di bawah es, kemudian sunyi. Tujuh hari Thalvor menghantam gletser sampai samudra bisa bernapas lagi. Sejak itu ia berdiri di The Northgate, menjaga keluarga siapa pun yang lewat."]}};

// Pilih Guru: hero OctoQuiz menjadi pemandu suara. `ganti` = guru yang membacakan bab selama rekaman guru itu belum ada. `gelar` mengikuti OctoQuiz. `sekolah` = asal hero di halaman Legends OctoQuiz (kaudira, kohaku, nerovant, nyxara, galvann, kairon, naevira, aurel, ryuzar, varkhan, thalassor, nori, vaelkris); sebelas lainnya diambil dari sebutannya karena asalnya belum ditemukan.
const Guru = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = [
    { id: 'varuna', nama: 'Varuna', gelar: 'Heir of Atlantis', sifat: 'Hangat', bidang: 'Silent Bluefire', sekolah: 'Atlantis', ahli: ['Bercerita dengan contoh sehari-hari', 'Membaca tabel dan grafik', 'Mengajak menebak sebelum menjawab'], gaya: 'Hangat, jenaka, dengan sentuhan logat Bali', moto: 'Kita ngobrol saja, ilmunya ikut sendiri.', w: '#1c6fc2', kisah: 'Pewaris Atlantis yang menjadi pemandu buku Pakan Buatan, ditemani Vrakon, naga berapi biru.' },
    { id: 'han', nama: 'Prof. Han', gelar: 'Seeker of the First Flame', sifat: 'Ilmuwan', bidang: 'Endless Invention', sekolah: 'The First Flame', ahli: ['Merancang percobaan', 'Bertanya sampai tuntas', 'Bangkit dari kegagalan'], gaya: 'Penuh semangat dan suka berseru', moto: 'Sains adalah kekuatanku.', w: '#c93a2b', kisah: 'Tubuhnya lahir di dalam tangki kaca. Sejak itu ia mencari jawaban dengan cara bereksperimen.' },
    { id: 'mahasura', nama: 'Mahasura', gelar: 'Sage of the Eternal River', sifat: 'Guru bijak', bidang: 'River Reading', sekolah: 'The Eternal River', ahli: ['Membaca watak air', 'Sabar menunggu', 'Menuntun tanpa memaksa'], gaya: 'Tenang dan bijak', moto: 'Jatuh enam ribu kali, tetaplah mendaki.', w: '#2c8f5b', kisah: 'Pertapa sungai abadi yang membagi kebijaksanaannya sambil menyeduh teh.' },
    { id: 'nerovant', nama: 'Nerovant', gelar: 'The Golden Shield', sifat: 'Ingatan kuat', bidang: 'Ocean Memory', sekolah: 'The Spiral Cliffs', ahli: ['Mengingat setiap kisah', 'Mengenali garis keturunan', 'Melindungi yang lemah'], gaya: 'Berat, dalam, dan mantap', moto: 'Laut mengingat semuanya.', w: '#b9803a', kisah: 'Cangkangnya menyimpan empat ribu bilik ingatan tentang laut.' },
    { id: 'vermor', nama: 'Vermor', gelar: 'Bearer of the Crimson Chain', sifat: 'Tangguh', bidang: 'Unbreakable Will', sekolah: 'The Crimson Chain', ahli: ['Bertahan di tempat gelap', 'Tidak melepas janji', 'Menarik kawan dari dasar'], gaya: 'Tegas dan menyemangati', moto: 'Bertahanlah.', w: '#b3202c', kisah: 'Petarung dari dasar perairan yang tidak pernah melepaskan rantainya.' },
    { id: 'grace', nama: 'Grace', gelar: 'Healer of the Crimson Bloom', sifat: 'Sabar', bidang: 'Reef Healing', sekolah: 'The Crimson Bloom', ahli: ['Menjahit karang yang mati', 'Menumbuhkan taman merah', 'Menenangkan yang takut'], gaya: 'Lembut dan menenangkan', moto: 'Tenang, biar kubantu.', w: '#a3273f', kisah: 'Penyembuh yang menumbuhkan taman merah di sela karang.' },
    { id: 'kaudira', nama: 'Kaudira', gelar: 'Daughter of the Stars', sifat: 'Pemeta data', bidang: 'Star Mapping', sekolah: 'Starfall Atoll', ahli: ['Membaca letak bintang', 'Memetakan arus', 'Menemukan jalan'], gaya: 'Ceria dan ingin tahu', moto: 'Setiap titik punya tempat di peta.', w: '#7c6bc9', kisah: 'Pembuat peta samudra dari Starfall Atoll, murid Meroe.' },
    { id: 'nyxara', nama: 'Nyxara', gelar: 'The Emerald Empress', sifat: 'Pemimpin', bidang: 'Tide Weaving', sekolah: 'Emerald Isles', ahli: ['Menenun pasang', 'Menjaga keteraturan', 'Memimpin dengan tenang'], gaya: 'Anggun dan berwibawa', moto: 'Pasang tunduk pada yang memahaminya.', w: '#12805c', kisah: 'Penenun pasang dari Emerald Isles yang tidak menua.' },
    { id: 'kohaku', nama: 'Kohaku', gelar: 'The Lotus Dancer', sifat: 'Pantang menyerah', bidang: 'Spring Awakening', sekolah: 'Lotus Skyfalls', ahli: ['Membangunkan mata air', 'Menari melawan arus', 'Bangkit setiap kali jatuh'], gaya: 'Riang seperti teman sebaya', moto: 'Kalau jatuh, berenanglah lagi.', w: '#d4543a', kisah: 'Jatuh seribu kali di air terjun, lalu berenang seribu satu kali.' },
    { id: 'galvann', nama: 'Galvann', gelar: 'The Cobalt Claw', sifat: 'Pengasuh', bidang: 'Cradle Guard', sekolah: 'Cobalt Mangroves', ahli: ['Merawat yang kecil', 'Menjaga persemaian', 'Tahu kapan harus melepas'], gaya: 'Bersuara lembut dan melindungi', moto: 'Tidak ada anak laut yang sendirian.', w: '#2563c9', kisah: 'Penjaga persemaian bakau yang merawat anak-anak laut sampai siap ke lautan lepas.', ganti: 'han' },
    { id: 'kairon', nama: 'Kairon', gelar: 'Heart of the Reef', sifat: 'Asyik', bidang: 'Reef Growing', sekolah: 'Anemone Gardens', ahli: ['Menanam karang', 'Menggerakkan tim', 'Menghidupkan suasana'], gaya: 'Jenaka dan mengajak bergerak', moto: 'Aku memilih menjadi diriku sendiri.', w: '#d9650f', kisah: 'Tukang kebun terumbu yang menanam dan merawat karang bersama patrolinya.', ganti: 'han' },
    { id: 'naevira', nama: 'Naevira', gelar: 'Rider of the Wind', sifat: 'Pemandu', bidang: 'Path Finding', sekolah: 'Pearlwind Strait', ahli: ['Mengingat jalan laut', 'Menunggangi arus', 'Mengantar pulang'], gaya: 'Tenang dan memandu', moto: 'Ikuti arusku, kau akan sampai.', w: '#0f8f86', kisah: 'Ia mengingat semua jalan laut dan memandu paus, penyu, dan pari pulang.', ganti: 'grace' },
    { id: 'aurel', nama: 'Aurel', gelar: 'The Lightning Queen', sifat: 'Pencerah', bidang: 'Storm Lighting', sekolah: 'Violet Glow Bay', ahli: ['Menjinakkan petir', 'Menerangi laut malam', 'Terlahir kembali'], gaya: 'Dramatis dan memikat', moto: 'Ikuti cahaya ungu.', w: '#7a35b8', kisah: 'Penjaga lampu laut malam yang sudah empat puluh kali terlahir kembali.', ganti: 'grace' },
    { id: 'ryuzar', nama: 'Ryuzar', gelar: 'The Ice Prince', sifat: 'Serius', bidang: 'Deep Freeze', sekolah: 'Crystal Crown', ahli: ['Mendinginkan samudra', 'Berpikir jernih', 'Menjaga dari jauh'], gaya: 'Dingin, rapi, dan teliti', moto: 'Dinginku menjaga dunia tetap hidup.', w: '#4a73c4', kisah: 'Penjaga dingin yang membuat laut hangat tidak pernah terbakar.', ganti: 'han' },
    { id: 'varkhan', nama: 'Varkhan', gelar: 'The Shark King', sifat: 'Berprinsip', bidang: 'Prey Sensing', sekolah: 'The Apex Current', ahli: ['Membaca jejak mangsa', 'Mengambil secukupnya', 'Memegang prinsip'], gaya: 'Tegas dan berprinsip', moto: 'Ambil secukupnya, tidak lebih.', w: '#1f6fa8', kisah: 'Pemburu besar yang menjaga setiap populasi tetap seimbang.', ganti: 'han' },
    { id: 'thalassor', nama: 'Thalassor', gelar: 'The Ancient Fire', sifat: 'Senior', bidang: 'Volcanic Fire', sekolah: 'Emberdeep', ahli: ['Menjaga cerobong hangat', 'Mengolah mineral', 'Mewariskan nyala'], gaya: 'Dalam, pelan, dan berwibawa', moto: 'Api harus tetap menyala untuk yang berikutnya.', w: '#24699a', kisah: 'Penjaga cerobong hangat di dasar laut, tempat kehidupan pertama bermula.', ganti: 'han' },
    { id: 'nori', nama: 'Nori', gelar: 'Child of the Moon', sifat: 'Teman belajar', bidang: 'Homecoming', sekolah: 'Moonlit Hatchling Shore', ahli: ['Menemani sampai tiba', 'Tidak malu bertanya', 'Menyemangati'], gaya: 'Ceria dan penuh rasa ingin tahu', moto: 'Aku temani sampai kamu tiba.', w: '#2f8a57', kisah: 'Satu-satunya dari seribu tukik yang sampai ke laut. Sekarang ia menemani yang lain.', ganti: 'grace' },
    { id: 'vaelkris', nama: 'Vaelkris', gelar: 'Lord of Venom', sifat: 'Serius', bidang: 'Venom Mastery', sekolah: 'Thornreef Court', ahli: ['Mengukur dosis', 'Memangkas seperlunya', 'Memulihkan terumbu'], gaya: 'Serius dan berkelas', moto: 'Lahir sebagai pangeran, hidup sebagai tukang kebun.', w: '#9f2f45', kisah: 'Pangeran yang membawa kaumnya pergi agar terumbu bisa pulih kembali.', ganti: 'han' },
    { id: 'duya', nama: 'Duya', gelar: 'Grandmaster of One Breath', sifat: 'Mahaguru', bidang: 'Breath Control', sekolah: 'One Breath', ahli: ['Mengatur napas', 'Meredakan badai', 'Teliti pada hal kecil'], gaya: 'Hangat, santai, dan jenaka', moto: 'Duduklah dulu, minum teh, baru belajar.', w: '#3f7d3a', kisah: 'Seribu petarung datang menantang. Semuanya diminta membersihkan kaki dulu.', ganti: 'han' },
    { id: 'stoma', nama: 'Stoma', gelar: 'Fist of the Twelve Colors', sifat: 'Teliti', bidang: 'Twelve-Color Vision', sekolah: 'The Twelve Colors', ahli: ['Melihat yang terlewat', 'Bergerak cepat', 'Memeriksa dua kali'], gaya: 'Cepat dan menantang', moto: 'Lihat sekali, lalu lihat lagi.', w: '#8a2fb5', kisah: 'Pernah memukul tanpa melihat, sejak itu selalu memeriksa dua kali.', ganti: 'grace' },
    { id: 'neotra', nama: 'Neotra', gelar: 'Light of the Black River', sifat: 'Perekayasa', bidang: 'Light Shot', sekolah: 'The Black River', ahli: ['Merakit zirah', 'Membidik tepat', 'Menghemat tenaga'], gaya: 'Fokus dan modern', moto: 'Cahaya kecil pun bisa melihat jauh.', w: '#1c6fc2', kisah: 'Zirahnya mesin, hatinya tetap manusia. Setiap tenaga dipakai dengan hemat.', ganti: 'han' },
    { id: 'pagu', nama: 'Pagu', gelar: 'Pupil of No School', sifat: 'Belajar mandiri', bidang: 'Skill Copying', sekolah: 'No School', ahli: ['Meniru jurus apa pun', 'Belajar dari siapa saja', 'Pantang malu ditolak'], gaya: 'Jenaka dan banyak akal', moto: 'Tidak ada yang mengajariku, jadi aku mengajari diriku.', w: '#23805f', kisah: 'Ditolak semua sekolah, lalu mengambil satu pelajaran dari setiap pintu.', ganti: 'han' },
    { id: 'sal', nama: 'Sal', gelar: 'Swimmer Against Time', sifat: 'Menghargai waktu', bidang: 'Time Giving', sekolah: 'The Tide of Time', ahli: ['Membaca arus waktu', 'Memilih saat yang tepat', 'Memberi waktu untuk orang lain'], gaya: 'Pelan, dalam, dan tulus', moto: 'Masih ada waktu.', w: '#c4552b', kisah: 'Setiap jam ada harganya, dan Sal membayarnya untuk orang lain.', ganti: 'han' },
    { id: 'ras', nama: 'Ras', gelar: 'Listener of the Silent Sea', sifat: 'Pendengar', bidang: 'Mind Reading', sekolah: 'The Silent Sea', ahli: ['Membaca pikiran', 'Memahami tanpa menghakimi', 'Menemani yang sepi'], gaya: 'Lembut dan penuh perhatian', moto: 'Kamu tidak sendirian.', w: '#6a48c7', kisah: 'Mendengar semua yang tidak sempat diucapkan di lautan.', ganti: 'grace' },
    { id: 'megalodon', nama: 'Megalodon', gelar: 'The Hungriest Heart', sifat: 'Disiplin', bidang: 'Hunger Control', sekolah: 'The Sunless Gate', ahli: ['Menahan lapar', 'Menjaga gerbang', 'Menepati tugas'], gaya: 'Sangat berat dan serius', moto: 'Lapar, tetapi tetap menjaga.', w: '#1d6f8c', kisah: 'Selalu lapar, namun tidak pernah menggigit. Tugasnya menjaga pintu laut dalam.', ganti: 'han' },
    { id: 'elver', nama: 'Elver', gelar: 'Ghost of the Glass Tide', bidang: 'Phase Walking', sekolah: 'The Glass Tide', ahli: ['Menembus dinding', 'Mengamati tanpa mengusik', 'Menuntun dalam gelap'], gaya: 'Lirih, tenang, dan menjaga', moto: 'Pegang tanganku, jangan bersuara.', w: '#3f8fb0', kisah: 'Tubuhnya sebening kaca. Ia menuntun yang kecil melewati gelap tanpa pernah terlihat.', ganti: 'han' },
    { id: 'thalvor', nama: 'Thalvor', gelar: 'Guardian of the North', bidang: 'Current Turning', sekolah: 'The Northgate', ahli: ['Membelokkan arus', 'Memecah es', 'Menjaga keluarga'], gaya: 'Berat, hangat, dan melindungi', moto: 'Tidak ada keluarga yang hilang selama aku berdiri.', w: '#1d6c93', kisah: 'Seorang ayah yang kini menjaga arus besar agar terus mengalir.', ganti: 'han' }];
  // urutan tampil: guru, ilmuwan, dan sifat rajin lebih dulu; teman belajar paling akhir
  const URUT = 'han mahasura duya nerovant stoma neotra pagu kaudira kairon grace ryuzar vaelkris galvann naevira aurel thalassor kohaku nyxara vermor varkhan thalvor sal elver ras megalodon nori'.split(' '); URUT.unshift('varuna'); D.sort((a, b) => URUT.indexOf(a.id) - URUT.indexOf(b.id));
  // Guru yang suaranya sudah disetujui dosen dan rekaman babnya sudah terpasang. Tambah id di sini setiap satu guru selesai.
  const SIAP = ['varuna'], siap = id => SIAP.includes(id);
  // 12 guru pilihan dosen (25 Des 2026); hero lain tidak ditawarkan.
  const PAKAI = ['varuna', 'han', 'mahasura', 'nerovant', 'vermor', 'grace', 'nyxara', 'kohaku', 'kairon', 'ryuzar', 'thalassor', 'megalodon', 'thalvor'];
  D.splice(0, D.length, ...D.filter(d => PAKAI.includes(d.id))); D.sort((a, b) => siap(b.id) - siap(a.id));
  let kini = SIAP[0], lanjut = null, X; const g = id => D.find(a => a.id === id), au = new Audio();
  // Siapa yang membacakan bab n: guru itu sendiri bila rekamannya ada, kalau tidak guru penggantinya.
  const pita = (id, n) => { const c = g(id)?.ganti; return !(VO[id + n] || []).length && c && (VO[c + n] || []).length ? c : id; };
  const wajah = id => Lab.berkas(`guru/w-${id}.webp`), badan = id => Lab.berkas(`guru/${id}.webp`);
  const mainkan = (f, b) => { Hero.diam(); const sama = !au.paused && au.dataset.f === f; au.pause(); $$('.gsu', X).forEach(x => x.classList.remove('bunyi')); if (sama) return; Baca.jeda(); au.src = Lab.berkas(f); au.dataset.f = f; au.play().then(() => b?.classList.add('bunyi')).catch(() => {}); au.onended = () => b?.classList.remove('bunyi'); };
  // efek jurus dan suara asli hero dari OctoQuiz keluar bersama
  const sepaket = () => { au.pause(); $$('.gsu', X).forEach(x => x.classList.remove('bunyi')); if (siap(kini)) { mainkan(`suara/sapa-${kini}.mp3`, $('.gsu', X)); Baca.disapa(kini); } };
  const G = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`, SU = G('<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M17 9q2 3 0 6M19.500 6.500q4 5.500 0 11"/>');
  const kepala = () => `<div class="gkp"><h2>Pilih gurumu</h2><button class="gtu" data-t aria-label="Tutup">${G('<path d="M6 6l12 12M18 6L6 18"/>')}</button></div>`;
  let kisah = false; // panel kanan: profil atau kisah, bergantian di tempat yang sama supaya tidak perlu menggulir
  function lukis() {
    const a = g(kini), l = LAKON[kini]; X.style.setProperty('--gw', a.w); X.classList.toggle('kisah', kisah);
    X.innerHTML = `${kepala()}
      <div class="gdf" role="group" aria-label="Daftar guru">${D.map(b => `<button data-g="${b.id}" class="${siap(b.id) ? '' : 'belum'}" aria-pressed="${b.id === kini}" title="${b.nama}${siap(b.id) ? '' : ', segera hadir'}"><img src="${wajah(b.id)}" alt=""><b>${b.nama}</b></button>`).join('')}</div>
      <div class="gpr"><button class="gft${siap(a.id) ? '' : ' belum'}" data-jurus aria-label="Keluarkan jurus ${a.nama}"><img src="${badan(a.id)}" alt=""></button><div class="gis"><p class="ggl" lang="en">${a.gelar}</p><h3>${a.nama}</h3><p class="gmo">“${a.moto}”</p>
      <dl><div><dt>Kemampuan</dt><dd lang="en">${a.bidang}</dd></div><div><dt>Asal</dt><dd lang="en">${a.sekolah}</dd></div><div><dt>Keahlian</dt><dd>${a.ahli.map((v, i) => i ? v[0].toLowerCase() + v.slice(1) : v).join(', ')}</dd></div><div><dt>Gaya bicara</dt><dd>${a.gaya}</dd></div></dl>${siap(a.id) ? '' : `<p class="gnt">Suara ${a.nama} sedang disiapkan.</p>`}<div class="gkh"><p>${a.kisah}</p>${l.kisah.map(x => `<p>${x}</p>`).join('')}<p><b>Kekuatan.</b> ${l.kuat}</p></div>
      <div class="gtm">${siap(a.id) ? `<button class="gsu" data-f="suara/sapa-${a.id}.mp3">${SU}Dengar sapaan</button>` : ''}<button class="gsk" data-kisah aria-pressed="${kisah}">${kisah ? 'Lihat profil' : 'Baca kisahnya'}</button></div></div></div>
      <div class="gak"><button class="neon" data-ok ${siap(a.id) ? '' : 'disabled'}>${siap(a.id) ? 'Belajar dengan ' + a.nama : 'Segera hadir'}</button><button class="gdi" data-ok="0">Tanpa suara</button></div>`;
    Hero.guru($('.gft', X), a.id); pas();
  }
  // Huruf mengecil sedikit demi sedikit sampai seluruh isi muat; bila layar sangat pendek, moto disembunyikan.
  function pas() {
    if (!X?.open) return; const i = $('.gis', X); X.classList.remove('padat');
    for (let u = 16; u >= 12; u -= .5) { X.style.setProperty('--u', u + 'px'); if (u < 14) X.classList.add('padat'); const t = $('.gtm', X).getBoundingClientRect().top, b = Math.max(...$$('.gis>dl,.gis>.gkh,.gis>.gnt', X).map(e => e.getBoundingClientRect().bottom)); const k = $('.gkh', X); if (b <= t + 1 && k.scrollHeight <= k.clientHeight + 1 && i.scrollHeight <= i.clientHeight + 1) return; }
  }
  addEventListener('resize', () => pas());
  // f: dijalankan sesudah guru dipilih, misalnya membuka buku.
  function buka(f) {
    lanjut = f || null; kini = Baca.jenis; kisah = false; if (!X) { X = document.createElement('dialog'); X.id = 'pguru'; X.tabIndex = -1; X.autofocus = true; X.setAttribute('aria-label', 'Pilih gurumu'); document.body.append(X); X.onclose = () => { au.pause(); Hero.diam(); };
      X.onclick = e => { if (e.target === X || e.target.closest('[data-t]')) return X.close(); const b = e.target.closest('button'); if (!b) return; if (b.dataset.g) { kini = b.dataset.g; au.pause(); lukis(); $(`[data-g=${kini}]`, X).focus({ preventScroll: true }); sepaket(); } else if ('kisah' in b.dataset) { kisah = !kisah; X.classList.toggle('kisah', kisah); b.setAttribute('aria-pressed', kisah); b.textContent = kisah ? 'Lihat profil' : 'Baca kisahnya'; pas(); } else if ('jurus' in b.dataset) { Hero.ulang(); sepaket(); } else if (b.dataset.f) mainkan(b.dataset.f, b); else if ('ok' in b.dataset) { const diam = b.dataset.ok === '0', k = lanjut; X.close(); Baca.guru(diam ? null : kini, !k); k?.(); } }; }
    X.showModal(); lukis(); X.focus({ preventScroll: true }); X.scrollTop = 0; Baca.jeda();
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-pilih-guru]'); if (b) buka(); });
  return { D, g, pita, wajah, badan, buka, siap, SIAP };
})();

// Pembaca suara: sapaan pembuka dan pembacaan teks materi. Rekaman suara ada di folder suara/, waktunya di vo.js.
const Baca = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], A = new Audio(), ada = (k, d) => { try { return localStorage.getItem('pb-' + k) ?? d; } catch { return d; } }, simpan = (k, v) => { try { localStorage.setItem('pb-' + k, v); } catch {} };
  const PILIH = '.mkp h2,.mkp .lead,.tuj,.msk>h3,.msk>p,.msk>.mli>li,.msk>.mis,.mtp>section:first-child>h3,.mtp>section:first-child li';
  let jenis = { p: 'grace', l: 'varuna' }[ada('suara', 'varuna')] || ada('suara', 'varuna'), laju = +ada('laju', 1) || 1, bab = 0, blok = [], kini = -1, sapa = false, sintesis = false, B;
  const G = d => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${d}</svg>`, IK = { main: G('<path d="M8 5.500v13l11-6.500z"/>'), jeda: G('<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>'), mundur: G('<path d="M7 6v12H5V6zM19 6v12l-10-6z"/>'), maju: G('<path d="M17 6v12h2V6zM5 6v12l10-6z"/>') };
  const daftar = () => { const n = bab, B0 = BEAT[n]; if (!B0) return $$(PILIH, $('#isibab')); const urut = {}, jml = {}; B0.forEach(x => { if (!x[1]) jml[x[0]] = (jml[x[0]] || 0) + 1; }); return B0.map(([s, j]) => { if (!s) return $('#isibab .mkp .lead'); if (s === 99) return $('#isibab .mtp section'); const m = $('#m-' + n + '-' + s), k = s + j, i = urut[k] = (urut[k] ?? -1) + 1; if (j) { const L = $$({ t: '.mtb', v: '.anm', c: '.mhi' }[j], m); if (L.length) return L[Math.min(i, L.length - 1)]; } const E = $$(':scope>p,:scope>.mis,:scope>.mli', m); return E[Math.floor(i * E.length / Math.max(1, jml[s]))] || $('h3', m); }); }, jam = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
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
  const awal = b => MATERI[b].s.map((s, j) => (BEAT[b] || []).findIndex(x => x[0] === j + 1));
  const posisi = () => { const w = W(); let i = 0; while (i < w.length - 1 && w[i + 1] <= A.currentTime + .05) i++; return i; }, bagian = () => { const i = posisi(), a = awal(n), akhir = BEAT[n].findIndex(x => x[0] === 99); return i >= akhir ? a.length : a.findLastIndex(x => x >= 0 && x <= i); };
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
  const geser = d => { let b = n + d; while (b > 0 && b <= MODUL.length && !ada(b)) b += d; if (b > 0 && b <= MODUL.length) putar(b); };
  function daftar() {
    const s = awal(n), w = W(); $('.pbg', D).innerHTML = MATERI[n].s.map((x, j) => s[j] < 0 ? `<li><button disabled><small>${n}.${j + 1}</small><span>${x[0]}<em>Belum bersuara</em></span></button></li>` : `<li><button data-ps="${s[j]}"><small>${jam(w[s[j]] || 0)}</small><span>${x[0]}</span></button></li>`).join('') + (w.length ? `<li><button data-ps="${BEAT[n].findIndex(x => x[0] === 99)}"><small>${jam(w[BEAT[n].findIndex(x => x[0] === 99)] || 0)}</small><span>Penutup</span></button></li>` : '');
    $('.pdf', D).innerHTML = MODUL.map(m => `<li><button data-pb="${m[0]}" ${ada(m[0]) ? '' : 'disabled'} ${m[0] === n ? 'aria-current="true"' : ''}><small>${m[0]}</small><span>${m[2]}${ada(m[0]) ? '' : '<em>Suara menyusul</em>'}</span></button></li>`).join('');
  }
  // Judul, gambar, dan tombol di layar kunci serta notifikasi HP.
  function info() {
    const M = navigator.mediaSession; if (!M || !window.MediaMetadata) return; try { M.metadata = new MediaMetadata({ title: judul(n), artist: Guru.g(guru).nama, album: 'Book Pakan Buatan', artwork: [{ src: Guru.wajah(guru), sizes: '256x256', type: 'image/webp' }] }); } catch {}
    for (const [k, f] of [['play', main], ['pause', () => { if (sl) Ucap.audio.pause(); A.pause(); lukis(); }], ['previoustrack', () => geser(-1)], ['nexttrack', () => geser(1)], ['seekbackward', () => { stop(); A.currentTime -= 15; }], ['seekforward', () => { stop(); A.currentTime += 15; }], ['seekto', e => { stop(); A.currentTime = e.seekTime; }]]) try { M.setActionHandler(k, f); } catch {}
  }
  function lukis() {
    if (!D || !n) return; const u = sl && Ucap.kini, j = u ? !Ucap.audio.paused : !A.paused, m = D.classList; m.toggle('jalan', j); $('#podk').classList.toggle('jalan', j); m.toggle('tamu', !!u); const hg = u ? u.p[u.i][0] : guru, w = u ? Ucap.gambar(hg) : Guru.wajah(guru); $$('.pdk img').forEach(i => { if (i.dataset.g !== hg) { i.dataset.g = hg; i.src = w; } });
    const t = (s, v) => { const e = $(s, D); if (e.textContent !== v) e.textContent = v; }, b = bagian(); t('h2', judul(n)); if (u) { D.classList.toggle('tanpateks', !subt); t('.ps0', ''); t('.ps1', u.en[u.i]); t('.ps2', u.p[u.i][1]); } else sub(); t('.psb', u ? `${Ucap.NAMA[hg]} menyela sebentar` : salah ? 'Rekaman tidak ditemukan. Folder suara harus ikut bersama Book.' : b < 0 ? 'Pembuka' : b >= MATERI[n].s.length ? 'Penutup' : `${n}.${b + 1} ${MATERI[n].s[b][0]}`); t('.plj', laju.toLocaleString('id-ID') + '×'); $('.plj', D).setAttribute('aria-label', 'Kecepatan ' + laju);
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

// Sidebar: rel ikon di kiri dan panel di sebelahnya. Panel Belajar memakai jalur bab yang mengikuti posisi baca.
const Rel = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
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
  const jalur = ([n, , a, b], i) => `<section class="jlp" data-m="${i}" hidden><p class="jlh"><b>CPMK ${i + 1}. ${n}</b></p><div class="jlr"><i class="jli" aria-hidden="true"></i><i class="jlt" aria-hidden="true"></i>${MODUL.filter(m => m[0] >= a && m[0] <= b).map((m, z, Q) => `${z && MATERI[Q[z - 1][0]].sub.join() === MATERI[m[0]].sub.join() ? '' : `<p class="sbs">Sub-CPMK ${MATERI[m[0]].sub.join(' dan ')}</p>`}<div class="sbab" data-b="${m[0]}"><a class="sb" href="#bab-${m[0]}" data-k="bab-${m[0]}"><i class="smp">${cincin('')}<em>${m[0]}</em></i><span>${m[2]}</span></a><div class="ssub"><div>${MATERI[m[0]].s.map((s, j) => `${s[2] ? `<b class="sgb">${s[2].h}. ${s[2].n}</b>` : ''}<a href="#bab-${m[0]}-${j + 1}" data-s="${j + 1}">${s[0]}</a>`).join('')}</div></div></div>${UJIAN.filter(u => u[0] === m[0]).map(u => `<a class="suj" href="#ujian-${u[2].toLowerCase()}" data-k="ujian-${u[2].toLowerCase()}"><i></i><span><b>Rangkuman untuk ${u[2]}</b><small>${u[3]}</small></span></a>`).join('')}`).join('')}</div></section>`;
  const MODE = [['belajar', 'Belajar'], ['lab', 'Lab'], ['rujuk', 'Rujukan']];

  function nav(logo, sumber, gambar) {
    selesai = sumber; gmb = gambar; LG = logo; const N = Plus.NAV, alat = N.lab;
    $('#sisi').innerHTML = `<div class="rel"><a href="../" class="slg" aria-label="Semua buku Ventagon">${LG}</a><div class="rlm"><i class="rlg" aria-hidden="true"></i>${MODE.map(([k, n]) => `<button data-mode="${k}" aria-pressed="false" aria-controls="p-${k}">${IK[k]}<span>${n}</span></button>`).join('')}</div><button data-cr aria-label="Cari di Book ini">${IK.cari}<span>Cari</span></button><button id="rdg" aria-label="Dengarkan bab"><i class="ekl" aria-hidden="true"><u></u><u></u><u></u><u></u></i><span>Dengar</span></button><button id="stt" aria-label="Ciutkan sidebar"><i class="ic1">${IK.ciut}</i><i class="ic2">${IK.tutup}</i><span></span></button></div>
    <div class="pnl"><div class="png"><label class="cp">${IK.cari}<input type="search" id="cp" placeholder="Cari bab, istilah, alat" aria-label="Cari di Book ini" autocomplete="off"><kbd>/</kbd></label></div>
    <div class="sgl"><div class="hsl" hidden aria-live="polite"></div>
    <div class="pmd" id="p-belajar" hidden><a class="lnj" href="#bab-1"><span class="lng" aria-hidden="true"></span><span class="lnc">${cincin('b')}<b></b></span><span class="lnt"><small></small><b></b><em></em></span></a>
    <div class="awl"><a href="#peta" data-k="peta">Peta belajar</a><a href="#peta" data-podcast="0">Podcast</a><a href="#peta" data-pilih-guru>Guru</a></div>
    <p class="cpl">CPMK</p><div class="seg smd" id="smd" role="group" aria-label="Pilih CPMK">${SECT.map(([n, , a, b], i) => `<button data-m="${i}" aria-pressed="false" aria-label="CPMK ${i + 1}. ${n}, Bab ${a} sampai ${b}">${i + 1}<u><i></i></u></button>`).join('')}</div>${SECT.map(jalur).join('')}</div>
    <div class="pmd" id="p-lab" hidden>${alat.map(([n, l]) => `<p class="sj">${n}</p><div class="ubg">${l.map(ubin).join('')}</div>`).join('')}</div>
    <div class="pmd" id="p-rujuk" hidden><button class="fbk" data-go="pustaka"><span class="fbs" aria-hidden="true"><img src="${Plus.ik('ikan')}" alt=""></span><span><small>Acuan utama</small><b>Fish Nutrition</b><em>Hardy dan Kaushik, 2021</em></span></button><p class="sj">Rujukan</p>${N.rujuk.map(baris).join('')}<p class="sj">Mengulang</p>${N.ulang.map(baris).join('')}</div></div>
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

// Gerak antarmuka: lensa, pil meluncur, tahan untuk konfirmasi, tombol progres, pencarian, lembar berpegas, paralaks, catatan.
const Gaya = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], still = matchMedia('(prefers-reduced-motion: reduce)').matches, hp = matchMedia('(max-width:760px)');
  const I = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IK = [I('<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'), I('<path d="M12 21v-9M12 12c0-5-3-8-8-8 0 5 3 8 8 8zM12 15c0-4 3-6 7-6 0 4-3 6-7 6z"/>'), I('<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.500 15h9"/>'), I('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.500 2.500M15.500 15.500L18 18M18 6l-2.500 2.500M8.500 15.500L6 18"/><circle cx="12" cy="12" r="3"/>'), I('<path d="M4 20V4M4 20h16M8 16v-4M12.500 16V8M17 16v-6"/>'), I('<path d="M9.500 9a2.500 2.500 0 1 1 3.500 2.300c-.7.4-1 .9-1 1.700M12 16.500v.1"/><circle cx="12" cy="12" r="9"/>'), I('<path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zM4 5v16M8 7h8"/>')], KACA = I('<circle cx="11" cy="11" r="6.500"/><path d="M16 16l5 5"/>'), PIN = I('<path d="M9 3h6l-1 6 4 4H6l4-4zM12 13v8"/>').replace('<svg ', '<svg class="pin" ');

  /* Lensa pada menu. Pembiasan tepi hanya di peramban berbasis Chromium, yang lain memakai kilau kaca. */
  function lensa() {
    $$('.grp>button').forEach((b, i) => { const t = b.textContent; b.innerHTML = `${IK[i]}<span>${t}</span>`; b.setAttribute('aria-label', t); }); const p = $('.pil'); if (!p) return;
    if (window.chrome && !hp.matches) { document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="lensaf" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage id="lfi" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="22" xChannelSelector="R" yChannelSelector="G"/></filter></svg>'); document.documentElement.classList.add('krom'); let la = 0; const peta = () => { const W = p.offsetWidth, H = p.offsetHeight; if (!W || W === la) return; la = W; const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), D = x.createImageData(W, H), r = H / 2; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const cx = Math.max(r, Math.min(W - r, i)), dx = (i - cx) / r, dy = (j - r) / r, q = Math.min(1, Math.hypot(dx, dy)), k = q > .62 ? ((q - .62) / .38) ** 2 : 0, o = (j * W + i) * 4; D.data[o] = 128 - dx / (q || 1) * k * 120; D.data[o + 1] = 128 - dy / (q || 1) * k * 120; D.data[o + 2] = 128; D.data[o + 3] = 255; } x.putImageData(D, 0, 0); const f = $('#lfi'); f.setAttribute('href', c.toDataURL()); f.setAttribute('width', W); f.setAttribute('height', H); }; new ResizeObserver(peta).observe(p); }
    p.parentNode.addEventListener('transitionend', e => { if (e.propertyName === 'max-width') Plus.pil(); });
  }

  /* Pil yang meluncur di belakang pilihan aktif. */
  const ingat = {}, ro = new ResizeObserver(l => l.forEach(e => letak(e.target, 1)));
  function letak(s, diam) {
    const a = $(':scope [aria-pressed=true],:scope [aria-current=page]', s); let p = $(':scope>.lc', s); if (!a || !s.offsetWidth) return;
    const kunci = s.id || (s.matches('.jejak ol') ? 'jejak' : ''); if (!p) { p = document.createElement(s.tagName === 'OL' ? 'li' : 'i'); p.className = 'lc'; p.setAttribute('aria-hidden', 'true'); s.prepend(p); s.classList.add('adl'); const o = ingat[kunci]; if (o) { set(p, o); p.offsetWidth; } else diam = 1; ro.observe(s); }
    let x = 0, y = 0, e = a; while (e && e !== s) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } const n = [x, y, a.offsetWidth, a.offsetHeight]; if (diam) p.style.transition = 'none'; set(p, n); if (diam) { p.offsetWidth; p.style.transition = ''; } if (kunci) ingat[kunci] = n;
  }
  const set = (p, n) => { p.style.transform = `translate(${n[0]}px,${n[1]}px)`; p.style.width = n[2] + 'px'; p.style.height = n[3] + 'px'; };
  function pantau() {
    const S = '.seg,.jejak ol'; $$(S).forEach(s => letak(s, 1));
    new MutationObserver(M => { const k = new Set(); M.forEach(m => { if (m.type === 'attributes') { const s = m.target.closest?.(S); if (s) k.add(s); } else m.addedNodes.forEach(n => { if (n.nodeType !== 1 || n.classList.contains('lc')) return; if (n.matches(S)) k.add(n); else if (n.firstElementChild) $$(S, n).forEach(s => k.add(s)); const q = n.parentElement?.closest(S); if (q) k.add(q); if (n.tagName === 'IMG' ? n.classList.contains('nt') : n.firstElementChild) (n.tagName === 'IMG' ? [n] : $$('img.nt', n)).forEach(i => { if (i.complete && i.naturalWidth) i.classList.add('jadi'); }); }); }); k.forEach(s => letak(s)); }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-pressed', 'aria-current'] });
    document.addEventListener('load', e => { if (e.target.classList?.contains('nt')) e.target.classList.add('jadi'); }, true);
  }

  /* Tahan untuk konfirmasi: tindakan yang menghapus kemajuan belajar. */
  function tahan(b, fn) {
    b.classList.add('tahan'); let w = 0; const L = 950, mulai = () => { if (w) return; b.classList.add('tekan'); w = setTimeout(() => { w = 0; b.classList.remove('tekan'); b.classList.add('beres'); navigator.vibrate?.(20); fn(); setTimeout(() => b.classList.remove('beres'), 900); }, L); }, batal = () => { clearTimeout(w); w = 0; b.classList.remove('tekan'); };
    b.onclick = e => e.preventDefault(); b.addEventListener('pointerdown', e => { if (e.button === 0) mulai(); }); ['pointerup', 'pointerleave', 'pointercancel', 'blur'].forEach(k => b.addEventListener(k, batal)); b.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); mulai(); } }); b.addEventListener('keyup', batal); b.addEventListener('contextmenu', e => e.preventDefault());
  }
  /* Tombol berubah menjadi progres, lalu tanda selesai. */
  async function progres(b, kerja, lama = 700) { if (b.classList.contains('prog')) return; b.style.setProperty('--lama', lama + 'ms'); b.classList.add('prog'); b.setAttribute('aria-busy', 'true'); try { await Promise.all([kerja(), new Promise(r => setTimeout(r, still ? 0 : lama))]); } finally { b.classList.add('selesai'); setTimeout(() => { b.classList.remove('prog', 'selesai'); b.removeAttribute('aria-busy'); }, still ? 0 : 750); } }

  /* Pencarian seluruh Book. */
  let DC; const data = () => DC ||= [...Plus.NAV.lab.flatMap(g => g[1]).concat(Plus.NAV.rujuk, Plus.NAV.ulang).map(a => [a[1], a[2], a[0], Ikon.svg(a[0]) || `<img src="${Plus.ik(a[3])}" alt="" width="28">`, 0]), ...MODUL.map(m => [`Bab ${m[0]}. ${m[2]}`, `CPMK ${MATERI[m[0]].cpmk}`, 'bab-' + m[0], '', 1]), ...MODUL.flatMap(m => MATERI[m[0]].s.map((s, j) => [s[0], `Bab ${m[0]}, bagian ${m[0]}.${j + 1}`, `bab-${m[0]}-${j + 1}`, '', 2])), ...GLOS.map(g => [g[0], polos(g[1]), 'glosarium', Ikon.svg('glosarium'), 3])];
  const telusur = t => { t = t.toLowerCase(); return data().map(a => [a[0].toLowerCase().startsWith(t) ? 0 : a[0].toLowerCase().includes(t) ? 1 : a[1].toLowerCase().includes(t) ? 2 : 9, a]).filter(a => a[0] < 9).sort((a, b) => a[0] - b[0] || a[1][4] - b[1][4]).slice(0, 9).map(a => a[1]); };
  const keHasil = a => { MD.go(a[2]); if (a[2] === 'glosarium') { Istilah.buka(a[0]); } };
  function cari() {
    const d = document.createElement('div'); d.className = 'cari'; d.setAttribute('role', 'search'); d.innerHTML = `<input type="search" id="cq" placeholder="Cari di Book ini" aria-label="Cari di Book ini" tabindex="-1"><button aria-label="Buka pencarian" aria-expanded="false">${KACA}</button>`; $('header h1').after(d); const q = $('input', d), b = $('button', d); let h;
    const tutup = () => { d.classList.remove('buka2'); b.setAttribute('aria-expanded', 'false'); q.tabIndex = -1; q.value = ''; h?.remove(); h = null; }, buka = () => { d.classList.add('buka2'); b.setAttribute('aria-expanded', 'true'); q.tabIndex = 0; q.focus(); };
    b.onclick = () => d.classList.contains('buka2') ? tutup() : buka();
    q.oninput = () => { const t = q.value.trim().toLowerCase(); if (!t) { h?.remove(); h = null; return; } const R = telusur(t); if (!h) { h = document.createElement('div'); h.className = 'chs'; d.closest('.wrap').append(h); } h.innerHTML = R.map(a => `<button data-h="${a[2]}">${a[3] || Ikon.svg('peta') || ''}<b>${a[0]}</b><small>${a[1].length > 90 ? a[1].slice(0, 88) + '…' : a[1]}</small></button>`).join('') || '<p>Tidak ada yang cocok. Coba kata lain.</p>'; $$('button', h).forEach((x, i) => x.onclick = () => { tutup(); keHasil(R[i]); }); };
    q.onkeydown = e => { if (e.key === 'Escape') { tutup(); b.focus(); } if (e.key === 'Enter') $('button', h || d)?.click(); if (e.key === 'ArrowDown' && h) { e.preventDefault(); $('button', h)?.focus(); } }; document.addEventListener('pointerdown', e => { if (!e.target.closest('.cari,.chs')) tutup(); });
  }

  /* Pegas dan lembar bawah dengan titik henti di HP. */
  const karet = (d, m) => Math.sign(d) * m * (1 - 1 / (Math.abs(d) * .55 / m + 1));
  function pegas(dari, ke, v, gbr, selesai) { let x = dari, l = performance.now(), hid = 1; const j = n => { if (!hid) return; const dt = Math.min(.032, (n - l) / 1000); l = n; for (let i = 0; i < 4; i++) { v += (-240 * (x - ke) - 24 * v) * dt / 4; x += v * dt / 4; } if (Math.abs(x - ke) < .4 && Math.abs(v) < 8) { gbr(ke); selesai?.(); return; } gbr(x); requestAnimationFrame(j); }; if (still) { gbr(ke); selesai?.(); } else requestAnimationFrame(j); return () => { hid = 0; }; }
  function lembar(z) {
    if (!hp.matches) return; const g = document.createElement('button'); g.className = 'gg'; g.setAttribute('aria-label', 'Tarik untuk mengubah tinggi lembar'); z.prepend(g); const H = z.offsetHeight, T = [0, H * .4, H]; let y = H, stop, d; const set = v => { y = v; z.style.transform = `translateY(${v}px)`; }, ke = (t, v = 0) => { stop?.(); stop = pegas(y, t, v, set, () => { if (t === H) z.close(); }); }; set(H); ke(T[1]);
    g.onpointerdown = e => { stop?.(); g.setPointerCapture(e.pointerId); d = { y: e.clientY, a: y, t: performance.now(), v: 0, l: e.clientY }; }; g.onpointermove = e => { if (!d) return; const n = performance.now(), q = d.a + e.clientY - d.y; d.v = (e.clientY - d.l) / Math.max(1, n - d.t) * 1000; d.l = e.clientY; d.t = n; set(q < 0 ? karet(q, 60) : q); }; g.onpointerup = g.onpointercancel = () => { if (!d) return; const q = y + d.v * .12, t = T.reduce((a, b) => Math.abs(b - q) < Math.abs(a - q) ? b : a), v = d.v; d = null; ke(t, v); }; g.onclick = e => { if (e.detail === 0) ke(y < 5 ? T[1] : 0); };
  }
  /* Elemen kartu berubah bentuk menjadi kepala detail. */
  function morf(asal, buka, tuju) { if (!document.startViewTransition || still || !asal || hp.matches) return buka(); asal.style.viewTransitionName = 'kartu'; const t = document.startViewTransition(() => { asal.style.viewTransitionName = ''; buka(); const k = tuju(); if (k) k.style.viewTransitionName = 'kartu'; }); [t.ready, t.finished, t.updateCallbackDone].forEach(p => p.catch(() => {})); t.finished.finally(() => { const k = tuju(); if (k) k.style.viewTransitionName = ''; }); }

  /* Rak dapat ditarik dengan tetikus dan memantul di ujungnya. */
  function tarik() {
    let d; document.addEventListener('pointerdown', e => { const p = e.target.closest?.('.papan'); if (p && e.pointerType === 'mouse' && e.button === 0) d = { p, x: e.clientX, s: p.scrollLeft, g: 0 }; });
    document.addEventListener('pointermove', e => { if (!d) return; const dx = d.x - e.clientX; if (Math.abs(dx) > 5) { d.g = 1; d.p.classList.add('tarik'); } if (!d.g) return; const mx = d.p.scrollWidth - d.p.clientWidth, t = d.s + dx, l = t < 0 ? t : t > mx ? t - mx : 0; d.p.scrollLeft = t; [...d.p.children].forEach(c => { c.style.translate = l ? `${-karet(l, 110)}px 0` : ''; }); });
    document.addEventListener('pointerup', () => { if (!d) return; const p = d.p, g = d.g; d = null; [...p.children].forEach(c => { c.style.translate = ''; }); setTimeout(() => p.classList.remove('tarik'), g ? 30 : 0); }); document.addEventListener('dragstart', e => { if (e.target.closest?.('.papan')) e.preventDefault(); });
  }

  /* Kepala halaman mengecil dan judulnya pindah ke menu atas. */
  let judul = '', akt; const kepala = $('header'), h1 = $('h1 a');
  function gulir() { const s = scrollY, on = $('main>section.on'); if (!on) return; const h = $('h2.pk', on), a = h ? h.getBoundingClientRect().top : 0, p = h ? Math.max(0, Math.min(1, (130 - a) / 90)) : Math.min(1, s / 200); if (!still) { on.style.setProperty('--p', p.toFixed(3)); document.body.style.setProperty('--s', Math.min(1.5, s / 1400).toFixed(3)); } document.body.classList.toggle('turun', s > 150); kepala.style.setProperty('--p', Math.min(1, s / 160).toFixed(3)); const t = akt || 'Pakan Buatan'; if (t !== judul) { judul = t; h1.textContent = t; h1.classList.remove('ganti'); h1.offsetWidth; h1.classList.add('ganti'); } }

  /* Istilah penting dan catatan pribadi. */
  const C = {};
  const BABI = new Proxy({}, { get: (_, n) => Istilah.untuk(+n).slice(0, 4).map(g => g[0]) });
  function catatan(h, p, org) {
    const k = [h, h.split('-').slice(0, 2).join('-'), p === 'simulasi' ? Lab.mode : p].find(x => C[x]), L = p === 'bab' ? BABI[Sisi.aktif].map(n => GLOS.find(g => g[0] === n)).filter(Boolean) : p === 'model' ? GLOS.filter(g => g[2] === org).slice(0, 4) : k ? C[k].map(n => GLOS.find(g => g[0] === n)).filter(Boolean) : [], el = $('#catat'), kc = p === 'model' ? org : p === 'bab' ? 'bab-' + Sisi.aktif : k; el.hidden = !L.length; if (!L.length) return;
    const RK = Object.keys(REF); el.innerHTML = `<div class="cttn"><h3>${PIN}Istilah penting</h3><div class="ist">${L.map(g => `<div><b>${g[0]}</b><p>${g[1]}${g[3] ? `<sup><a href="#pustaka" data-ref="${g[3]}">${RK.indexOf(g[3]) + 1}</a></sup>` : ''}</p></div>`).join('')}</div></div>`;
  }

  const pernah = new Set();
  function halaman(h, p, org) {
    const s = $('#s-' + p); if (!s) return; if (!$('h2.pk', s)) { const x = $('h2', s); if (x && !x.closest('#info,.qz,.hero')) { x.classList.add('pk'); x.nextElementSibling?.classList.contains('lead') && x.nextElementSibling.classList.add('pk'); if (!x.closest('.pita') && p !== 'pendahuluan' && p !== 'rak') { const d = document.createElement('div'), l = x.nextElementSibling; d.className = 'pita kcl'; x.before(d); d.append(x); if (l?.classList.contains('lead')) d.append(l); } } } const x = $('h2.pk', s); akt = p === 'bab' ? 'Bab ' + Sisi.aktif : p === 'ujian' ? 'Ujian' : p === 'model' || p === 'rak' ? '' : p === 'peta' ? 'Peta belajar' : (Plus.uji.URUT.find(a => a.k === h) || Plus.uji.URUT.find(a => a.k === p) || {}).n || (x ? x.textContent : ''); if (p === 'pendahuluan') akt = 'Pendahuluan';
    if (p === 'rak') $('#catat').hidden = true; else catatan(h, p, org); if (!still && !pernah.has(p) && ['pustaka', 'riset', 'jenis', 'klasifikasi', 'sistem', 'peta'].includes(p)) { const k = document.createElement('div'); k.className = 'skel'; k.setAttribute('aria-hidden', 'true'); k.innerHTML = '<i></i>'.repeat(8); s.append(k); setTimeout(() => { k.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: 'forwards' }); setTimeout(() => k.remove(), 390); }, 260); } pernah.add(p); requestAnimationFrame(gulir);
  }
  function mulai() { pantau(); cari(); tarik(); addEventListener('scroll', gulir, { passive: true }); }
  return { mulai, telusur, keHasil, tahan, progres, lembar, morf, halaman, karet, pegas, get akt() { return akt; } };
})();

const SUBC = SECT.flatMap((s, i) => { const L = MODUL.map(m => m[0]).filter(n => n >= s[2] && n <= s[3]), S = [...new Set(L.flatMap(n => MATERI[n].sub))].sort(); return S.map(z => [i + 1, SUB[z], L.filter(n => Math.max(...MATERI[n].sub) === z), z]).filter(z => z[2].length); });

// Sertifikat belajar dan poster reward: digambar di kanvas, lalu diunduh. Sertifikat dua halaman (PDF): lembar resmi, lalu capaian Sub-CPMK per topik dan statistik belajar. Poster reward satu lembar tegak (PNG).
const Sertif = (() => {
  const W = 2000, H = 1414, muat = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = s; }), ISI = 'Figtree, system-ui, sans-serif';
  // Cap portal Ventagon, bukan lambang resmi IPB dan bukan logo OctoQuiz.
  function cap(k, X, Y, R, lambang, putar = -.14) {
    const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = R * 4; x.scale(2, 2);
    const T = '#0b5f8a', busur = (t, r, mulai, akhir, u, dalam) => { x.font = `700 ${u}px ${ISI}`; const w = [...t].map(c => x.measureText(c).width), n = w.reduce((a, b) => a + b, 0), sela = (Math.abs(akhir - mulai) * r - n) / (t.length - 1), arah = dalam ? -1 : 1; let s = mulai; [...t].forEach((c, i) => { const q = s + arah * w[i] / 2 / r; x.save(); x.rotate(q); x.translate(0, dalam ? r : -r); x.fillText(c, 0, 0); x.restore(); s += arah * (w[i] + sela) / r; }); };
    x.save(); x.translate(R, R); x.scale(R / 200, R / 200); x.globalAlpha = .9; x.strokeStyle = x.fillStyle = T; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    [[196, 7], [184, 2.5], [138, 3]].forEach(([r, l]) => { x.lineWidth = l; x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke(); });
    busur('PROGRAM STUDI TEKNOLOGI DAN MANAJEMEN PEMBENIHAN IKAN', 153, -2.2, 2.2, 21.5); busur('IPB UNIVERSITY', 170, .52, -.52, 23, true);
    [2.42, -2.42].forEach(q => { x.beginPath(); x.arc(Math.sin(q) * 161, -Math.cos(q) * 161, 5, 0, 7); x.fill(); });
    if (lambang) { x.globalAlpha = 1; x.drawImage(lambang, -87, -134, 174, 174); }
    x.globalAlpha = .9; x.fillStyle = T; x.font = `700 25px ${ISI}`; x.fillText('SEKOLAH VOKASI', 0, 75); x.font = `700 17.5px ${ISI}`; x.fillText('KELAS BOGOR', 0, 98); x.fillText('SUKABUMI', 0, 118); x.restore(); k.save(); k.translate(X, Y); k.rotate(putar); k.drawImage(c, -R, -R, R * 2, R * 2); k.restore();
  }
  // Hari kelulusan: capaian terakhir atau latihan ujian terakhir, mana yang lebih akhir.
  const lulus = d => Math.max(...(d.capaian || []).map(k => k.selesai), ...(d.latihan || []).map(l => l.waktu));
  // Halaman 2: rata-rata tiap CPMK dan rincian Sub-CPMK, lalu statistik belajar sampai hari kelulusan.
  function statistik(d) {
    const HARI = 864e5, S1 = lulus(d), kunci = w => new Date(w + 252e5).toISOString().slice(0, 10), akhir = Date.parse(kunci(S1)), L = Object.entries(d.harian || {}).map(([h, v]) => [Date.parse(h), v]).filter(([h, v]) => v > 0 && h <= akhir).sort((a, b) => a[0] - b[0]);
    if (!L.length) return null;
    const mulai = L[0][0], total = L.reduce((a, b) => a + b[1], 0), dow = h => (new Date(h).getUTCDay() + 6) % 7, senin = mulai - dow(mulai) * HARI, nMinggu = Math.floor((akhir - senin) / (7 * HARI)) + 1, langkah = Math.ceil(nMinggu / 20), minggu = Array(Math.ceil(nMinggu / langkah)).fill(0), perHari = Array(7).fill(0), banyak = Array(7).fill(0);
    let rangkai = 0, r = 0; L.forEach(([h, v], i) => { minggu[Math.floor((h - senin) / (7 * HARI * langkah))] += v; perHari[dow(h)] += v; r = i && h - L[i - 1][0] === HARI ? r + 1 : 1; rangkai = Math.max(rangkai, r); }); for (let h = mulai; h <= akhir; h += HARI) banyak[dow(h)]++;
    const bagian = { Pagi: 0, Siang: 0, Sore: 0, Malam: 0 }; Object.entries(d.jam || {}).forEach(([j, v]) => { bagian[j >= 4 && j < 11 ? 'Pagi' : j >= 11 && j < 15 ? 'Siang' : j >= 15 && j < 18 ? 'Sore' : 'Malam'] += v; }); const sering = Object.entries(bagian).sort((a, b) => b[1] - a[1])[0];
    return { total, aktif: L.length, rentang: Math.round((akhir - mulai) / HARI) + 1, rangkai, sering: sering[1] ? sering[0] : '-', minggu, langkah, perHari: perHari.map((v, i) => banyak[i] ? v / banyak[i] : 0), mulai, akhir };
  }
  // Data contoh untuk pratinjau; lembarnya selalu bertanda CONTOH.
  function contoh() {
    const kini = Date.now(), harian = {}; for (let i = 112; i >= 0; i--) { const w = new Date(kini - i * 864e5 + 252e5), h = w.getUTCDay(), a = (i * 37 + 11) % 17; if (a < [5, 11, 12, 9, 12, 5, 7][h]) harian[w.toISOString().slice(0, 10)] = 14 + (i * 53) % 41 + (i > 50 && i < 60 ? 22 : 0); }
    return { nomor: '001/IKN2207-PB/CONTOH', waktu: kini, capaian: [[92, 88], [90, 52], [91, 28], [92.5, 0]].map(([a, h]) => ({ rata: a, selesai: kini - h * 864e5 })), tuntas: MODUL.map((_, i) => kini - [104, 97, 88, 80, 66, 52, 44, 28, 8, 0][i] * 864e5), menit: Object.fromEntries(MODUL.map((_, i) => [i + 1, 96 + (i * 47) % 101])), harian, jam: { 5: 60, 6: 90, 9: 45, 10: 70, 13: 210, 16: 320, 18: 240, 19: 610, 20: 540, 21: 210 }, awal: 78.6, rata: 91.4, coba: 19, juara: [{ sesi: 'UTS', ke: 1 }], dari: 3 };
  }
  // PDF A4 mendatar, tiap halaman satu gambar JPEG.
  async function pdf(d) {
    const G = []; for (const h of [1, 2]) { const c = await gambar(d, h, 1.5), b = await new Promise(r => c.toBlob(r, 'image/jpeg', .92)); G.push([new Uint8Array(await b.arrayBuffer()), c.width, c.height]); c.width = 0; }
    const e = new TextEncoder(), B = [], pos = []; let n = 0; const tambah = v => { v = typeof v === 'string' ? e.encode(v) : v; B.push(v); n += v.length; }, objek = (i, ...v) => { pos[i] = n; tambah(`${i} 0 obj\n`); v.forEach(tambah); tambah('\nendobj\n'); };
    tambah('%PDF-1.4\n'); objek(1, '<</Type/Catalog/Pages 2 0 R>>'); objek(2, `<</Type/Pages/Count ${G.length}/Kids[${G.map((_, i) => `${3 + i * 3} 0 R`).join(' ')}]>>`);
    G.forEach(([b, w, h], i) => { const o = 3 + i * 3, s = 'q 841.89 0 0 595.28 0 0 cm /G Do Q'; objek(o, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 841.89 595.28]/Resources<</XObject<</G ${o + 1} 0 R>>>>/Contents ${o + 2} 0 R>>`); objek(o + 1, `<</Type/XObject/Subtype/Image/Width ${w}/Height ${h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${b.length}>>\nstream\n`, b, '\nendstream'); objek(o + 2, `<</Length ${s.length}>>\nstream\n${s}\nendstream`); });
    const x = n; tambah(`xref\n0 ${pos.length}\n0000000000 65535 f \n${pos.slice(1).map(p => `${String(p).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<</Size ${pos.length}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`); return new Blob(B, { type: 'application/pdf' });
  }
  // d: { jenis: 'sertifikat' | 'bukti', nomor, nama, nim, kelas, guru, rata, coba, waktu, capaian[4]: { rata, selesai }, tuntas[14], menit{ bab: menit }, harian{ 'yyyy-mm-dd': menit }, jam{ 0-23: menit }, awal, latihan[2]: { sesi, skor, waktu }, juara, dari, ttd, kode, sesi, contoh }
  const GELAP = '#04252d', TUA = '#0a4a57', TEAL = '#12808a', LIME = '#c9f26b', TINTA = '#0f2d36', ABU = '#4a636b', JUD = '"Bricolage Grotesque", Figtree, sans-serif', LAPIS = ['#d3f0e4', '#7fccb3', '#1b8791', '#0f6a78', '#0a4a57', '#04252d'];
  const angka = v => String(v).replace('.', ','), hari = (w, o) => new Date(w).toLocaleDateString('id-ID', { day: 'numeric', year: 'numeric', timeZone: 'Asia/Jakarta', ...o }), pukul = w => new Date(w).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' });
  // Alat gambar: teks yang mengecil bila terlalu lebar, teks berbaris, garis, dan kotak bulat.
  function alat(x) {
    const teks = (t, X, y, u, w = TINTA, { f = 500, k = ISI, rata = 'left', lebar = 1700, spasi = 0 } = {}) => { x.textAlign = rata; x.fillStyle = w; if ('letterSpacing' in x) x.letterSpacing = `${spasi}px`; do x.font = `${f} ${u}px ${k}`; while (x.measureText(t).width > lebar && --u > 16); x.fillText(t, X, y); const n = x.measureText(t).width; if ('letterSpacing' in x) x.letterSpacing = '0px'; return n; };
    const baris = (t, X, y, u, jarak, lebar, w, f = 500) => { x.font = `${f} ${u}px ${ISI}`; const L = ['']; t.split(' ').forEach(k => { const c = `${L[L.length - 1]} ${k}`.trim(); if (x.measureText(c).width > lebar) L.push(k); else L[L.length - 1] = c; }); L.forEach((b, i) => teks(b, X, y + i * jarak, u, w, { f })); return L.length; };
    const garis = (a, b, e, f, w, l) => { x.strokeStyle = w; x.lineWidth = l; x.beginPath(); x.moveTo(a, b); x.lineTo(e, f); x.stroke(); };
    const kotak = (X, y, w, h, r, isi) => { x.fillStyle = isi; x.beginPath(); x.roundRect(X, y, w, h, r); x.fill(); };
    const segi = (X, y, r) => { x.beginPath(); for (let i = 0; i < 6; i++) x.lineTo(X + Math.sin(i * Math.PI / 3) * r, y - Math.cos(i * Math.PI / 3) * r); x.closePath(); };
    return { teks, baris, garis, kotak, segi };
  }
  // Lapisan laut seperti kertas bertumpuk, sama dengan Octava Map. dasar = tinggi tepi lapisan terluar.
  function ombak(x, dasar, tebal, riak, bawah) {
    x.save(); if (bawah) { x.translate(W, H); x.scale(-1, -1); } LAPIS.forEach((w, i) => { const y0 = dasar - i * tebal; x.fillStyle = w; x.shadowColor = '#02181f59'; x.shadowBlur = 14; x.shadowOffsetY = bawah ? -5 : 5; x.beginPath(); x.moveTo(-40, -40); for (let a = -40; a <= W + 40; a += 10) x.lineTo(a, y0 + Math.sin(a / 310 + i * .9) * riak + Math.sin(a / 137 + i * 2.1) * riak * .42 + Math.cos(a / W * Math.PI * 2) * riak * .8); x.lineTo(W + 40, -40); x.fill(); }); x.restore();
  }
  // Lencana kristal segi enam: emas, perak, perunggu, dengan bingkai warna portal.
  function lencana({ x, segi, teks }, X, Y, r, ke) {
    const P = { 1: ['#fff3bd', '#f6cf5a', '#d9a32c', '#a8741a', '#4a3205'], 2: ['#ffffff', '#dbe7ec', '#aebfc8', '#7b909b', '#22343c'], 3: ['#ffe0c4', '#eba878', '#c67a48', '#8f4f2b', '#43200c'] }[ke] || ['#ffffff', '#dbe7ec', '#aebfc8', '#7b909b', '#22343c'];
    x.save(); x.shadowColor = '#02181f66'; x.shadowBlur = 24; x.shadowOffsetY = 10; const g = x.createLinearGradient(X - r, Y - r, X + r, Y + r); g.addColorStop(0, '#1b8791'); g.addColorStop(1, GELAP); x.fillStyle = g; x.lineJoin = 'round'; segi(X, Y, r); x.fill(); x.restore();
    x.lineJoin = 'round'; x.strokeStyle = LIME; x.lineWidth = r * .035; segi(X, Y, r * .9); x.stroke();
    const q = r * .8, d = r * .56, T = i => [Math.sin(i * Math.PI / 3), -Math.cos(i * Math.PI / 3)]; [P[1], P[2], P[3], P[3], P[2], P[0]].forEach((w, i) => { const [a, b] = T(i), [c, e] = T(i + 1); x.fillStyle = x.strokeStyle = w; x.lineWidth = 1; x.beginPath(); x.moveTo(X + a * q, Y + b * q); x.lineTo(X + c * q, Y + e * q); x.lineTo(X + c * d, Y + e * d); x.lineTo(X + a * d, Y + b * d); x.closePath(); x.fill(); x.stroke(); });
    const m = x.createLinearGradient(X - d, Y - d, X + d, Y + d); m.addColorStop(0, P[0]); m.addColorStop(.5, P[1]); m.addColorStop(1, P[2]); x.fillStyle = m; segi(X, Y, d); x.fill(); teks(String(ke), X, Y + r * .29, r * .82, P[4], { f: 800, k: JUD, rata: 'center' });
  }
  // Batas gambar tanpa ruang kosong transparan, supaya semua guru tampil sama besar.
  function pangkas(im) { const W = 120, H = Math.round(W * im.height / im.width), c = document.createElement('canvas'); c.width = W; c.height = H; const k = c.getContext('2d', { willReadFrequently: true }); k.drawImage(im, 0, 0, W, H); const D = k.getImageData(0, 0, W, H).data; let a = W, b = H, p = 0, q = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (D[(y * W + x) * 4 + 3] > 40) { a = Math.min(a, x); p = Math.max(p, x + 1); b = Math.min(b, y); q = Math.max(q, y + 1); } const z = im.width / W; return p > a ? [a * z, b * z, (p - a) * z, (q - b) * z] : [0, 0, im.width, im.height]; }
  // Poster reward 1400 x 1980: angka juara emas, guru pilihan di tengah kristal, data bukti, dan petunjuk klaim.
  async function poster(d, skala) {
    const PW = 1400, PH = 1980, c = document.createElement('canvas'), x = c.getContext('2d'), M = PW / 2, ke = d.ke || 0; c.width = PW * skala; c.height = PH * skala; x.scale(skala, skala); x.textBaseline = 'alphabetic';
    const [logo, batu, guru] = await Promise.all([muat(Lab.berkas('peta/ventagon-besar.webp')), muat(Lab.berkas('peta/aragonit.webp')), muat(Guru.badan(d.guru || 'varuna')), ...[500, 600, 700].map(f => document.fonts?.load(`${f} 40px Figtree`).catch(() => {})), ...[700, 800].map(f => document.fonts?.load(`${f} 40px "Bricolage Grotesque"`).catch(() => {}))]);
    const a = { x, ...alat(x) }, { teks, kotak } = a, t = (s, y, u, w, o = {}) => teks(s, M, y, u, w, { rata: 'center', lebar: 1240, ...o }), g0 = Guru.g(d.guru) || Guru.g('varuna');
    const lin = (y0, y1, ...s) => { const g = x.createLinearGradient(0, y0, 0, y1); s.forEach(([q, w]) => g.addColorStop(q, w)); return g; }, sinar = (X, y, r, w) => { const g = x.createRadialGradient(X, y, 0, X, y, r); g.addColorStop(0, w); g.addColorStop(.5, w.slice(0, 7) + '38'); g.addColorStop(1, w.slice(0, 7) + '00'); x.fillStyle = g; x.fillRect(X - r, y - r, r * 2, r * 2); };
    x.fillStyle = lin(0, PH, [0, '#052f3a'], [.34, '#0e7d88'], [.66, '#0a4a57'], [1, '#031b22']); x.fillRect(0, 0, PW, PH);
    // berkas cahaya dari balik guru
    x.save(); x.translate(M, 760); for (let i = 0; i < 26; i++) { const q = i / 26 * Math.PI * 2, b = i % 2 ? .05 : .085, g = x.createRadialGradient(0, 0, 60, 0, 0, 1250); g.addColorStop(0, i % 3 ? '#8ff5e552' : '#ffe08a66'); g.addColorStop(1, '#8ff5e500'); x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(q - b) * 1300, Math.sin(q - b) * 1300); x.lineTo(Math.cos(q + b) * 1300, Math.sin(q + b) * 1300); x.fill(); } x.restore(); sinar(M, 760, 620, '#7ff0e0a6'); sinar(M, 420, 460, '#ffd36b6b');
    if (batu) [[150, 1330, 430, -.24, 1], [PW - 150, 1330, 430, .24, -1], [330, 1330, 330, -.06, -1], [PW - 330, 1330, 330, .06, 1]].forEach(([X, y, n, p, f]) => { const h = n * batu.height / batu.width; x.save(); x.translate(X, y); x.rotate(p); x.scale(f, 1); x.drawImage(batu, -n / 2, -h, n, h); x.restore(); });
    // serpihan kristal beterbangan, letaknya tetap untuk kode yang sama
    let s = 7; for (const k of String(d.kode)) s = s * 31 + k.charCodeAt() >>> 0; const acak = () => (s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 >>> 0) / 4294967296; for (let i = 0; i < 74; i++) { const X = acak() * PW, y = acak() * 1240, r = 7 + acak() * 19; if (Math.abs(X - M) < 330 && y < 1240) continue; x.save(); x.translate(X, y); x.rotate(acak() * 6.3); x.globalAlpha = .55 + acak() * .45; x.fillStyle = ['#c9f26b', '#ffd36b', '#5fe3d9', '#ff8a5c', '#ffffff'][i % 5]; x.beginPath(); x.moveTo(0, -r); x.lineTo(r * .55, -r * .2); x.lineTo(r * .3, r); x.lineTo(-r * .3, r); x.lineTo(-r * .55, -r * .2); x.fill(); x.restore(); }
    // kepala: logo dan nama portal di tengah
    x.font = `700 58px ${JUD}`; const wv = x.measureText('Ventagon').width - 8, xl = M - (wv + 96) / 2; if (logo) x.drawImage(logo, xl, 58, 80, 80); Merek.kanvas(x, xl + 96, 118, 58);
    // angka juara
    const j = ke ? `TOP ${ke}` : 'TUNTAS', u = ke ? 350 : 250, EMAS = lin(200, 470, [0, '#fffbe0'], [.4, '#ffdf7a'], [.62, '#f3b32f'], [1, '#c97a12']); x.save(); x.shadowColor = '#02181fb3'; x.shadowBlur = 40; x.shadowOffsetY = 16; t(j, 470, u, '#c97a12', { f: 800, k: JUD, spasi: -8 }); x.restore(); t(j, 470, u, EMAS, { f: 800, k: JUD, spasi: -8 });
    if (guru) { const [bx, by, bw, bh] = pangkas(guru), z = Math.min(810 / bh, 1240 / bw), w = bw * z, h = bh * z; x.save(); x.shadowColor = '#011217cc'; x.shadowBlur = 60; x.shadowOffsetY = 26; x.drawImage(guru, bx, by, bw, bh, M - w / 2, 1285 - h, w, h); x.restore(); }
    x.fillStyle = lin(1050, 1420, [0, '#04252d00'], [.55, '#04252de6'], [1, '#04252d00']); x.fillRect(0, 1050, PW, 370);
    // data bukti
    t(d.nama, 1336, 92, '#fff', { f: 700, k: JUD, spasi: -1.5, lebar: 1220 }); t(`NIM ${d.nim}${d.kelas ? `, kelas ${d.kelas}` : ''}`, 1394, 36, '#d3f0ee', { f: 600 });
    const L = [[angka(d.rata ?? '-'), 'Rata-rata evaluasi'], [d.sesi, `Bab ${d.sesi === 'UAS' ? '7 sampai 10' : '1 sampai 6'}`], [`${d.coba ?? '-'}`, 'Percobaan']], lw = 396, sx = (PW - lw * 3 - 40) / 2; L.forEach(([n, k], i) => { const X = sx + i * (lw + 20); kotak(X, 1436, lw, 156, 28, '#ffffff1f'); teks(String(n), X + lw / 2, 1518, 72, '#c9f26b', { f: 700, k: JUD, rata: 'center', spasi: -1 }); teks(k, X + lw / 2, 1564, 28, '#e4f4f3', { rata: 'center', lebar: lw - 30 }); });
    // tiket klaim
    x.save(); x.shadowColor = '#02181f99'; x.shadowBlur = 36; x.shadowOffsetY = 14; const tg = x.createLinearGradient(80, 0, PW - 80, 0); tg.addColorStop(0, '#d8fa8b'); tg.addColorStop(1, '#a9dc45'); kotak(86, 1622, PW - 172, 196, 34, tg); x.restore(); x.strokeStyle = '#0f2d3666'; x.lineWidth = 4; x.setLineDash([14, 12]); x.beginPath(); x.moveTo(640, 1646); x.lineTo(640, 1794); x.stroke(); x.setLineDash([]);
    teks('Kode bukti', 150, 1690, 30, '#2c4a1b', { f: 600 }); teks(d.kode, 150, 1766, 70, TINTA, { f: 800, k: JUD, lebar: 460, spasi: 1 }); teks(ke ? 'Minta hadiah Anda ke dosen' : `Tuntas sesi ${d.sesi}`, 684, 1704, 42, TINTA, { f: 700, k: JUD, lebar: 570, spasi: -.6 }); teks(ke ? 'Tunjukkan poster ini pada' : 'Bukti bahwa semua evaluasi bab', 684, 1748, 30, '#2c4a1b', { f: 500, lebar: 570 }); teks(ke ? 'pertemuan berikutnya.' : 'sesi ini mencapai 85 ke atas.', 684, 1786, 30, '#2c4a1b', { f: 500, lebar: 570 });
    t(`Tuntas ${d.waktu}, belajar bersama ${g0.nama}`, 1868, 28, '#d3f0ee'); t('Teknik Produksi dan Pengelolaan Pakan (IKN2207), Sekolah Vokasi IPB University', 1906, 26, '#a9cfd0'); if (ke) t('Peringkat saat poster dibuat. Hasil akhir ditetapkan dosen.', 1942, 24, '#a9cfd0');
    if (d.contoh) { x.save(); x.translate(M, 1000); x.rotate(-.4); x.globalAlpha = .2; teks('CONTOH', 0, 0, 300, '#fff', { f: 800, k: JUD, rata: 'center' }); x.restore(); }
    return c;
  }
  async function gambar(d, hal = 1, skala = 1) {
    if (d.jenis === 'poster') return poster(d, skala);
    const c = document.createElement('canvas'), x = c.getContext('2d'), S = d.jenis === 'sertifikat'; c.width = W * skala; c.height = H * skala; x.scale(skala, skala);
    const [logo, tinta, batu, lIkn, lSv, lDik, ttd] = await Promise.all([muat(Lab.berkas('peta/ventagon-besar.webp')), muat(Lab.berkas('peta/ventagon-cap.webp')), ...['aragonit', 'logo-ikn', 'logo-sv', 'logo-dikti'].map(n => muat(Lab.berkas(`peta/${n}.webp`))), /^data:image/.test(d.ttd || '') ? muat(d.ttd) : null, ...[500, 600, 700].map(f => document.fonts?.load(`${f} 40px Figtree`).catch(() => {})), ...[600, 700, 800].map(f => document.fonts?.load(`${f} 40px "Bricolage Grotesque"`).catch(() => {}))]);
    const a = { x, ...alat(x) }; x.fillStyle = '#fcfefd'; x.fillRect(0, 0, W, H); if (S && hal === 2) halaman2(a, d, logo); else halaman1(a, d, { logo, tinta, ttd, S, batu, mitra: [[lSv, 54], [lIkn, 86], [lDik, 60]] });
    if (d.contoh) { x.save(); x.translate(W / 2, 760); x.rotate(-.3); x.globalAlpha = .075; a.teks('CONTOH', 0, 110, 380, '#b3271d', { f: 700, k: JUD, rata: 'center' }); x.restore(); }
    return c;
  }
  // Gradasi laut yang sangat halus di sisi kertas, supaya bidang putihnya tidak kosong.
  function gradasi(x) {
    [[0, 900, 760, '#8fdccf', '5c'], [W, 640, 820, '#8fdccf', '61'], [W, 1330, 700, '#d8f29a', '47'], [0, 330, 560, '#d8f29a', '2e']].forEach(([X, y, r, w, k]) => { const g = x.createRadialGradient(X, y, 0, X, y, r); for (let i = 0; i <= 8; i++) { const q = i / 8; g.addColorStop(q, w + Math.round(parseInt(k, 16) * (1 - q) ** 2 * (1 + 2 * q)).toString(16).padStart(2, '0')); } x.fillStyle = g; x.fillRect(0, 0, W, H); });
  }
  // Kristal aragonit di kanan kop: larut ke warna laut di bawah dan di kiri, mengikuti lekuk ombak, dengan pantulan cahaya.
  function kristal(x, batu, tepi) {
    const c = document.createElement('canvas'), k = c.getContext('2d'), G = 1330, l = W - G, q = 1.5; c.width = l * q; c.height = 340 * q; k.scale(q, q); k.translate(-G, 0);
    if (batu) [[1580, 338, 270, -.2, 1], [1972, 348, 310, .2, -1], [1780, 372, 396, 0, 1]].forEach(([X, y, n, p, f]) => { const h = n * batu.height / batu.width; k.save(); k.translate(X, y); k.rotate(p); k.scale(f, 1); k.drawImage(batu, -n / 2, -h, n, h); k.restore(); });
    const isi = (m, g, ...s) => { k.globalCompositeOperation = m; s.forEach(([a, w]) => g.addColorStop(a, w)); k.fillStyle = g; k.fillRect(G, 0, l, 340); };
    isi('source-atop', k.createLinearGradient(0, 60, 0, 262), [0, '#04252d00'], [.45, '#06303a4d'], [.8, '#062c36c7'], [1, '#04252d']);
    isi('source-atop', k.createLinearGradient(G + 170, 0, W, 0), [0, '#04252dd9'], [.4, '#04252d4d'], [.7, '#04252d00']);
    isi('source-atop', k.createLinearGradient(1600, 0, 1900, 250), [0, '#ffffff00'], [.42, '#ffffff00'], [.52, '#ffffff59'], [.62, '#ffffff00'], [1, '#ffffff00']);
    isi('destination-in', k.createLinearGradient(G + 90, 0, G + 330, 0), [0, '#0000'], [.5, '#0009'], [1, '#000']); k.globalCompositeOperation = 'destination-in'; k.fillStyle = '#000'; k.beginPath(); k.moveTo(G - 10, -10); for (let a = G - 10; a <= W + 10; a += 6) k.lineTo(a, tepi(a)); k.lineTo(W + 10, -10); k.fill();
    x.drawImage(c, G, 0, l, 340);
    // kilau: cahaya menyebar lembut dan bintang kecil di ujung kristal
    x.save(); x.globalCompositeOperation = 'lighter'; const sinar = (X, y, r, w) => { const g = x.createRadialGradient(X, y, 0, X, y, r); g.addColorStop(0, w); g.addColorStop(.35, w.slice(0, 7) + '1f'); g.addColorStop(1, w.slice(0, 7) + '00'); x.fillStyle = g; x.fillRect(X - r, y - r, r * 2, r * 2); }; sinar(1785, 70, 190, '#bff5e64d');
    [[1779, 46, 44], [1866, 84, 28], [1694, 104, 24], [1938, 96, 32], [1606, 142, 20], [1738, 162, 18]].forEach(([X, y, r]) => { sinar(X, y, r * .9, '#eafff2b3'); [[1, 0], [0, 1]].forEach(([a, b]) => { const g = x.createLinearGradient(X - a * r, y - b * r, X + a * r, y + b * r); g.addColorStop(0, '#fff0'); g.addColorStop(.5, '#ffffff'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.beginPath(); x.moveTo(X - a * r, y - b * r); x.quadraticCurveTo(X, y, X + b * 2.2, y + a * 2.2); x.quadraticCurveTo(X, y, X + a * r, y + b * r); x.quadraticCurveTo(X, y, X - b * 2.2, y - a * 2.2); x.fill(); }); }); x.restore();
  }
  function halaman1(a, d, { logo, tinta, ttd, S, batu, mitra }) {
    const { x, teks, garis } = a, m = W / 2, t = (s, y, u, w, o = {}) => teks(s, m, y, u, w, { rata: 'center', ...o }), J = S && d.juara?.length ? d.juara : [];
    if (tinta) { x.globalAlpha = .045; x.drawImage(tinta, m - 390, 440, 780, 780); x.globalAlpha = 1; }
    gradasi(x); ombak(x, 338, 17, 14); ombak(x, 62, 11, 9, true);
    // kop: Ventagon di kiri, logo lembaga berjajar di sebelahnya pada bidang putih, kristal aragonit di kanan
    const tepi = a => 253 + Math.sin(a / 310 + 4.5) * 14 + Math.sin(a / 137 + 10.5) * 5.88 + Math.cos(a / W * Math.PI * 2) * 11.2, sinar = (X, y, r) => { const g = x.createRadialGradient(X, y, 10, X, y, r); g.addColorStop(0, '#5fe3d980'); g.addColorStop(.45, '#1b879159'); g.addColorStop(1, '#1b879100'); x.fillStyle = g; x.fillRect(X - r, y - r, r * 2, r * 2); };
    x.save(); x.beginPath(); x.moveTo(-10, -10); for (let a = -10; a <= W + 10; a += 10) x.lineTo(a, tepi(a)); x.lineTo(W + 10, -10); x.clip(); sinar(1790, 150, 460); sinar(172, 122, 230); x.restore(); kristal(x, batu, tepi);
    const L = mitra.filter(q => q[0]).map(([i, h]) => [i, i.width / i.height * h, h]), jl = 52, P = 34, XL0 = 668, lp = L.reduce((s, q) => s + q[1], 0) + jl * (L.length - 1) + P * 2; if (logo) x.drawImage(logo, 100, 50, 144, 144); Merek.kanvas(x, 262, 149, 80);
    if (L.length) { x.save(); x.shadowColor = '#02181f80'; x.shadowBlur = 26; x.shadowOffsetY = 8; a.kotak(XL0, 66, lp, 112, 24, '#fff'); x.restore(); let XL = XL0 + P; L.forEach(([i, w, h], n) => { x.drawImage(i, XL, 122 - h / 2, w, h); XL += w + jl; if (n < L.length - 1) garis(XL - jl / 2, 94, XL - jl / 2, 150, '#0c3b4a2e', 2); }); }
    t('Program Studi Teknologi dan Manajemen Pembenihan Ikan', 428, 28, ABU); t('Sekolah Vokasi, IPB University', 466, 28, ABU);
    t('Sertifikat', 590, 124, TUA, { f: 700, k: JUD, spasi: 0 }); t(`Nomor ${d.nomor}`, 640, 28, TEAL, { f: 600 });
    t('diberikan kepada', 716, 28, ABU); t(d.nama, 804, 80, TINTA, { f: 700, k: JUD, spasi: -1, lebar: 1480 }); x.fillStyle = LIME; x.beginPath(); x.roundRect(m - 60, 828, 120, 7, 4); x.fill(); t(`NIM ${d.nim}`, 878, 29, TINTA, { f: 600 }); t('Kelas Bogor Sukabumi', 915, 27, ABU);
    const S1 = lulus(d); t(S ? 'atas keberhasilannya menuntaskan seluruh capaian pembelajaran mata kuliah' : `atas pencapaiannya menuntaskan materi dan evaluasi sesi ${d.sesi} pada mata kuliah`, 976, 29, ABU); t('Teknik Produksi dan Pengelolaan Pakan (IKN2207)', 1022, 38, TUA, { f: 700, k: JUD, spasi: -.5 }); t(S ? `dengan nilai rata-rata ${angka(d.rata)}, selesai pada ${hari(S1, { weekday: 'long', month: 'long' })} pukul ${pukul(S1)} WIB` : `dengan nilai rata-rata ${angka(d.rata)}`, 1066, 29, ABU);
    // kiri: peringkat; kanan: cap dan tanda tangan
    J.forEach((j, i) => { const X = 236 + i * 330; lencana(a, X, 1210, 86, j.ke); teks(`Top ${j.ke}`, X + 100, 1208, 44, TUA, { f: 700, k: JUD, spasi: -1 }); teks(`Sesi ${j.sesi}`, X + 101, 1244, 26, ABU); });
    if (!J.length) { const g = Guru.g(d.guru) || Guru.g('varuna'); teks('Belajar bersama', 170, 1180, 26, ABU); teks(g.nama, 170, 1226, 42, TUA, { f: 700, k: JUD, spasi: -1 }); teks(g.gelar, 170, 1262, 26, ABU); }
    const Z = 1622; teks(d.waktu, Z, 1134, 28, ABU, { rata: 'center' }); teks('Dosen pengampu,', Z, 1170, 28, ABU, { rata: 'center' }); cap(x, 1330, 1216, 108, tinta); if (ttd) { const k = Math.min(310 / ttd.width, 88 / ttd.height); x.drawImage(ttd, Z - ttd.width * k / 2 - 10, 1220 - ttd.height * k / 2, ttd.width * k, ttd.height * k); } teks('Dr. Imam Tri Wahyudi', Z, 1296, 34, TINTA, { f: 700, k: JUD, rata: 'center', spasi: -.5 }); garis(Z - 180, 1308, Z + 180, 1308, TEAL, 2);
  }
  // Halaman 2: capaian dan rincian topik, angka ringkas, lalu tiga diagram.
  function halaman2(a, d, logo) {
    const { x, teks, baris, garis, kotak, segi } = a, L = 80, R = W - 80, s = statistik(d), g = Guru.g(d.guru) || Guru.g('varuna'), kanan = { rata: 'right' }, tengah = { rata: 'center' };
    ombak(x, 176, 8, 8); if (logo) x.drawImage(logo, L, 14, 104, 104); teks('Capaian dan Statistik Belajar', L + 124, 66, 44, '#fff', { f: 700, k: JUD, spasi: -1 }); teks(`Lampiran sertifikat nomor ${d.nomor}`, L + 126, 102, 23, LIME); teks(d.nama, R, 62, 32, '#fff', { f: 700, k: JUD, lebar: 700, ...kanan }); teks(`NIM ${d.nim}, belajar bersama ${g.nama}`, R, 100, 23, '#cfe9ea', kanan);
    // empat kartu capaian dengan cincin nilai
    const sela = 16, w = (R - L - sela * (SECT.length - 1)) / SECT.length, y0 = 212, h = 580; SECT.forEach((_, i) => {
      const X = L + i * (w + sela), k = d.capaian[i], [, , b1, b2] = SECT[i], q = X + w - 66, Y = y0 + 74; x.save(); x.shadowColor = '#0a4a5726'; x.shadowBlur = 26; x.shadowOffsetY = 8; kotak(X, y0, w, h, 26, '#fff'); x.restore(); x.strokeStyle = '#d3e6e6'; x.lineWidth = 1.5; x.beginPath(); x.roundRect(X, y0, w, h, 26); x.stroke();
      const SB = SUBC.filter(z => z[0] === i + 1); teks(`CPMK ${i + 1}`, X + 28, y0 + 60, 36, TUA, { f: 700, k: JUD, spasi: -.6 }); teks(`${SB.length} Sub-CPMK tercapai`, X + 28, y0 + 92, 21, ABU);
      x.lineCap = 'round'; x.lineWidth = 11; x.strokeStyle = '#dcefed'; x.beginPath(); x.arc(q, Y, 44, 0, 7); x.stroke(); const n = x.createLinearGradient(q - 44, Y + 44, q + 44, Y - 44); n.addColorStop(0, '#0a4a57'); n.addColorStop(.6, '#1b9aa0'); n.addColorStop(1, '#8fdc7a'); x.strokeStyle = n; x.beginPath(); x.arc(q, Y, 44, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, k.rata / 100)); x.stroke(); x.lineCap = 'butt'; teks(angka(k.rata), q, Y + 11, 31, TINTA, { f: 700, k: JUD, spasi: -.5, ...tengah });
      // tiap Sub-CPMK: kalimatnya, lalu topik, tanggal tuntas, dan menit belajar
      garis(X + 28, y0 + 136, X + w - 28, y0 + 136, '#d3e6e6', 1.5); let yy = y0 + 168; const sela2 = SB.length > 2 ? 22 : 44; SB.forEach(([, isi, bab, no], n) => { teks(`${no}`, X + 28, yy, 21, TEAL, { f: 700 });
        yy += baris(isi, X + 54, yy, 19, 24, w - 78, TINTA, 600) * 24; bab.forEach((b, m) => { const z = d.tuntas?.[b - 1], mn = d.menit?.[b]; teks(`Bab ${b}, ${z ? hari(z, { month: 'short' }) : 'tuntas'}${mn ? `, ${mn} menit belajar` : ''}`, X + 54, yy + m * 24, 18, ABU, { lebar: w - 78 }); }); yy += bab.length * 24 + sela2; });
      kotak(X + 1, y0 + h - 53, w - 2, 52, [0, 0, 25, 25], '#eaf6f3'); teks(`Selesai ${hari(k.selesai, { month: 'long' })}, ${pukul(k.selesai)}`, X + 28, y0 + h - 19, 21, TUA, { f: 600, lebar: w - 50 });
    });
    // panel angka
    const p = 816, tp = 136, gr = x.createLinearGradient(L, p, R, p + tp); gr.addColorStop(0, GELAP); gr.addColorStop(.55, TUA); gr.addColorStop(1, '#14808a'); kotak(L, p, R - L, tp, 28, gr);
    if (!s) { [['Rata-rata evaluasi bab', d.rata], ...(d.latihan || []).map(l => [`Pra-${l.sesi}`, l.skor])].forEach(([k, v], i) => { teks(k, L + 40 + i * 420, p + 100, 23, '#cfe9ea'); teks(angka(v), L + 40 + i * 420, p + 66, 54, LIME, { f: 700, k: JUD }); }); teks('Belum ada catatan waktu belajar.', W / 2, 1180, 28, ABU, tengah); return; }
    const u = Math.floor(s.total / 60), A = [[angka(d.rata), '', 'Rata-rata evaluasi bab'], ...(d.latihan || []).map(l => [l.skor, '', `Evaluasi Pra-${l.sesi}`]), [u ? angka(Math.round(s.total / 6) / 10) : s.total, u ? 'jam' : 'menit', 'Total belajar'], [Math.round(s.total / s.aktif), 'menit', 'Rata-rata per hari aktif'], [s.aktif, 'hari', `Aktif dari ${s.rentang} hari`], [s.rangkai, 'hari', 'Berturut-turut terlama'], d.awal == null ? [d.coba, 'kali', 'Percobaan evaluasi'] : [`+${angka(Math.max(0, Math.round((d.rata - d.awal) * 10) / 10))}`, 'poin', `Naik dari skor awal ${angka(d.awal)}`]], lp = (R - L) / A.length;
    A.forEach(([n, sat, k], i) => { const X = L + lp * i + 24; if (i) garis(L + lp * i, p + 32, L + lp * i, p + tp - 32, '#ffffff2e', 1.5); const l = teks(String(n), X, p + 76, 52, i < 1 + (d.latihan || []).length ? LIME : '#fff', { f: 700, k: JUD, spasi: -.5 }); if (sat) teks(sat, X + l + 8, p + 76, 23, '#cfe9ea', { f: 600 }); teks(k, X, p + 108, 20, '#cfe9ea', { lebar: lp - 34 }); });
    // diagram 1: menit per minggu
    const T0 = 1000, bw = 1312, judul = (t, k, X) => { teks(t, X, T0, 28, TUA, { f: 700, k: JUD, spasi: -.4 }); teks(k, X, T0 + 29, 20, ABU); };
    const satu = s.langkah > 1 ? `${s.langkah} minggu` : 'minggu', mak = Math.max(...s.minggu), kasar = mak / 3, pk = 10 ** Math.floor(Math.log10(kasar || 1)), lang = Math.max(1, [1, 2, 5, 10].map(k => k * pk).find(k => k >= kasar) || 1), atas = Math.ceil(mak / lang) * lang, X0 = L + 48, X1 = 700, v0 = bw, v1 = 1070, Y = v => v0 - v / atas * (v0 - v1), l = (X1 - X0) / s.minggu.length, bb = Math.min(l * .66, 40);
    judul('Menit belajar', `Tiap ${satu}, terbanyak ${mak} menit`, L); for (let v = 0; v <= atas; v += lang) { garis(X0, Y(v), X1, Y(v), v ? '#0c3b4a1c' : '#0c3b4a66', 1.5); teks(String(v), X0 - 12, Y(v) + 7, 19, ABU, kanan); }
    s.minggu.forEach((v, i) => { const X = X0 + l * (i + .5); if (v) { const q = x.createLinearGradient(0, Y(v), 0, v0); if (v === mak) { q.addColorStop(0, '#0a4a57'); q.addColorStop(1, '#0f6a78'); } else { q.addColorStop(0, '#27a3a5'); q.addColorStop(1, '#5cc3b4'); } const r = Math.min(7, v0 - Y(v)); kotak(X - bb / 2, Y(v), bb, v0 - Y(v), [r, r, 0, 0], q); } if (s.minggu.length < 13 || i % 2 === 0) teks(String(i + 1), X, v0 + 27, 19, ABU, tengah); }); teks(`${satu[0].toUpperCase() + satu.slice(1)} ke-`, (X0 + X1) / 2, v0 + 55, 19, ABU, tengah);
    // diagram 2: kalender hari belajar, makin pekat makin lama
    const HARI = 864e5, NB = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'], P = ['#e6f1f0', '#a9dccf', '#4fb9ae', '#14808a', '#0a4a57'], K0 = 830, K1 = 1400, senin = s.mulai - ((new Date(s.mulai).getUTCDay() + 6) % 7) * HARI, n = Math.floor((s.akhir - senin) / (7 * HARI)) + 1, sel = Math.min(33, (K1 - K0) / n), tepi = v => v <= 0 ? 0 : v <= 15 ? 1 : v <= 30 ? 2 : v <= 45 ? 3 : 4, ks = Math.min(sel, 33), ky = 1066;
    judul('Hari belajar', 'Tiap kotak satu hari', K0 - 48); NB.forEach((b, i) => { if (i % 2 === 0) teks(b, K0 - 12, ky + ks * i + ks * .68, 19, ABU, kanan); });
    for (let h = s.mulai; h <= s.akhir; h += HARI) { const k = Math.round((h - senin) / HARI), v = d.harian[new Date(h).toISOString().slice(0, 10)] || 0; kotak(K0 + Math.floor(k / 7) * sel, ky + (k % 7) * ks, sel - 4, ks - 4, Math.min(8, sel / 4), P[tepi(v)]); }
    let bx = K0; ['0', '1-15', '16-30', '31-45', '46+'].forEach((t, i) => { kotak(bx, ky + ks * 7 + 18, 20, 20, 5, P[i]); bx += 28 + teks(t, bx + 27, ky + ks * 7 + 35, 18, ABU) + 16; }); teks('menit', bx, ky + ks * 7 + 35, 18, ABU);
    // diagram 3: jam belajar dalam sehari
    const cx = 1722, cy = 1196, r0 = 46, r1 = 122, jm = Math.max(1, ...Array.from({ length: 24 }, (_, j) => d.jam?.[j] || 0)); judul('Jam belajar', s.sering === '-' ? 'Dalam sehari' : `Paling sering ${s.sering.toLowerCase()} hari`, 1512);
    x.strokeStyle = '#0c3b4a1f'; x.lineWidth = 1.5; [r0, (r0 + r1) / 2, r1].forEach(r => { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); }); for (let j = 0; j < 24; j++) { const v = d.jam?.[j] || 0, a0 = (j + .1) / 24 * Math.PI * 2 - Math.PI / 2, a1 = (j + .9) / 24 * Math.PI * 2 - Math.PI / 2, r = r0 + (r1 - r0) * v / jm; if (!v) continue; x.fillStyle = v === jm ? TUA : '#27a3a5'; x.beginPath(); x.arc(cx, cy, r, a0, a1); x.arc(cx, cy, r0, a1, a0, true); x.fill(); }
    [['24', 0, -1], ['06', 1, 0], ['12', 0, 1], ['18', -1, 0]].forEach(([t, e, f]) => teks(t, cx + e * (r1 + 22), cy + f * (r1 + 20) + 7, 19, ABU, tengah)); teks('jam', cx, cy + 7, 20, ABU, tengah);
    teks(`Periode ${hari(s.mulai, { month: 'long' })} sampai ${hari(s.akhir, { month: 'long' })}. Yang dihitung hanya menit aktif membaca, mendengar, dan berlatih di Ventagon.`, L, 1394, 19, ABU);
  }
  // Di dalam Claude, unduhan lewat izin halaman. Di IPB Class atau berkas biasa, lewat tautan unduh.
  async function unduh(d) {
    const S = d.jenis === 'sertifikat', b = S ? await pdf(d) : await gambar(d).then(c => new Promise(r => c.toBlob(r, 'image/png'))), nama = `${S ? 'Sertifikat' : 'Poster-reward'}-Pakan-Buatan-${d.nim}.${S ? 'pdf' : 'png'}`;
    if (window.claude?.use) { const D = await Promise.race([window.claude.use('downloads').catch(() => null), new Promise(r => setTimeout(r, 4000, null))]); if (D) { try { await D.save({ filename: nama, data: b }); } catch (e) { return 0; } return b.size; } }
    const a = document.createElement('a'), u = URL.createObjectURL(b); a.href = u; a.download = nama; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 3e4); return b.size;
  }
  async function lihat(d) {
    document.querySelectorAll('dialog[open]').forEach(e => e.close()); let D = document.querySelector('#pser'); if (!D) { D = document.createElement('dialog'); D.id = 'pser'; D.tabIndex = -1; D.setAttribute('aria-label', 'Sertifikat belajar'); document.body.append(D); D.addEventListener('close', () => { if (!document.querySelector('dialog[open]')) Baca.hening(); }); }
    D.innerHTML = '<p class="akm">Menyiapkan sertifikat</p>'; D.showModal(); D.focus(); const c = [await gambar(d), await gambar(d, 2)], nama = d.nama.replace(/[<>"&]/g, ''); D.innerHTML = `<header class="psj"><h2>Selamat, sertifikat Anda sudah jadi!</h2><p>Sepuluh bab tuntas. Simpan PDF-nya sebagai bukti belajar Anda.</p></header>${c.map((c, i) => `<img src="${c.toDataURL('image/jpeg', .9)}" alt="${i ? 'Halaman 2, capaian dan statistik belajar' : 'Halaman 1, sertifikat belajar'} atas nama ${nama}">`).join('')}<div class="pso"><button class="neon" data-u>Unduh PDF, 2 halaman</button><button data-x>Tutup</button></div><p>Bila unduhan tidak berjalan di HP, tekan lama gambarnya lalu simpan.</p>`;
    D.querySelector('[data-u]').onclick = e => { e.target.disabled = true; unduh(d).finally(() => { e.target.disabled = false; }); }; D.querySelector('[data-x]').onclick = () => D.close();
  }
  return { contoh, pdf, gambar, unduh, lihat, cap };
})();

// Glosarium: rel huruf, daftar istilah, dan kartu rincian. Di HP kartunya naik dari bawah.
const Istilah = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const JENIS = [['', 'Semua'], ['1', 'Nutrisi'], ['2', 'Bahan dan formula'], ['3', 'Pabrik dan mutu'], ['4', 'Uji dan ekonomi']], panah = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  let L = [], T = [], jenis = '', cari = '', kini = null, bab = {}, amati, asal;
  const kecil = () => matchMedia('(max-width:900px)').matches, awal = g => g[0][0].toUpperCase(), polos = s => s.toLowerCase();
  // Bab tempat istilah dipakai dihitung dari teks materinya, bukan ditulis tangan.
  const TB = {}, teksBab = n => TB[n] ||= polos(JSON.stringify(MATERI[n].s).replace(/<[^>]+>/g, '')); const diBab = g => bab[g[0]] ||= MODUL.map(m => m[0]).filter(n => { const M = teksBab(n); return polos(g[0]).split(/[()]/).map(x => x.trim()).filter(x => x.length > 1).some(k => new RegExp('(^|[^a-z])' + k.replace(/[/\\.+*?]/g, '\\$&') + '([^a-z]|$)').test(M)); });
  const kel = g => { const b = diBab(g)[0] || 1; return b < 4 ? '1' : b < 7 ? '2' : b < 9 ? '3' : '4'; }, untuk = n => GLOS.filter(g => diBab(g).includes(n)).sort((a, b) => diBab(a).length - diBab(b).length);
  const cocok = g => { const P = polos(g[0]).split(/[()]/).map(x => x.trim()).filter(x => x.length > 1).map(k => new RegExp('(^|[^a-z])' + k.replace(/[/\\.+*?]/g, '\\$&') + '([^a-z]|$)')); return t => P.some(r => r.test(polos(t))); };
  const gambar = (g, B) => { const c = cocok(g); let lain = null; for (const n of B) for (const [i, x] of MATERI[n].s.entries()) { const F = x[1].filter(y => y.v || y.m).map(y => y.v ? [y.v[0], y.v[1], n, i + 1] : ['m-' + y.m[0], y.m[1], n, i + 1]); if (!F.length) continue; const t = F.find(f => c(f[1])); if (t) return t; if (!lain && c(JSON.stringify(x).replace(/<[^>]+>/g, ''))) lain = F[0]; } return lain; };
  const tanda = s => { if (!cari) return s; const i = polos(s).indexOf(cari); return i < 0 ? s : s.slice(0, i) + '<mark>' + s.slice(i, i + cari.length) + '</mark>' + s.slice(i + cari.length); };
  function pasang() {
    L = [...GLOS].sort((a, b) => a[0].localeCompare(b[0], 'id'));
    $('#kamus').innerHTML = `<h2>Glosarium</h2><div class="kma"><label class="kmc">${panah('M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.500 15.500L20 20')}<input type="search" id="q" placeholder="Cari istilah atau artinya" aria-label="Cari istilah"></label><div class="kmj" role="group" aria-label="Kelompok">${JENIS.map(j => `<button data-kj="${j[0]}" aria-pressed="${!j[0]}">${j[1]}</button>`).join('')}</div></div><div class="kmg"><div class="kmr" aria-hidden="true"><i></i></div><div class="kml" id="glo" aria-live="polite"></div><div class="kmt"></div><aside class="kmd" aria-label="Rincian istilah" tabindex="-1"></aside></div>`;
    $('#q').oninput = e => { cari = polos(e.target.value.trim()); daftar(); };
    $$('[data-kj]').forEach(b => b.onclick = () => { jenis = b.dataset.kj; $$('[data-kj]').forEach(x => x.setAttribute('aria-pressed', x === b)); daftar(); });
    $('#glo').onclick = e => { const b = e.target.closest('[data-is]'); if (b) { asal = b; pilih(b.dataset.is, true); } };
    $('#glo').onkeydown = e => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d) return; const B = $$('[data-is]', $('#glo')), n = B[B.indexOf(document.activeElement) + d]; if (n) { e.preventDefault(); n.focus(); if (!kecil()) pilih(n.dataset.is); } };
    $('.kmt').onclick = tutup; $('.kmd').addEventListener('keydown', e => { if (e.key === 'Escape') tutup(); });
    const r = $('.kmr'), ke = e => { const b = document.elementFromPoint(r.getBoundingClientRect().left + 12, e.clientY)?.closest('[data-h]'); if (b && b.dataset.h !== r.dataset.kini) { aktif(b.dataset.h); $(`#glo [data-l="${b.dataset.h}"]`).scrollIntoView({ block: 'start' }); } };
    r.onpointerdown = e => { r.setPointerCapture(e.pointerId); r.classList.add('geser'); ke(e); }; r.onpointermove = e => { if (r.classList.contains('geser')) ke(e); }; r.onpointerup = r.onpointercancel = () => r.classList.remove('geser');
    // Kartu di HP bisa ditarik ke bawah untuk menutup.
    const d = $('.kmd'); let y0 = null; d.addEventListener('pointerdown', e => { if (kecil() && e.target.closest('.kmf') && !e.target.closest('button,a')) { y0 = e.clientY; d.setPointerCapture(e.pointerId); d.style.transition = 'none'; } }); d.addEventListener('pointermove', e => { if (y0 !== null) d.style.transform = `translateY(${Math.max(0, e.clientY - y0)}px)`; });
    const lepas = e => { if (y0 === null) return; const j = e.clientY - y0; y0 = null; d.style.transition = d.style.transform = ''; if (j > 90) tutup(); }; d.addEventListener('pointerup', lepas); d.addEventListener('pointercancel', lepas);
    daftar();
  }
  function daftar() {
    T = L.filter(g => (!jenis || kel(g) === jenis) && (!cari || polos(g[0] + ' ' + g[1]).includes(cari))); if (cari) T.sort((a, b) => polos(b[0]).startsWith(cari) - polos(a[0]).startsWith(cari) || a[0].localeCompare(b[0], 'id'));
    const H = [...new Set(T.map(awal))].sort(); $('#glo').innerHTML = H.map(h => `<section data-l="${h}"><h3>${h}</h3><div>${T.filter(g => awal(g) === h).map(g => `<button data-is="${g[0]}" ${g === kini && !kecil() ? 'aria-current="true"' : ''}><b>${tanda(g[0])}</b><span>${tanda(g[1])}</span></button>`).join('')}</div></section>`).join('') || '<p class="kmk">Istilah tidak ditemukan. Coba kata lain atau pilih Semua.</p>';
    const r = $('.kmr'); r.innerHTML = '<i></i>' + H.map(h => `<b data-h="${h}">${h}</b>`).join(''); r.dataset.kini = ''; aktif(H[0]); amati?.disconnect();
    const lihat = new Map(); amati = new IntersectionObserver(E => { E.forEach(e => lihat.set(e.target, e.isIntersecting)); if (r.classList.contains('geser')) return; const s = $$('#glo section').find(x => lihat.get(x)); if (s) aktif(s.dataset.l); }, { rootMargin: '-200px 0px -55% 0px' }); $$('#glo section').forEach(s => amati.observe(s));
    if (!kecil()) { if (T.length && !T.includes(kini)) pilih(T[0][0]); }
  }
  function aktif(h) { const r = $('.kmr'), b = h && $(`[data-h="${h}"]`, r), i = $('i', r); i.hidden = !b; if (!b || r.dataset.kini === h) return; r.dataset.kini = h; $$('b', r).forEach(x => x.classList.toggle('on', x === b)); i.style.transform = `translateY(${b.offsetTop}px)`; }
  function pilih(nama, naik) {
    const g = L.find(x => x[0] === nama); if (!g) return; const D = $('.kmd'), i0 = T.indexOf(kini), i = T.indexOf(g); kini = g; const B = diBab(g), f = gambar(g, B);
    $$('#glo [data-is]').forEach(b => b.dataset.is === nama ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    D.innerHTML = `<div class="kmf${f ? '' : ' kosong'}">${f ? `<img src="materi/img/${f[0]}.webp" alt="">` : ''}<button class="kmx" aria-label="Tutup">${panah('M6 6l12 12M18 6L6 18')}</button></div><div class="kmi" style="--ar:${i < i0 ? -26 : 26}px"><h3>${g[0]}</h3><p>${g[1]}${(g[2] ? `<sup><a href="#pustaka" data-ref="${g[2]}" aria-label="Buka pustaka">${Object.keys(REF).indexOf(g[2]) + 1}</a></sup>` : '')}</p><dl>${B.length ? `<div><dt>Dipakai di</dt><dd>${B.map(b => `<button data-go="bab-${b}">Bab ${b}</button>`).join('')}</dd></div>` : ''}</dl>${f ? `<small>Gambar: ${f[1]}, bagian ${f[2]}.${f[3]}.</small>` : ''}</div><div class="kmn"><button data-gs="-1" ${i > 0 ? '' : 'disabled'} aria-label="Istilah sebelumnya">${panah('M15 5l-7 7 7 7')}</button><span>${i < 0 ? '' : `${i + 1} dari ${T.length}`}</span><button data-gs="1" ${i >= 0 && i < T.length - 1 ? '' : 'disabled'} aria-label="Istilah berikutnya">${panah('M9 5l7 7-7 7')}</button></div>`;
    $('.kmx', D).onclick = tutup; $$('[data-gs]', D).forEach(b => b.onclick = () => { const a = T[T.indexOf(kini) + +b.dataset.gs]; if (!a) return; pilih(a[0], kecil()); $(`#glo [data-is="${a[0]}"]`)?.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' }); $(`[data-gs="${b.dataset.gs}"]`, D)?.focus({ preventScroll: true }); }); $$('[data-go]', D).forEach(b => b.addEventListener('click', tutup));
    if (naik && kecil() && !D.classList.contains('naik')) { D.classList.add('naik'); $('.kmt').classList.add('naik'); document.documentElement.style.overflow = 'hidden'; D.focus({ preventScroll: true }); }
  }
  function tutup() { const D = $('.kmd'); if (!D.classList.contains('naik')) return; D.classList.remove('naik'); $('.kmt').classList.remove('naik'); document.documentElement.style.overflow = ''; asal?.isConnected && asal.focus({ preventScroll: true }); }
  function buka(nama) { jenis = cari = ''; $('#q').value = ''; $$('[data-kj]').forEach(x => x.setAttribute('aria-pressed', !x.dataset.kj)); daftar(); asal = $(`#glo [data-is="${nama}"]`); asal?.scrollIntoView({ block: 'center' }); pilih(nama, true); }
  return { pasang, buka, tutup, untuk };
})();

// Ajakan istirahat setelah belajar berturut-turut: cangkir 3D, asap halus, dan satu lagu. Jeda 10 menit atau lebih dihitung sudah beristirahat.
const Rehat = (() => {
  const BATAS = 120, JEDA = 10, MENIT = 6e4, LAGU = 122, $ = (s, r = document) => r.querySelector(s), diam = matchMedia('(prefers-reduced-motion: reduce)').matches; let sentuh = Date.now(), mem = null, mainkan = false, K3 = null, D;
  const A = new Audio(); A.preload = 'none'; A.volume = .85;
  const ambil = () => { try { return JSON.parse(localStorage.getItem('pb-aktif')) || mem; } catch { return mem; } }, simpan = v => { mem = v; try { localStorage.setItem('pb-aktif', JSON.stringify(v)); } catch {} };
  ['pointerdown', 'pointermove', 'keydown', 'scroll'].forEach(e => addEventListener(e, () => { sentuh = Date.now(); }, { passive: true }));
  const lama = m => m >= 60 ? `${Math.floor(m / 60)} jam${m % 60 ? ` ${m % 60} menit` : ''}` : `${m} menit`, jam = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  /* ---------- Cangkir 3D dan asap ---------- */
  const ASAP = `precision highp float;varying vec2 u;uniform float t;
    float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float b(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.1;a*=.5;}return s;}
    float helai(vec2 v,float s){float y=v.y,k=t*.2;vec2 p=vec2(v.x*2.4+s,y*1.7-k*1.9);vec2 q=vec2(b(p+vec2(0.,-k)),b(p+vec2(5.2,1.3)));
      float g=v.x+(q.x-.47)*1.15*y+sin(y*4.2-k*5.+s)*.07*y;float lb=mix(.13,.36,smoothstep(0.,1.,y));float kolom=exp(-g*g/(lb*lb));
      float r=b(vec2(g*5.2+s,y*1.25-k*2.2)+1.9*q);float serat=pow(clamp(1.-abs(2.*r-.96)*1.55,0.,1.),2.4);return kolom*(.24*smoothstep(.25,.75,r)+.9*serat);}
    void main(){vec2 v=vec2(u.x-.5,u.y);float a=helai(v+vec2(.05,0.),0.)*.62+helai(v*vec2(1.15,1.)-vec2(.05,0.),13.7)*.5;a*=smoothstep(0.,.16,v.y)*pow(smoothstep(1.,.3,v.y),1.25)*smoothstep(.5,.28,abs(v.x));gl_FragColor=vec4(mix(vec3(1.,.93,.84),vec3(.93,.97,1.),v.y),clamp(a*1.15,0.,.9));}`;
  function latte() {
    const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'), r = g.createRadialGradient(256, 256, 60, 256, 256, 256); r.addColorStop(0, '#9a5a2b'); r.addColorStop(.72, '#7c421d'); r.addColorStop(.93, '#5a2c12'); r.addColorStop(1, '#35180a'); g.fillStyle = r; g.fillRect(0, 0, 512, 512);
    g.filter = 'blur(2.5px)'; const daun = (y, w, t) => { g.beginPath(); g.moveTo(256, y + t); g.bezierCurveTo(256 - w * .5, y + t * .7, 256 - w, y - t * .1, 256 - w * .92, y - t * .75); g.bezierCurveTo(256 - w * .62, y - t * .15, 256 - w * .25, y + t * .12, 256, y + t * .2); g.bezierCurveTo(256 + w * .25, y + t * .12, 256 + w * .62, y - t * .15, 256 + w * .92, y - t * .75); g.bezierCurveTo(256 + w, y - t * .1, 256 + w * .5, y + t * .7, 256, y + t); g.fill(); };
    g.fillStyle = '#f6e6cd'; [[402, 74, 42], [356, 118, 48], [306, 146, 52], [254, 150, 52], [204, 126, 48], [160, 88, 42]].forEach(a => daun(...a)); g.beginPath(); g.moveTo(256, 150); g.bezierCurveTo(212, 118, 218, 76, 246, 80); g.quadraticCurveTo(256, 82, 256, 94); g.quadraticCurveTo(256, 82, 266, 80); g.bezierCurveTo(294, 76, 300, 118, 256, 150); g.fill(); g.lineWidth = 7; g.strokeStyle = '#f6e6cd'; g.beginPath(); g.moveTo(256, 110); g.lineTo(256, 448); g.stroke(); g.filter = 'none';
    for (let i = 0; i < 90; i++) { const a = i * 2.4, q = 214 + (i * 37 % 26); g.fillStyle = i % 3 ? '#c08a5470' : '#e8c79a80'; g.beginPath(); g.arc(256 + Math.cos(a) * q, 256 + Math.sin(a) * q, 1.2 + i % 4 * .8, 0, 7); g.fill(); } const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 4; return x;
  }
  function cangkir(kv) {
    const R = new THREE.WebGLRenderer({ canvas: kv, alpha: true, antialias: true, powerPreference: 'low-power' }), S = new THREE.Scene(), C = new THREE.PerspectiveCamera(35, 1, .1, 60); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.setClearColor(0, 0); C.position.set(0, 5.6, 9.2); C.lookAt(0, 1.95, 0);
    // Pantulan studio sederhana supaya glasir keramiknya tampak nyata.
    const E = new THREE.Scene(), kt = (w, h, x, y, z, c, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); E.add(m); }; E.background = new THREE.Color('#10191c'); kt(5, 7, -7, 5, 3, '#fff1dc', 7); kt(3, 8, 8, 3, -1, '#8fe3ee', 3.2); kt(7, 3, 0, 9, -2, '#ffffff', 4); const P = new THREE.PMREMGenerator(R), rt = P.fromScene(E, .03); S.environment = rt.texture;
    const L = new THREE.DirectionalLight('#ffe2bd', 2.1); L.position.set(-4, 7, 4); S.add(L, new THREE.HemisphereLight('#dff6fa', '#3a2414', .5)); const T = new THREE.DirectionalLight('#c9f26b', 1.1); T.position.set(5, 2.5, -5); S.add(T);
    const gl = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: .3, clearcoat: .9, clearcoatRoughness: .12, side: 2, ...o }), V = (...a) => a.map(([x, y]) => new THREE.Vector2(x, y)), halus = a => new THREE.SplineCurve(a).getPoints(70), G = new THREE.Group(), luar = gl('#0e5d6a'), dalam = gl('#f7f1e6'), bibir = gl('#f7f1e6');
    G.add(new THREE.Mesh(new THREE.LatheGeometry(halus(V([.02, .2], [.5, .2], [.78, .3], [1.12, .62], [1.33, 1.1], [1.42, 1.62], [1.46, 1.94])), 96), luar), new THREE.Mesh(new THREE.LatheGeometry(halus(V([1.38, 1.95], [1.34, 1.62], [1.24, 1.1], [1.0, .66], [.6, .42], [.02, .38])), 96), dalam)); const b = new THREE.Mesh(new THREE.TorusGeometry(1.42, .046, 20, 120), bibir); b.rotation.x = Math.PI / 2; b.position.y = 1.95; const kaki = new THREE.Mesh(new THREE.CylinderGeometry(.62, .66, .16, 64), luar); kaki.position.y = .17; G.add(b, kaki);
    const peg = new THREE.CatmullRomCurve3([[1.32, 1.6], [1.72, 1.74], [2.1, 1.5], [2.14, 1.08], [1.8, .72], [1.16, .66]].map(([x, y]) => new THREE.Vector3(x, y, 0))), pg = new THREE.TubeGeometry(peg, 64, .125, 20); { const p = pg.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * 1.45); pg.computeVertexNormals(); } G.add(new THREE.Mesh(pg, luar));
    G.add(new THREE.Mesh(new THREE.LatheGeometry(halus(V([.02, .06], [.8, .06], [1.15, .1], [1.9, .24], [2.42, .42], [2.5, .43], [2.44, .36], [1.9, .15], [1.1, .0], [.02, .0])), 120), luar));
    const lg = new THREE.MeshStandardMaterial({ color: '#d9c08f', metalness: 1, roughness: .22 }), sd = new THREE.Group(), ck = new THREE.Mesh(new THREE.SphereGeometry(.3, 40, 24), lg); ck.scale.set(.78, .26, 1.18); ck.position.z = 1.05; const tk = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, .03, .78], [0, .12, .4], [0, .15, -.4], [0, .1, -1.25]].map(a => new THREE.Vector3(...a))), 40, .045, 12), lg); sd.add(ck, tk); sd.position.set(-1.72, .38, .3); sd.rotation.set(-.02, .28, -.12); G.add(sd);
    const tx = latte(), kopi = new THREE.Mesh(new THREE.CircleGeometry(1.345, 96), new THREE.MeshPhysicalMaterial({ map: tx, roughness: .42, clearcoat: .55, clearcoatRoughness: .2, envMapIntensity: .55 })); kopi.rotation.x = -Math.PI / 2; kopi.position.y = 1.7; G.add(kopi); S.add(G);
    const am = new THREE.ShaderMaterial({ uniforms: { t: { value: 3 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: ASAP, transparent: true, depthWrite: false, depthTest: false }), asap = new THREE.Mesh(new THREE.PlaneGeometry(3.9, 3.7), am); asap.position.set(0, 3.42, .1); asap.renderOrder = 9; asap.rotation.x = -.3; S.add(asap);
    let hidup = true, w = 0; const ukur = () => { const n = kv.clientWidth; if (n && n !== w) { w = n; R.setPixelRatio(Math.min(devicePixelRatio, 1.75)); R.setSize(n, kv.clientHeight, false); C.aspect = n / kv.clientHeight; C.updateProjectionMatrix(); } }, t0 = performance.now();
    const gmb = now => { if (!hidup) return; const t = (now - t0) / 1000; ukur(); G.rotation.y = -.55 + t * .22; kopi.rotation.z = t * .16; G.position.y = Math.sin(t * .9) * .035; am.uniforms.t.value = 3 + t; R.render(S, C); if (!diam) requestAnimationFrame(gmb); }; gmb(t0); if (diam) setTimeout(() => gmb(t0), 60);
    return () => { hidup = false; S.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); tx.dispose(); rt.dispose(); P.dispose(); R.dispose(); R.forceContextLoss(); };
  }

  /* ---------- Layar ---------- */
  const EQ = `<span class="req" aria-hidden="true">${[.7, .95, .55, .8, .62].map((d, i) => `<i style="--d:${d}s;--t:-${i * .23}s"></i>`).join('')}</span>`;
  function rangka() {
    D = document.createElement('dialog'); D.id = 'rehat'; D.tabIndex = -1; D.setAttribute('aria-labelledby', 'rjd'); document.body.append(D); D.addEventListener('close', selesai);
    D.innerHTML = `<div class="rkt"><button class="rcg" aria-label="Kembali belajar" tabindex="-1"><canvas aria-hidden="true"></canvas></button>
      <div class="rks"><p class="rwt"></p><h2 id="rjd">Ngopi dulu, yuk</h2><p class="rps"></p><div class="rla">${EQ}<span><b>Segar Lagi</b><small>Lagu ceria pengiring istirahat</small></span><time></time></div><div class="rht"><button class="pri" id="rbr">Istirahat sejenak</button><button id="rlj">Sudah ngopi, lanjut</button></div></div></div>
      <div class="rbw" hidden><p class="rpk" role="status"></p><div class="rla">${EQ}<span><b>Segar Lagi</b><small></small></span><button id="rsn" aria-pressed="false">Bisukan</button></div><button class="pri" id="rkb">Kembali belajar</button></div>`;
    $('#rlj').onclick = $('#rkb').onclick = () => D.close(); $('.rcg', D).onclick = () => { if (D.classList.contains('jeda')) D.close(); }; $('#rbr').onclick = rehat; $('#rsn').onclick = e => { A.muted = !A.muted; e.target.textContent = A.muted ? 'Bunyikan' : 'Bisukan'; e.target.setAttribute('aria-pressed', A.muted); };
  }
  async function tampil(menit = BATAS) {
    if (typeof THREE === 'undefined') await new Promise(r => { const s = document.createElement('script'); s.src = '../beranda/three.js'; s.onload = s.onerror = r; document.head.append(s); });
    if (!D) rangka(); if (D.open) return; mainkan = !!Baca.audio && !Baca.audio.paused; if (mainkan) Baca.jeda();
    D.classList.remove('jeda', 'usai'); $('.rbw', D).hidden = true; $('.rks', D).inert = false; $('.rcg', D).tabIndex = -1; $('.rwt', D).textContent = `Waktunya istirahat`; $('.rps', D).textContent = `Anda sudah belajar ${lama(menit)} tanpa henti. Seduh kopi atau teh, regangkan badan, lalu lanjut lagi.`; $('.rla time', D).textContent = jam(LAGU);
    D.showModal(); D.scrollTop = 0; D.focus({ preventScroll: true }); A.preload = 'auto'; A.src = Lab.berkas('suara/lagu-segar.mp3'); Baca.narator('kopi', 300); try { K3 = cangkir($('canvas', D)); } catch { D.classList.add('tanpa'); }
  }
  let detak, mulai = 0, bunyi = false;
  function rehat() {
    Baca.hening();    D.classList.add('jeda'); $('.rbw', D).hidden = false; $('.rks', D).inert = true; $('.rcg', D).tabIndex = 0; $('#rkb').textContent = 'Kembali belajar'; D.scrollTop = 0; mulai = Date.now(); bunyi = true; A.currentTime = 0; A.play().catch(() => { bunyi = false; }); lukis(); clearInterval(detak); detak = setInterval(lukis, 500); $('#rkb').focus({ preventScroll: true });
  }
  function lukis() {
    const d = bunyi && A.duration || LAGU, s = bunyi ? A.currentTime : (Date.now() - mulai) / 1000, sisa = Math.max(0, d - s), h = sisa < .4 || A.ended; $('.rbw .rla', D).style.setProperty('--i', Math.min(100, s / d * 100) + '%'); $('.rbw small', D).textContent = h ? 'Lagunya selesai' : `Sisa ${jam(sisa)}`; $('.rbw .rla', D).hidden = !bunyi;
    const p = $('.rpk', D), x = h ? 'Sudah segar? Yuk, lanjut lagi' : 'Selamat menikmati'; if (p.textContent !== x) p.textContent = x; if (h) { D.classList.add('usai'); $('#rkb').textContent = 'Lanjut belajar'; clearInterval(detak); }
  }
  function selesai() { clearInterval(detak); Baca.hening(); A.pause(); A.muted = false; $('#rsn').textContent = 'Bisukan'; K3?.(); K3 = null; const c = $('canvas', D); c.replaceWith(c.cloneNode()); const n = Date.now(); sentuh = n; simpan({ mulai: n, akhir: n }); if (mainkan) Baca.audio.play().catch(() => {}); mainkan = false; }
  function cek() {
    if (D?.open || document.hidden || Pod.jalan) return; // sambil mendengar podcast tidak dihitung menatap layar
    const n = Date.now(); let a = ambil(); if (!a || n - a.akhir > JEDA * MENIT) a = { mulai: n, akhir: n };
    if (n - sentuh < 3 * MENIT || (Baca.audio && !Baca.audio.paused)) a.akhir = n; simpan(a);
    if (a.akhir - a.mulai >= BATAS * MENIT && !$('dialog[open]')) tampil(Math.floor((a.akhir - a.mulai) / MENIT)); // Evaluasi yang sedang dikerjakan tidak disela
  }
  setInterval(cek, 3e4);
  return { tampil, cek, get audio() { return A; } };
})();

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

// Akun, kemajuan, sertifikat, dan reward. Semua kemajuan disimpan di perangkat pemakai. Tampilannya sama dengan Pakan Alami.
const Akses = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], ambil = store.get, simpan = store.set, LULUS = 85;
  const G = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`, SILANG = G('<path d="M6 6l12 12M18 6L6 18"/>'), aman = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
  const SPIL = '<p class="spil"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11h16v9H4zM3 7.500h18V11H3zM12 7.500V20M12 7.500C9 7.500 7 6.500 7 4.800 7 2.600 11 2.800 12 7.500c1-4.700 5-4.900 5-2.700 0 1.700-2 2.700-5 2.700z"/></svg>Ada reward belajar. Nantikan kejutannya!</p>';
  let sesi = null; try { sesi = JSON.parse(localStorage.getItem('ikn2207-masuk')); } catch {} if (!sesi?.nim) sesi = { nim: 'J0000260001', nama: 'Mahasiswa Contoh' };
  let sentuh = Date.now(); const kini = () => new Date(Date.now() + 252e5).toISOString();
  ['pointerdown', 'keydown', 'scroll'].forEach(e => addEventListener(e, () => { sentuh = Date.now(); }, { passive: true }));
  // Menit belajar hanya dihitung ketika halaman terlihat dan dipakai, atau sedang dibacakan.
  setInterval(() => { if (!(Pod.jalan || (!document.hidden && (Date.now() - sentuh < 18e4 || !Baca.audio.paused)))) return; const h = kini(), tambah = (k, i) => { const o = ambil(k, {}); o[i] = (o[i] || 0) + 1; simpan(k, o); }; simpan('menit', ambil('menit', 0) + 1); tambah('harian', h.slice(0, 10)); tambah('jam', +h.slice(11, 13)); const b = Pod.jalan ? Pod.bab : MD.page() === 'bab' ? Rel.kini : 0; if (b) tambah('menitb', b); }, 6e4);
  const habis = n => (ambil('bagian', {})[n] || []).length >= MATERI[n].s.length || ambil('dengarb', []).includes(n), tuntas = () => MODUL.filter(m => habis(m[0]) && (ambil('best', {})[m[0]] || 0) >= LULUS).length;
  const catatT = n => { if (!habis(n)) return; const T = ambil('tuntasb', {}); if (!T[n]) { T[n] = Date.now(); simpan('tuntasb', T); } };
  const dibaca = n => { catatT(n); setTimeout(cekSertif, 600); }, didengar = n => { simpan('dengarb', [...new Set([...ambil('dengarb', []), n])]); catatT(n); Rel.kemajuan(); setTimeout(cekSertif, 600); };
  const kotak = (id, isi) => { let d = $('#' + id); if (!d) { d = document.createElement('dialog'); d.id = id; document.body.append(d); d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-tutup]')) d.close(); }); d.addEventListener('close', () => { if (!$('dialog[open]')) Baca.hening(); }); } d.innerHTML = isi; if (!d.open) d.showModal(); d.scrollTop = 0; return d; };
  function tampil() {
    let b = $('#saya'); if (!b) { b = document.createElement('button'); b.id = 'saya'; $('header .wrap').insertBefore(b, $('#full')); b.onclick = riwayat; const q = document.createElement('button'); q.id = 'hpod'; q.dataset.podcast = 0; q.setAttribute('aria-label', 'Podcast'); q.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5.500A1.500 1.500 0 0 1 4 18.500zM20 14h-3v6h1.500a1.500 1.500 0 0 0 1.500-1.500z"/></svg><i></i><i></i><i></i>'; b.after(q); }
    b.innerHTML = `<i aria-hidden="true">${aman((sesi.nama||'?')[0])}</i><span>${aman(sesi.nama||'Akun')}</span>`; b.setAttribute('aria-label', `Riwayat belajar ${sesi.nama}`);
  }
  function riwayat() {
    const Z = ambil('best', {}), C = ambil('coba', {}), S = MD.done(), B = ambil('bagian', {}), jb = Object.values(B).reduce((a, x) => a + x.length, 0), v = Object.values(Z), jc = Object.values(C).reduce((a, b) => a + b, 0), ev = Kuis.ada, nt = ev ? tuntas() : MODUL.filter(m => habis(m[0])).length, siap = ev && nt >= MODUL.length;
    kotak('psaya', `<div class="akk"><div><small>${aman(sesi.nim)}</small><h2>${aman(sesi.nama)}</h2></div><button class="gtu" data-tutup aria-label="Tutup">${SILANG}</button></div><dl class="akr"><div><dd>${S.length}<small> dari ${MODUL.length}</small></dd><dt>Bab selesai</dt></div><div><dd>${jb}</dd><dt>Bagian dibaca</dt></div><div><dd>${ambil('menit', 0)}</dd><dt>Menit di perangkat ini</dt></div></dl>
      <button class="gpl" data-pilih-guru><img src="${Guru.wajah(Baca.jenis)}" alt=""><span><small>Gurumu</small><b>${Guru.g(Baca.jenis).nama}</b></span><u>Pilih guru</u></button>
      ${ev ? `<h3>Evaluasi</h3><p class="akb">${v.length ? `${v.length} dari ${MODUL.length} bab sudah dicoba, ${jc} percobaan. Rata-rata skor terbaik ${Math.round(v.reduce((a, b) => a + b, 0) / v.length)}.` : 'Kerjakan sesudah mempelajari babnya. Standar lulus 85, boleh diulang sampai tercapai.'}</p><div class="akg">${MODUL.map(m => { const s = Z[m[0]]; return `<button data-kuis="${m[0]}" ${s !== undefined ? 'data-isi' : ''} aria-label="Evaluasi Bab ${m[0]}. ${m[2]}"><small>Bab ${m[0]}</small><b>${s ?? 'Mulai'}</b>${s !== undefined ? `<small>${C[m[0]] || 1}×</small>` : ''}</button>`; }).join('')}</div>` : ''}${SPIL}
      <div class="srt" style="--p:${nt / MODUL.length * 100}%"><h3>Sertifikat belajar</h3><p>${siap ? 'Semua sudah tuntas. Sertifikat Anda siap.' : ev ? `${nt} dari ${MODUL.length} bab sudah tuntas. Baca atau dengarkan setiap bab sampai habis dan raih skor minimal 85 di evaluasinya.` : `${nt} dari ${MODUL.length} bab sudah selesai dibaca atau didengar. Sertifikat terbit setelah semua bab tuntas dan evaluasinya lulus.`}</p>${siap ? '<button class="neon" id="asr">Lihat dan unduh</button>' : ''}<i></i></div>
      <div class="aka"><button id="ahs">Contoh sertifikat</button><button id="ahd">Contoh reward</button><button id="arh">Istirahat sejenak</button><button id="akel">Keluar</button></div>`);
    $('#akel').onclick = () => { try { localStorage.removeItem('ikn2207-masuk'); } catch {} location.href = './'; }; if ($('#asr')) $('#asr').onclick = () => sertif(); $('#ahs').onclick = () => sertif(true).then(() => Baca.narator('sertifikat')); $('#arh').onclick = () => { $('#psaya').close(); Rehat.tampil(Math.max(1, ambil('menit', 0) % 120)); };
    $('#ahd').onclick = () => kejut({ sesi: 'UTS', ke: 1, kode: 'UTS-CONTOH', isi: 'Ini contoh layar reward untuk tiga peringkat teratas.', rata: 93, coba: 9, waktu: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }), dari: 3, nama: sesi.nama, nim: sesi.nim }); $('#psaya [data-pilih-guru]').addEventListener('click', () => $('#psaya').close());
  }
  async function sertif(contoh) {
    const tgl = w => new Date(w).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' }); if (contoh) { const r = Sertif.contoh(); return Sertif.lihat({ ...r, jenis: 'sertifikat', nama: 'Mahasiswa Contoh', nim: 'J0000260001', guru: Baca.jenis, waktu: tgl(r.waktu), contoh: true }); }
    const Z = ambil('best', {}), T = ambil('tuntasb', {}), C = ambil('coba', {}), rt = L => Math.round(L.reduce((a, b) => a + b, 0) / L.length * 10) / 10, kap = SECT.map(s => { const b = MODUL.map(m => m[0]).filter(n => n >= s[2] && n <= s[3]); return { rata: rt(b.map(n => Z[n])), selesai: Math.max(...b.map(n => T[n] || Date.now())) }; }), w = Math.max(...kap.map(k => k.selesai)); simpan('tuntas', w);
    return Sertif.lihat({ jenis: 'sertifikat', nomor: `${sesi.nim.slice(-3)}/IKN2207-PB/${new Date(w).getFullYear()}`, nama: sesi.nama, nim: sesi.nim, guru: Baca.jenis, waktu: tgl(w), capaian: kap, tuntas: MODUL.map(m => T[m[0]]), menit: ambil('menitb', {}), harian: ambil('harian', {}), jam: ambil('jam', {}), rata: rt(MODUL.map(m => Z[m[0]])), coba: Object.values(C).reduce((a, b) => a + b, 0), juara: [], contoh: !!window.CONTOH || sesi.nim === 'J0000260001' });
  }
  // Muncul sendiri satu kali saat syaratnya baru terpenuhi.
  function cekSertif() { if (!Kuis.ada || tuntas() < 14 || ambil('tuntas', 0) || $('dialog[open]')) return; sertif().then(() => Baca.narator('sertifikat')); }
  /* ---------- Layar kejutan. Isinya dikirim server hanya kepada yang berhak. ---------- */
  function kejut(h) {
    if (!h) return; h = { ...h, guru: Baca.jenis }; const H = ambil('hadiah', []); if (h.kode !== 'UTS-CONTOH') { if (!H.some(x => x.kode === h.kode)) simpan('hadiah', [...H, h]); simpan('lihat', [...new Set([...ambil('lihat', []), h.kode])]); }
    $$('dialog[open]').forEach(d => d.close()); const top = h.ke ? `Top ${h.ke}` : '', D = { jenis: 'poster', ...h, kelas: sesi?.kelas, contoh: h.kode === 'UTS-CONTOH' };
    const d = kotak('pkej', `<canvas aria-hidden="true"></canvas><button class="gtu" data-tutup aria-label="Tutup">${SILANG}</button><div class="kdh" aria-hidden="true"><i class="ksn"></i><div class="kps"><img alt=""></div><div class="kdb"><i class="kdt"><u></u></i><i class="kdk"></i></div></div>
      <div class="kji"><p class="kjs">Reward sesi ${aman(h.sesi)}</p><h2>${top ? `Selamat, Anda peringkat ${h.ke}!` : 'Selamat, Anda tuntas!'}</h2><p>${aman(h.isi)}${h.rata === undefined ? '' : ` Rata-rata Anda <b>${aman(String(h.rata).replace('.', ','))}</b>.`}</p>
      <ol class="kjl"><li><b>Unduh poster</b><span>Ini bukti Anda, dengan kode ${aman(h.kode)}.</span></li>${top ? '<li><b>Tunjukkan kepada dosen</b><span>Bawa pada pertemuan berikutnya.</span></li><li><b>Minta hadiah Anda</b><span>Dosen mencocokkan kode dan peringkat akhir.</span></li>' : `<li><b>Simpan sebagai bukti</b><span>Hadiah diberikan kepada ${aman(h.dari || 3)} peringkat teratas.</span></li><li><b>Naikkan rata-rata Anda</b><span>Evaluasi bab boleh diulang, dan peringkat ikut berubah.</span></li>`}</ol>
      <button class="neon kjb">Unduh poster</button></div>`);
    Sertif.gambar(D, 1, .5).then(c => { const i = $('.kps img', d); if (!i) return; i.src = c.toDataURL('image/jpeg', .88); i.alt = `Poster ${top || 'reward'} atas nama ${h.nama}`; d.classList.remove('buka2'); void d.offsetWidth; d.classList.add('buka2'); if (d.open) Baca.narator(top ? 'hadiah' : 'bab', top ? 0 : 1200); setTimeout(() => { if (d.open) kertas($('canvas', d), d); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1150); });
    $('.kjb', d).onclick = e => { const b = e.currentTarget; b.disabled = true; Sertif.unduh(D).finally(() => { b.disabled = false; }); };
  }
  function kertas(c, d) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const g = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight, K = Array.from({ length: 84 }, (_, i) => ({ x: Math.random() * W, y: -Math.random() * H, v: 1.6 + Math.random() * 2.6, r: Math.random() * 6, s: 5 + Math.random() * 7, w: ['#c9f26b', '#ffd36b', '#5fe3d9', '#ff8a5c', '#ffffff'][i % 5] })); let n = 0;
    const j = () => { if (!d.open || n++ > 420) return g.clearRect(0, 0, W, H); g.clearRect(0, 0, W, H); K.forEach(k => { k.y += k.v; k.r += .05; if (k.y > H + 12 && n < 190) k.y = -12; g.save(); g.translate(k.x + Math.sin(k.r) * 16, k.y); g.rotate(k.r); g.scale(1, Math.cos(k.r * 1.7)); g.fillStyle = k.w; g.beginPath(); g.moveTo(0, -k.s); g.lineTo(k.s * .6, -k.s * .2); g.lineTo(k.s * .35, k.s); g.lineTo(-k.s * .35, k.s); g.lineTo(-k.s * .6, -k.s * .2); g.fill(); g.restore(); }); requestAnimationFrame(j); }; j();
  }
  tampil();
  return { url: '', sah: () => true, buka: f => f?.(), dibaca, didengar, ditandai() {}, riwayat, kejut, sertif, cekSertif, get sesi() { return sesi; } };
})();


// Pertanyaan Varuna di tengah podcast. Pendengar menjawab dengan tombol, suaranya tetap berjalan.
const Tanya = (() => {
  let el, kini = '', jam; const nilai = {};
  const tutup = () => { clearTimeout(jam); el?.remove(); el = null; };
  function buka(n, i, b, wadah) {
    tutup(); el = document.createElement('div'); el.id = 'tny'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'Pertanyaan Varuna'); el.innerHTML = `<p></p><div></div>`; el.firstChild.textContent = LISAN.varuna[n][i];
    b[2].forEach((t, k) => { const x = document.createElement('button'); x.type = 'button'; x.textContent = t; x.onclick = e => { e.stopPropagation(); [...el.querySelectorAll('button')].forEach((y, j) => { y.disabled = true; if (j === b[3]) y.classList.add('bnr'); }); if (k !== b[3]) x.classList.add('slh'); nilai[n + '-' + i] = k === b[3]; const s = document.createElement('small'); s.textContent = k === b[3] ? 'Tepat. Dengarkan penjelasannya.' : 'Belum tepat. Dengarkan penjelasannya.'; el.append(s); clearTimeout(jam); jam = setTimeout(tutup, 5000); }; el.lastChild.append(x); });
    wadah.append(el);
  }
  function cek(A, n, wadah) {
    const w = VO['varuna' + n], B = BEAT[n]; if (!w || !B) return; let i = 0; while (i < w.length - 1 && w[i + 1] <= A.currentTime + .05) i++; const k = n + '-' + i; if (k === kini) return; const lalu = kini; kini = k;
    if (B[i][2] && !A.paused) buka(n, i, B[i], wadah); else if (el && !el.querySelector('small') && !(lalu === n + '-' + (i - 1) && 0)) { clearTimeout(jam); jam = setTimeout(tutup, 1500); }
  }
  Baca.audio.addEventListener('timeupdate', () => { if (Baca.bab) cek(Baca.audio, Baca.bab, document.body); }); Pod.audio.addEventListener('timeupdate', () => { const d = document.querySelector('#pod[open]'); if (d) cek(Pod.audio, Pod.bab, d); });
  document.addEventListener('close', tutup, true);
  return { tutup };
})();
