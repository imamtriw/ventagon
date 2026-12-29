# ventagon

Situs Ventagon: https://imamtriw.github.io/ventagon/

- `index.html` dan `beranda/`: home dengan rak semua buku. Daftar bukunya ada di `beranda/daftar.js`.
- `ikn2207/`: buku Teknik Produksi dan Pengelolaan Pakan.
  - `materi.html` dan `materi/`: Bab 1 sampai 14, peta belajar, glosarium, kartu hafalan, animasi, dan suara Varuna (`materi/suara/bab1.mp3` sampai `bab14.mp3`).
  - `lab.html`: Pabrik 3D, formulasi, uji pakan, dan statistika.
- `ikn2211/`: buku Teknik Produksi dan Rekayasa Pakan Alami.
- `suara/`: audio guru. Satu folder per guru, satu berkas MP3 per bab.

Menambah buku: buat foldernya, lalu di `beranda/daftar.js` isi `siap: 1`, `alamat`, dan `ket` pada baris bukunya.

Animasi buku sama untuk semua buku. Contoh pemakaiannya di `ikn2207/index.html`: panggil `Sampul.pasang('KODE', { sah, masuk, tujuan })` dari `beranda/sampul.js`, lalu pasang `beranda/tiba.js` di awal `<body>` halaman isi supaya cahayanya memudar di sana.

Jangan menaruh kunci soal atau data mahasiswa di sini.
