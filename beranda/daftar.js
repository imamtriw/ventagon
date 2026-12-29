// Daftar semua buku Ventagon, dipakai home dan sampul tiap buku. Menambah buku: isi siap: 1, alamat (folder buku dari akar situs), dan ket di baris bukunya.
const TINGKAT = [['Tahun pertama', '1'], ['Tahun kedua', '2'], ['Tahun ketiga', '3']];
const RAK = [
  { kode: 'IKN2101', judul: 'Akuakultur Umum', warna: '#1789a0' },
  { kode: 'IKN2102', judul: 'Biologi Ikan dan Avertebrata Air', warna: '#148068' },
  { kode: 'IKN2205', judul: 'Operasional dan Perawatan Sarpras Akuakultur', warna: '#0c5468' },
  { kode: 'IKN2207', judul: 'Teknik Produksi dan Pengelolaan Pakan', warna: '#3c8442', hero: 'varuna', siap: 1, alamat: 'ikn2207/?buka', ket: 'Baca dan dengarkan 14 bab, jelajahi pabrik pakan 3D, lalu susun formula dan uji mutu pakannya.' },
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
