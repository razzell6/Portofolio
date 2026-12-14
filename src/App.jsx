import { useEffect, useState } from 'react';
import hafidzPhoto from './assets/Hafidz.jpeg';

const EMAIL = 'hafidzraharjo123@gmail.com';
const GITHUB = 'https://github.com/razzell6';
const GITHUB_USER = 'razzell6';
const LINKEDIN = 'https://www.linkedin.com/in/hafidz-raharjo-b7a823283/';
const CV_URL = '/CV-Hafidz-Raharjo.pdf';
const CV_NAMA = 'CV-Hafidz-Raharjo.pdf';
const TAHUN = new Date().getFullYear();

const KATA_KETIK = ['Hafidz Raharjo', 'Web Developer', 'System Analyst'];

const DOCK = [
  { id: 'beranda', label: 'Beranda', ikon: 'home' },
  { id: 'tentang', label: 'Tentang', ikon: 'user' },
  { id: 'proyek', label: 'Proyek', ikon: 'spark' },
  { id: 'github', label: 'GitHub', ikon: 'github' },
  { id: 'keahlian', label: 'Keahlian', ikon: 'stack' },
  { id: 'kontak', label: 'Kontak', ikon: 'send' },
];

const SECTION_IDS = DOCK.map((d) => d.id);

const HERO_STAT = [
  { nilai: '5', teks: 'Proyek kuliah & riset, dari aplikasi tim hingga analisis keputusan' },
  { nilai: '5.151', teks: 'Kombinasi bobot aspek yang diuji untuk sensitivitas peringkat' },
];

const MARQUEE = [
  { nama: 'React', ikon: 'code' },
  { nama: 'Next.js', ikon: 'layout' },
  { nama: 'Tailwind CSS', ikon: 'bolt' },
  { nama: 'Supabase', ikon: 'db' },
  { nama: 'PostgreSQL', ikon: 'db' },
  { nama: 'Java OOP', ikon: 'terminal' },
  { nama: 'Python', ikon: 'terminal' },
  { nama: 'AHP & Profile Matching', ikon: 'target' },
  { nama: 'BPMN', ikon: 'flow' },
  { nama: 'Vercel', ikon: 'cloud' },
];

const PROYEK = [
  {
    id: 'phelya-express',
    unggulan: true,
    nama: 'Phelya Express',
    jenis: 'Proyek tim, 3 orang',
    konteks: 'Pemrograman Web, UNNES, 2026',
    ringkas:
      'Aplikasi web pengiriman dan pelacakan paket untuk tamu, pelanggan, kurir, dan admin. Pengguna menghitung tarif, membuat pesanan, melacak resi di peta simulasi, dan menerima notifikasi Web Push. Admin menugaskan kurir dan mengonfirmasi pembayaran.',
    peran:
      'Konsep sistem dan alur halaman, arahan antarmuka dengan mode terang dan gelap, serta pengujian dan review revisi fitur. Alur pengguna yang saya susun mencakup 4 aktor dan 26 kebutuhan fungsional.',
    status:
      'Berjalan online dengan data simulasi. Rekan tim mengimplementasikan kode dengan bantuan AI coding tool, termasuk database, worker notifikasi, dan deployment.',
    sorotan: [
      {
        nilai: '26',
        teks: 'Kebutuhan fungsional untuk 4 aktor di alur pengguna: tamu, pelanggan, kurir, dan admin',
      },
    ],
    stack: ['Next.js', 'Tailwind CSS', 'Supabase (PostgreSQL, Auth, RLS)', 'Vercel'],
    tautan: [
      { label: 'Demo', href: 'https://phelya-express.vercel.app' },
      { label: 'Repositori', href: 'https://github.com/razzell6/phelya-express' },
    ],
  },
  {
    id: 'ahp-profile-matching',
    unggulan: true,
    nama: 'Verifikasi AHP dan Profile Matching pada pemilihan e-wallet',
    jenis: 'Tugas riset, saya penulis utama',
    konteks: 'Sistem Pendukung Keputusan, UNNES, 2026',
    ringkas:
      'Analisis ulang data sekunder dari Aulia dkk. (2026), yang memeringkat lima e-wallet di Kota Medan. Saya mereproduksi bobot AHP (λmaks 9,084; CR 0,007) dan skor Profile Matching, mendokumentasikan 11 ketidaksesuaian pelaporan, lalu menguji peringkat pada 6 skenario dan 5.151 kombinasi bobot aspek.',
    peran: 'Penulis utama. Penulisan dan analisis saya kerjakan mandiri.',
    temuan:
      'Selisih OVO dan DANA sebesar 0,029 bersumber dari satu sel kriteria. GoPay dan LinkAja tetap di dua posisi bawah pada semua skenario.',
    status: 'Tugas kuliah. Naskah belum diajukan atau diterbitkan.',
    sorotan: [
      { nilai: '11', teks: 'Ketidaksesuaian artikel sumber yang terdokumentasi' },
      { nilai: '5.151', teks: 'Kombinasi bobot aspek yang diuji untuk sensitivitas peringkat' },
    ],
    stack: ['AHP', 'Profile Matching', 'Microsoft Excel (332 rumus)', 'Python'],
    tautan: [],
  },
  {
    id: 'ayam-pulang-kandang',
    unggulan: false,
    nama: 'Ayam Pulang Kandang',
    jenis: 'Tugas kuliah',
    konteks: 'PBO, Semester 3, UNNES, 2026',
    ringkas:
      'Game arcade 2D berbasis cerita: anak ayam menyeberangi jalan raya di 5 level, dengan 3 nyawa, 6 jenis kendaraan, dan 5 jenis item. Dua kelas abstrak, Kendaraan dan Item, memakai abstraction, overriding, polymorphism, dan overloading.',
    peran:
      'Logika dasar, struktur pewarisan kelas, dan aturan gameplay saya susun sendiri. AI membantu penyempurnaan dan debugging. Seluruh gambar dan suara dibuat dengan bantuan AI.',
    stack: ['Java', 'Greenfoot 3.9.0'],
    tautan: [{ label: 'Repositori', href: 'https://github.com/razzell6/greenfoot-ayam' }],
  },
  {
    id: 'find-kost',
    unggulan: false,
    nama: 'Find-Kost',
    jenis: 'Proyek kuliah',
    konteks: 'Pemrograman Web, UNNES, Mei – Jun 2026',
    ringkas:
      'Aplikasi web pencari kost untuk area sekitar UNNES: Sekaran, Banaran, Patemon, dan Ngijo. Daftar dan masuk akun berjalan lewat Supabase Auth, dan skema PostgreSQL mencakup pengguna, kost, dan kamar.',
    peran:
      'Kerangka, struktur folder, logika komponen, dan alur data saya susun sendiri. AI membantu styling dan boilerplate.',
    status: 'Halaman detail kost masih memakai data statis, dan fitur booking belum terhubung.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Supabase'],
    tautan: [
      { label: 'Demo', href: 'https://find-kost.vercel.app' },
      { label: 'Repositori', href: 'https://github.com/razzell6/find-kost' },
    ],
  },
  {
    id: 'uts-web-sma',
    unggulan: false,
    nama: 'UTS Web SMA',
    jenis: 'Tugas UTS',
    konteks: 'Pemrograman Web, UNNES, Sep – Okt 2026',
    ringkas:
      'Situs sekolah dengan 7 jenis halaman publik (beranda, profil, guru, ekstrakurikuler, prestasi, berita dengan paginasi, dan detail berita) serta dasbor admin untuk tambah, ubah, dan hapus konten. Login admin diverifikasi di server dengan cookie HttpOnly dan token HMAC.',
    peran: 'Kerangka dan logika saya kerjakan sendiri. AI membantu styling dan debugging.',
    status:
      'Proyek latihan, bukan situs resmi sekolah dan tidak berafiliasi dengannya. Data hasil edit tersimpan di Local Storage browser, belum ada database.',
    stack: ['Next.js 16', 'React 19', 'Tailwind CSS 4', 'Vercel'],
    tautan: [{ label: 'Repositori', href: 'https://github.com/razzell6/UTS-WEB-SMA' }],
  },
];

const PROYEK_UNGGULAN = PROYEK.filter((p) => p.unggulan);
const PROYEK_LAIN = PROYEK.filter((p) => !p.unggulan);

const ORGANISASI = [
  {
    tahun: '2025',
    judul: 'Volunteer, Divisi Perlengkapan (Perkap)',
    instansi: 'Lentera Kasih',
    deskripsi:
      'Mengelola pemeriksaan kondisi peralatan sebelum dan sesudah peminjaman, pendataan, pelabelan barang berdasarkan sumber peminjaman, serta dokumentasi arsip kegiatan secara tertib sesuai prosedur.',
  },
  {
    tahun: '2023 – 2024',
    judul: 'Anggota Tim Promosi',
    instansi: 'Event Bless SMA dan Event Sekar SMA',
    deskripsi: 'Berperan dalam tim promosi kegiatan sekolah.',
  },
];

const PENDIDIKAN = [
  {
    tahun: '2025 – Sekarang',
    judul: 'Universitas Negeri Semarang (UNNES)',
    instansi: 'Sarjana (S1) Sistem Informasi',
    deskripsi:
      'Mata kuliah semester 3: Pemrograman Web, Pemrograman Berorientasi Objek, Sistem Pendukung Keputusan, Analisis Proses Bisnis, Statistika Terapan, dan Jaringan Komputer.',
  },
  {
    tahun: '2022 – 2025',
    judul: 'SMA Negeri 1 Temanggung',
    instansi: 'Kurikulum Merdeka',
    deskripsi: '',
  },
];

const REPO_GITHUB = [
  {
    nama: 'phelya-express',
    bahasa: 'JavaScript',
    warna: '#f1e05a',
    deskripsi: 'Aplikasi web pengiriman dan pelacakan paket: tarif, pesanan, resi, dan notifikasi.',
    href: 'https://github.com/razzell6/phelya-express',
  },
  {
    nama: 'find-kost',
    bahasa: 'JavaScript',
    warna: '#f1e05a',
    deskripsi: 'Pencari kost di sekitar UNNES dengan React, Vite, Tailwind CSS, dan Supabase Auth.',
    href: 'https://github.com/razzell6/find-kost',
  },
  {
    nama: 'UTS-WEB-SMA',
    bahasa: 'JavaScript',
    warna: '#f1e05a',
    deskripsi: 'Situs sekolah latihan dengan dasbor admin, dibangun dengan Next.js dan Tailwind CSS.',
    href: 'https://github.com/razzell6/UTS-WEB-SMA',
  },
  {
    nama: 'greenfoot-ayam',
    bahasa: 'Java',
    warna: '#b07219',
    deskripsi: 'Ayam Pulang Kandang: game arcade Greenfoot untuk tugas Pemrograman Berorientasi Objek.',
    href: 'https://github.com/razzell6/greenfoot-ayam',
  },
];

const KEAHLIAN = [
  {
    judul: 'Web Development',
    item: [
      { nama: 'React', ikon: 'code' },
      { nama: 'Next.js (dasar)', ikon: 'layout' },
      { nama: 'Vite', ikon: 'bolt' },
      { nama: 'Tailwind CSS', ikon: 'layout' },
      { nama: 'JavaScript', ikon: 'code' },
      { nama: 'Supabase (Auth)', ikon: 'db' },
      { nama: 'PostgreSQL (perancangan skema)', ikon: 'db' },
    ],
  },
  {
    judul: 'Analisis Sistem & Keputusan',
    item: [
      { nama: 'AHP', ikon: 'target' },
      { nama: 'Profile Matching', ikon: 'target' },
      { nama: 'Microsoft Excel (model berumus)', ikon: 'table' },
      { nama: 'BPMN', ikon: 'flow' },
      { nama: 'Pengujian fungsional manual', ikon: 'check' },
      { nama: 'Perancangan alur pengguna', ikon: 'flow' },
    ],
  },
  {
    judul: 'Pemrograman & Deployment',
    item: [
      { nama: 'Java (OOP)', ikon: 'terminal' },
      { nama: 'Python', ikon: 'terminal' },
      { nama: 'Greenfoot', ikon: 'terminal' },
      { nama: 'Git dan GitHub', ikon: 'branch' },
      { nama: 'Vercel', ikon: 'cloud' },
    ],
  },
];

/* Data pratinjau Phelya Express: aturan tarif dan urutan status disalin dari kode repositori
   (src/lib/tariff.js dan src/lib/status.js). Tarif di repositori masih data dummy. */
const KOTA = [
  { id: 'semarang', nama: 'Semarang', lat: -6.9667, lng: 110.4167 },
  { id: 'jakarta', nama: 'Jakarta', lat: -6.2088, lng: 106.8456 },
  { id: 'bandung', nama: 'Bandung', lat: -6.9175, lng: 107.6191 },
  { id: 'surabaya', nama: 'Surabaya', lat: -7.2575, lng: 112.7521 },
  { id: 'yogyakarta', nama: 'Yogyakarta', lat: -7.7956, lng: 110.3695 },
  { id: 'solo', nama: 'Surakarta', lat: -7.5755, lng: 110.8243 },
  { id: 'cirebon', nama: 'Cirebon', lat: -6.7063, lng: 108.557 },
  { id: 'tegal', nama: 'Tegal', lat: -6.8694, lng: 109.1402 },
  { id: 'malang', nama: 'Malang', lat: -7.9666, lng: 112.6326 },
  { id: 'bogor', nama: 'Bogor', lat: -6.5971, lng: 106.806 },
  { id: 'denpasar', nama: 'Denpasar', lat: -8.6705, lng: 115.2126 },
];

const ZONA = [
  { id: 1, nama: 'Zona 1 · Dalam Kota', maxKm: 40, perKg: 8000 },
  { id: 2, nama: 'Zona 2 · Antar Kota Dekat', maxKm: 250, perKg: 11000 },
  { id: 3, nama: 'Zona 3 · Antar Provinsi', maxKm: 700, perKg: 15000 },
  { id: 4, nama: 'Zona 4 · Jarak Jauh', maxKm: Infinity, perKg: 21000 },
];

const LAYANAN = {
  reguler: {
    id: 'reguler',
    nama: 'Phelya Reguler',
    singkat: 'Hemat',
    pengali: 1,
    minBerat: 1,
    estimasi: { 1: '1 hari', 2: '2 hari', 3: '3 hari', 4: '4 – 6 hari' },
  },
  kilat: {
    id: 'kilat',
    nama: 'Phelya Kilat',
    singkat: 'Besok Sampai',
    pengali: 1.6,
    minBerat: 1,
    estimasi: { 1: 'Hari ini', 2: '1 hari', 3: '1 – 2 hari', 4: '2 – 3 hari' },
  },
  same_day: {
    id: 'same_day',
    nama: 'Phelya Same Day',
    singkat: 'Dalam Kota',
    pengali: 2.4,
    minBerat: 1,
    maxZona: 2,
    estimasi: { 1: '6 – 8 jam', 2: 'Hari ini' },
  },
  kargo: {
    id: 'kargo',
    nama: 'Phelya Kargo',
    singkat: '> 10 kg',
    pengali: 0.7,
    minBerat: 10,
    estimasi: { 1: '1 – 2 hari', 2: '2 – 3 hari', 3: '3 – 5 hari', 4: '5 – 8 hari' },
  },
};

const ALUR_STATUS = [
  { kunci: 'menunggu_kurir', label: 'Menunggu Kurir', aksi: 'Ambil Paket' },
  { kunci: 'diambil', label: 'Diambil Kurir', aksi: 'Mulai Antar' },
  { kunci: 'dalam_perjalanan', label: 'Dalam Perjalanan', aksi: 'Konfirmasi Sampai & Serah Terima' },
  { kunci: 'sampai', label: 'Sampai Tujuan', aksi: null },
];

function haversine(a, b) {
  const R = 6371;
  const rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const x =
    Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

function hitungOngkir({ asal, tujuan, berat, layanan }) {
  const svc = LAYANAN[layanan];
  const a = KOTA.find((k) => k.id === asal);
  const b = KOTA.find((k) => k.id === tujuan);
  if (!svc) return { ok: false, error: 'Pilih layanan terlebih dahulu.' };
  if (!a || !b) return { ok: false, error: 'Pilih kota asal dan kota tujuan.' };
  const kg = Number(berat);
  if (!Number.isFinite(kg) || kg <= 0) return { ok: false, error: 'Berat harus lebih dari 0 kg.' };
  if (kg > 100) return { ok: false, error: 'Berat maksimal 100 kg per paket.' };
  if (kg < svc.minBerat) return { ok: false, error: `${svc.nama} minimal ${svc.minBerat} kg.` };

  const jarak = Math.round(haversine(a, b));
  const zona = ZONA.find((z) => jarak <= z.maxKm) ?? ZONA[ZONA.length - 1];
  if (svc.maxZona && zona.id > svc.maxZona) {
    return { ok: false, error: `${svc.nama} hanya tersedia untuk Zona 1 dan 2.` };
  }

  const tertagih = Math.ceil(kg);
  const ongkir = Math.round((tertagih * zona.perKg * svc.pengali) / 500) * 500;
  return { ok: true, zona, jarak, tertagih, ongkir, estimasi: svc.estimasi[zona.id] ?? '-' };
}

const RUPIAH = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

/* Data pratinjau AHP dan Profile Matching: disalin dari berkas hitung ulang
   (sheet Skenario). Skor memakai skala 1 sampai 5. */
const ALTERNATIF = ['DANA', 'OVO', 'ShopeePay', 'GoPay', 'LinkAja'];

const SKENARIO = [
  {
    kode: 'Dasar',
    judul: 'Dasar: bobot artikel, CF:SF 60:40, profil ideal dari bobot AHP',
    skor: [4.366, 4.395, 4.291, 4.129, 3.919],
  },
  { kode: 'A1', judul: 'CF:SF = 50:50', skor: [4.322, 4.359, 4.26, 4.099, 3.951] },
  { kode: 'A2', judul: 'CF:SF = 70:30', skor: [4.41, 4.431, 4.322, 4.159, 3.887] },
  {
    kode: 'B1',
    judul: 'Kelebihan kompetensi (GAP > 0) tidak dihukum, bobot 5',
    skor: [4.632, 4.632, 4.632, 4.366, 3.998],
  },
  { kode: 'B2', judul: 'Profil ideal = 5 untuk semua kriteria', skor: [3.85, 3.792, 4, 3.526, 3] },
  {
    kode: 'C',
    judul: 'Core Factor aspek kemudahan memakai C6 (label Tabel 9)',
    skor: [4.216, 4.245, 4.191, 3.979, 3.869],
  },
  {
    kode: 'D',
    judul: 'Bobot keamanan 36%, bobot lain proporsional',
    skor: [4.397, 4.431, 4.308, 4.153, 4.052],
  },
];

const PORSI_PERINGKAT_1 = [0.007, 0.847, 0, 0, 0.146];

const KOMA = (angka, desimal) => angka.toFixed(desimal).replace('.', ',');

const FMT_TANGGAL = new Intl.DateTimeFormat('id-ID', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
});
const FMT_JAM = new Intl.DateTimeFormat('id-ID', {
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

function formatWaktu(tanggal) {
  return {
    tanggal: FMT_TANGGAL.format(tanggal),
    jam: FMT_JAM.format(tanggal).replace('.', ':'),
  };
}

const WAKTU_AWAL = formatWaktu(new Date());

const TEMA_KUNCI = 'tema-portofolio';

function bacaTema() {
  try {
    const tersimpan = window.localStorage.getItem(TEMA_KUNCI);
    if (tersimpan === 'light' || tersimpan === 'dark') return tersimpan;
  } catch {
    /* penyimpanan browser tidak tersedia: pakai tema bawaan */
  }
  return 'dark';
}

const TEMA_AWAL = typeof window === 'undefined' ? 'dark' : bacaTema();

/* Atribut tema dipasang sebelum render pertama agar tidak ada kilatan warna. */
if (typeof document !== 'undefined') {
  document.documentElement.dataset.theme = TEMA_AWAL;
}

function useTema() {
  const [tema, setTema] = useState(TEMA_AWAL);

  useEffect(() => {
    document.documentElement.dataset.theme = tema;
  }, [tema]);

  function ganti() {
    const berikut = tema === 'dark' ? 'light' : 'dark';
    setTema(berikut);
    try {
      window.localStorage.setItem(TEMA_KUNCI, berikut);
    } catch {
      /* pilihan tema tidak tersimpan, tetap berlaku selama halaman terbuka */
    }
  }

  return [tema, ganti];
}

function useKurangiGerak() {
  const [kurangi, setKurangi] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const ubah = () => setKurangi(mq.matches);
    mq.addEventListener('change', ubah);
    return () => mq.removeEventListener('change', ubah);
  }, []);

  return kurangi;
}

function useKetik(kata, kurangiGerak) {
  const [s, setS] = useState({ i: 0, n: 0, hapus: false });

  useEffect(() => {
    if (kurangiGerak) return undefined;
    const kataIni = kata[s.i];
    let jeda = s.hapus ? 36 : 85;
    let berikut;
    if (!s.hapus && s.n === kataIni.length) {
      jeda = 1700;
      berikut = { i: s.i, n: s.n, hapus: true };
    } else if (s.hapus && s.n === 0) {
      jeda = 320;
      berikut = { i: (s.i + 1) % kata.length, n: 0, hapus: false };
    } else {
      berikut = { i: s.i, n: s.n + (s.hapus ? -1 : 1), hapus: s.hapus };
    }
    const timer = window.setTimeout(() => setS(berikut), jeda);
    return () => window.clearTimeout(timer);
  }, [s, kata, kurangiGerak]);

  return kurangiGerak ? kata[0] : kata[s.i].slice(0, s.n);
}

function useWaktu() {
  const [waktu, setWaktu] = useState(WAKTU_AWAL);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const baru = formatWaktu(new Date());
      setWaktu((lama) =>
        lama.jam === baru.jam && lama.tanggal === baru.tanggal ? lama : baru,
      );
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  return waktu;
}

function useSectionAktif(ids) {
  const [aktif, setAktif] = useState('beranda');

  useEffect(() => {
    let rafId = 0;

    const hitung = () => {
      rafId = 0;
      const garisBaca = window.innerHeight * 0.2;
      let terpilih = ids[0];
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= garisBaca) terpilih = id;
      });
      const diDasar =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setAktif(diDasar ? ids[ids.length - 1] : terpilih);
    };

    const jadwalkan = () => {
      if (rafId === 0) rafId = window.requestAnimationFrame(hitung);
    };

    jadwalkan();
    window.addEventListener('scroll', jadwalkan, { passive: true });
    window.addEventListener('resize', jadwalkan);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', jadwalkan);
      window.removeEventListener('resize', jadwalkan);
    };
  }, [ids]);

  return aktif;
}

function Ikon({ children, className = 'h-4 w-4', isi = false, viewBox = '0 0 24 24' }) {
  return (
    <svg
      viewBox={viewBox}
      fill={isi ? 'currentColor' : 'none'}
      stroke={isi ? 'none' : 'currentColor'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {children}
    </svg>
  );
}

const GAMBAR = {
  home: (
    <>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-6h4v6" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V10" />
      <path d="M10 20V4" />
      <path d="M16 20v-7" />
      <path d="M21 20H3" />
    </>
  ),
  spark: (
    <>
      <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
      <path d="M19 17v4M17 19h4" />
    </>
  ),
  stack: (
    <>
      <path d="m12 3 9 5-9 5-9-5z" />
      <path d="m3 13 9 5 9-5" />
    </>
  ),
  send: (
    <>
      <path d="M21 3 3 10.5l7 2.5 2.5 7z" />
      <path d="M21 3 10 13" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7" />,
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  panah: (
    <>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </>
  ),
  code: (
    <>
      <path d="m8 8-4 4 4 4" />
      <path d="m16 8 4 4-4 4" />
      <path d="m14 5-4 14" />
    </>
  ),
  db: (
    <>
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6" />
      <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>
  ),
  flow: (
    <>
      <rect x="3" y="3" width="6" height="6" rx="1" />
      <rect x="15" y="15" width="6" height="6" rx="1" />
      <path d="M9 6h4a2 2 0 0 1 2 2v7" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4" />
    </>
  ),
  table: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 10h18M9 4v16" />
    </>
  ),
  terminal: (
    <>
      <path d="m4 6 5 6-5 6" />
      <path d="M12 19h8" />
    </>
  ),
  branch: (
    <>
      <circle cx="6" cy="5" r="2" />
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="8" r="2" />
      <path d="M6 7v10" />
      <path d="M18 10c0 5-12 3-12 7" />
    </>
  ),
  cloud: <path d="M7 18a4 4 0 0 1-.5-7.97A6 6 0 0 1 18 9a4.5 4.5 0 0 1 0 9z" />,
  layout: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </>
  ),
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  repo: (
    <>
      <path d="M5 4h12a2 2 0 0 1 2 2v13H7a2 2 0 0 1-2-2z" />
      <path d="M5 17a2 2 0 0 1 2-2h12" />
    </>
  ),
  dokumen: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
      <path d="M12 11v6" />
      <path d="m9.5 14.5 2.5 2.5 2.5-2.5" />
    </>
  ),
  bintang: <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" />,
  matahari: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  bulan: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />,
  atas: (
    <>
      <path d="M12 19V5" />
      <path d="m5 12 7-7 7 7" />
    </>
  ),
};

function IkonGitHub({ className = 'h-5 w-5' }) {
  return (
    <Ikon isi viewBox="0 0 16 16" className={className}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </Ikon>
  );
}

function IkonLinkedIn({ className = 'h-5 w-5' }) {
  return (
    <Ikon isi className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </Ikon>
  );
}

function Gambar({ nama, className = 'h-4 w-4' }) {
  return <Ikon className={className}>{GAMBAR[nama]}</Ikon>;
}

function Eyebrow({ children }) {
  return (
    <span className="eyebrow">
      <Ikon isi className="h-3 w-3">
        {GAMBAR.bintang}
      </Ikon>
      {children}
    </span>
  );
}

function TautanLuar({ href, children, className = '' }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (buka di tab baru)</span>
    </a>
  );
}

function KartuProfil() {
  const kurangiGerak = useKurangiGerak();
  const ketik = useKetik(KATA_KETIK, kurangiGerak);
  const [tersalin, setTersalin] = useState(false);

  async function salin() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setTersalin(true);
      window.setTimeout(() => setTersalin(false), 2200);
    } catch {
      window.location.hash = 'kontak';
    }
  }

  return (
    <aside
      aria-label="Profil Hafidz Raharjo"
      className="relative shrink-0 lg:sticky lg:top-[var(--pad-y)] lg:h-[calc(100dvh_-_var(--pad-y)_*_2)] lg:w-[clamp(21rem,24.8vw,31.5rem)] lg:self-start"
    >
      {/* Kapsul status berada di luar elemen overflow-hidden agar menggantung di tepi kiri kartu.
          Pada writing-mode vertikal, px-* berlaku ke sumbu vertikal dan py-* ke sumbu horizontal. */}
      <div className="vertical-text absolute -left-3.5 top-1/2 z-20 hidden -translate-y-1/2 items-center gap-2 rounded-full border border-line bg-canvas px-3.5 py-2 text-[11px] font-medium leading-4 text-ink shadow-lg shadow-black/30 lg:flex">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-signal opacity-75 motion-safe:animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
        </span>
        <span>Terbuka untuk peluang</span>
      </div>

      <div className="bezel h-[38rem] sm:h-[42rem] lg:h-full">
        <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.375rem] bg-zinc-900">
          <img
            src={hafidzPhoto}
            alt="Foto Hafidz Raharjo"
            className="absolute inset-0 h-full w-full object-cover object-top grayscale contrast-115 transition duration-500 group-hover:grayscale-0 group-has-[:focus-visible]:grayscale-0 light:grayscale-0"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#09090b] via-[#09090b]/85 to-transparent"
          />

          <div className="relative z-10 flex items-start justify-between p-6 2xl:p-8">
            <a
              href="#beranda"
              aria-label="Kembali ke beranda"
              className="text-[1.75rem] font-extrabold leading-none tracking-[-0.08em] text-white 2xl:text-[2rem]"
            >
              HR
            </a>

            <div className="flex flex-col gap-2">
              <TautanLuar href={GITHUB} className="glass-btn">
                <IkonGitHub />
                <span className="sr-only">GitHub</span>
              </TautanLuar>
              <TautanLuar href={LINKEDIN} className="glass-btn">
                <IkonLinkedIn className="h-[18px] w-[18px]" />
                <span className="sr-only">LinkedIn</span>
              </TautanLuar>
              <a href={`mailto:${EMAIL}`} aria-label="Kirim email" className="glass-btn">
                <Gambar nama="mail" className="h-[18px] w-[18px]" />
              </a>
              <button
                type="button"
                onClick={salin}
                aria-label={tersalin ? 'Email tersalin' : 'Salin alamat email'}
                className="glass-btn"
              >
                {tersalin ? (
                  <Gambar nama="check" className="h-[18px] w-[18px] text-signal" />
                ) : (
                  <Gambar nama="copy" className="h-[18px] w-[18px]" />
                )}
              </button>
              <span role="status" className="sr-only">
                {tersalin ? 'Email tersalin' : ''}
              </span>
            </div>
          </div>

          <div className="relative z-10 px-6 pb-6 2xl:px-8 2xl:pb-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-xl border border-white/15 bg-black/45 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-md">
                Sistem Informasi · UNNES
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-black/45 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-md lg:hidden">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-signal opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
                </span>
                Terbuka untuk peluang
              </span>
            </div>

            <p className="mt-4 whitespace-nowrap text-lg font-medium leading-tight tracking-[-0.02em] text-white min-[400px]:text-xl lg:text-[clamp(1.25rem,1.5vw,1.875rem)]">
              <span className="sr-only">
                Halo, saya Hafidz Raharjo, Web Developer, dan System Analyst.
              </span>
              <span aria-hidden="true">
                Halo, saya {ketik}
                <span className="caret" />
              </span>
            </p>

            <p className="mt-3 text-sm leading-relaxed text-white/65">
              Web development dan analisis sistem. Berdomisili di Temanggung, Jawa Tengah.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-3 border-t border-white/10 pt-5">
              <a href="#kontak" className="inline-flex items-center gap-2">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-accent-strong text-white">
                  <Gambar nama="panah" className="h-4 w-4" />
                </span>
                <span className="rounded-full bg-btn px-3.5 py-2.5 text-sm font-semibold text-btn-ink transition-colors hover:bg-btn-hover">
                  Hubungi saya
                </span>
              </a>
              <a
                href={CV_URL}
                download={CV_NAMA}
                className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-white/85 transition-colors hover:text-white"
              >
                <Gambar nama="dokumen" className="h-4 w-4" />
                Unduh CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

function JamWidget() {
  const waktu = useWaktu();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-[var(--pad-x)] top-12 z-40 hidden text-right text-sm leading-5 text-muted xl:block"
    >
      <p>{waktu.tanggal}</p>
      <p className="font-semibold text-soft">{waktu.jam}</p>
    </div>
  );
}

function TombolTema({ tema, ganti, className }) {
  const terang = tema === 'light';
  return (
    <button
      type="button"
      onClick={ganti}
      aria-label={terang ? 'Ganti ke mode gelap' : 'Ganti ke mode terang'}
      className={className}
    >
      <Gambar nama={terang ? 'bulan' : 'matahari'} className="h-[18px] w-[18px]" />
      <span className="dock-tip hidden lg:block" aria-hidden="true">
        {terang ? 'Mode gelap' : 'Mode terang'}
      </span>
    </button>
  );
}

function Dock({ aktif, tema, ganti }) {
  return (
    <div className="fixed bottom-3 left-1/2 z-50 -translate-x-1/2 lg:bottom-auto lg:left-auto lg:right-[var(--pad-x)] lg:top-1/2 lg:flex lg:translate-x-0 lg:-translate-y-1/2 lg:flex-col lg:items-center lg:gap-2">
      <TombolTema
        tema={tema}
        ganti={ganti}
        className="dock-round dock-round-accent hidden lg:grid"
      />

      <nav aria-label="Navigasi bagian" className="max-w-[calc(100vw-1rem)]">
        <ul className="dock m-0 list-none flex-row lg:flex-col">
          {DOCK.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-label={item.label}
                aria-current={aktif === item.id ? 'true' : undefined}
                className="dock-item"
              >
                {item.ikon === 'github' ? (
                  <IkonGitHub className="h-[18px] w-[18px]" />
                ) : (
                  <Gambar nama={item.ikon} className="h-[18px] w-[18px]" />
                )}
                <span className="dock-tip hidden lg:block" aria-hidden="true">
                  {item.label}
                </span>
              </a>
            </li>
          ))}
          <li className="lg:hidden">
            <TombolTema tema={tema} ganti={ganti} className="dock-item" />
          </li>
        </ul>
      </nav>

      <ul aria-label="Pintasan" className="dock m-0 hidden list-none lg:flex lg:flex-col">
        <li>
          <a href="#kontak" aria-label="Hubungi saya" className="dock-item">
            <Gambar nama="panah" className="h-[18px] w-[18px]" />
            <span className="dock-tip" aria-hidden="true">
              Hubungi saya
            </span>
          </a>
        </li>
        <li>
          <a href={CV_URL} download={CV_NAMA} aria-label="Unduh CV" className="dock-item">
            <Gambar nama="dokumen" className="h-[18px] w-[18px]" />
            <span className="dock-tip" aria-hidden="true">
              Unduh CV
            </span>
          </a>
        </li>
      </ul>

      <a href="#beranda" aria-label="Kembali ke atas" className="dock-round hidden lg:grid">
        <Gambar nama="atas" className="h-[18px] w-[18px]" />
        <span className="dock-tip" aria-hidden="true">
          Kembali ke atas
        </span>
      </a>
    </div>
  );
}

function Marquee() {
  return (
    <div className="marquee" role="group" aria-label="Teknologi dan metode yang saya pakai">
      <div className="marquee-track">
        {[0, 1].map((salinan) => (
          <ul key={salinan} className="marquee-group" aria-hidden={salinan === 1 ? 'true' : undefined}>
            {MARQUEE.map((item) => (
              <li
                key={item.nama}
                className="flex items-center gap-2.5 whitespace-nowrap rounded-xl border border-line bg-tint px-5 py-4 text-sm font-medium text-ink"
              >
                <Gambar nama={item.ikon} className="h-4 w-4 text-accent" />
                {item.nama}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

function Beranda() {
  return (
    <section id="beranda" className="scroll-mt-10 lg:pt-10">
      <h1 className="type-hero rise max-w-[40rem]">
        Dari konsep ke kode, <span className="text-accent">terukur dengan data.</span>
      </h1>
      <p
        className="rise mt-5 max-w-[34rem] text-base leading-relaxed text-muted sm:text-[1.0625rem]"
        style={{ animationDelay: '90ms' }}
      >
        Mahasiswa Sistem Informasi di Universitas Negeri Semarang. Membangun aplikasi web dengan
        React, Next.js, dan Supabase, serta memverifikasi model keputusan multikriteria.
      </p>

      <div className="mt-9 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {HERO_STAT.map((s) => (
          <div key={s.nilai} className="card flex min-h-[9.5rem] flex-col justify-between gap-5 p-6">
            <p className="type-stat">{s.nilai}</p>
            <p className="max-w-[22rem] text-sm leading-relaxed text-muted">{s.teks}</p>
          </div>
        ))}
      </div>

      <p className="mt-16 text-center text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
        Teknologi &amp; metode yang digunakan
      </p>
      <div className="mt-6">
        <Marquee />
      </div>
    </section>
  );
}

function Tentang() {
  return (
    <section id="tentang" className="scroll-mt-10">
      <Eyebrow>Tentang saya</Eyebrow>
      <h2 className="type-h2 mt-5 max-w-3xl">
        Membangun aplikasi web
        <br />
        <span className="text-accent">dan menguji keputusan dengan data.</span>
      </h2>

      <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-soft">
        <p>
          Saya mahasiswa Sarjana Sistem Informasi di Universitas Negeri Semarang. Fokus saya web
          development: React, Next.js, dan Tailwind CSS, dengan Supabase untuk autentikasi dan
          database PostgreSQL. Di sisi analisis sistem, saya memodelkan proses dengan BPMN,
          mengevaluasi UX aplikasi e-wallet, dan memverifikasi metode keputusan multikriteria
          seperti AHP dan Profile Matching.
        </p>
        <p>
          Di proyek tim Phelya Express, saya memegang konsep, alur pengguna, dan pengujian. Arah
          berikutnya yang sedang saya jelajahi adalah pembuatan AI dan keamanan siber.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <article className="card card-hover p-6">
          <h3 className="type-h3">Pendidikan &amp; mata kuliah semester 3</h3>
          <p className="mt-4 font-medium text-ink">Universitas Negeri Semarang</p>
          <p className="text-muted">Sarjana Sistem Informasi</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Mata kuliah semester 3: Pemrograman Web, Pemrograman Berorientasi Objek, Sistem
            Pendukung Keputusan, Analisis Proses Bisnis, Statistika Terapan, dan Jaringan
            Komputer.
          </p>
        </article>

        <article className="card card-hover p-6">
          <h3 className="type-h3">Pendekatan kerja dan penggunaan AI</h3>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Rekan tim menulis kode Phelya Express dengan AI coding tool. Saya menyusun konsep,
            alur, dan arahan antarmuka, lalu menguji hasilnya. Di Ayam Pulang Kandang, Find-Kost,
            dan UTS Web SMA, kerangka dan logika saya susun sendiri, sedangkan styling,
            boilerplate, dan debugging dibantu AI. Seluruh gambar dan suara di game Ayam Pulang
            Kandang dibuat dengan bantuan AI.
          </p>
        </article>
      </div>

      <div className="mt-16 grid gap-12">
        <GrupRiwayat judul="Pengalaman organisasi dan kepanitiaan" item={ORGANISASI} />
        <GrupRiwayat judul="Riwayat pendidikan" item={PENDIDIKAN} />
      </div>
    </section>
  );
}

function GrupRiwayat({ judul, item }) {
  return (
    <div>
      <h3 className="type-h3">{judul}</h3>
      <ul className="mt-5 divide-y divide-line border-y border-line">
        {item.map((r) => (
          <li key={`${r.tahun}-${r.judul}`} className="grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <p className="font-mono text-sm text-muted sm:pt-0.5">{r.tahun}</p>
            <div>
              <p className="font-semibold text-ink">{r.judul}</p>
              <p className="text-sm text-soft">{r.instansi}</p>
              {r.deskripsi && (
                <p className="mt-2 text-sm leading-relaxed text-muted">{r.deskripsi}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Baris({ judul, children }) {
  return (
    <div className="grid gap-1 py-3 sm:grid-cols-[5.5rem_1fr] sm:gap-4">
      <dt className="font-medium text-ink">{judul}</dt>
      <dd className="text-muted">{children}</dd>
    </div>
  );
}

function DaftarChip({ item }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {item.map((nama) => (
        <li key={nama} className="chip">
          {nama}
        </li>
      ))}
    </ul>
  );
}

function TautanProyek({ tautan }) {
  if (tautan.length === 0) return null;
  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {tautan.map((t) => (
        <TautanLuar key={t.href} href={t.href} className="btn btn-ghost btn-sm">
          {t.label}
          <Gambar nama="panah" className="h-3.5 w-3.5 opacity-70" />
        </TautanLuar>
      ))}
    </div>
  );
}

function PratinjauFrame({ judul, catatan, children }) {
  return (
    <div className="frame">
      <div className="frame-bar">
        <span className="frame-dot" />
        <span className="frame-dot" />
        <span className="frame-dot" />
        <span className="ml-2 text-xs text-muted">{judul}</span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
      <p className="border-t border-line px-4 py-3 text-xs leading-relaxed text-muted sm:px-5">
        {catatan}
      </p>
    </div>
  );
}

function KalkulatorOngkir() {
  const [asal, setAsal] = useState('semarang');
  const [tujuan, setTujuan] = useState('jakarta');
  const [berat, setBerat] = useState('2');
  const [layanan, setLayanan] = useState('reguler');

  const hasil = hitungOngkir({ asal, tujuan, berat, layanan });

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-xs text-muted">
          Kota asal
          <select
            className="input mt-1"
            value={asal}
            onChange={(e) => setAsal(e.target.value)}
          >
            {KOTA.map((k) => (
              <option key={k.id} value={k.id}>
                {k.nama}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-xs text-muted">
          Kota tujuan
          <select
            className="input mt-1"
            value={tujuan}
            onChange={(e) => setTujuan(e.target.value)}
          >
            {KOTA.map((k) => (
              <option key={k.id} value={k.id}>
                {k.nama}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-xs text-muted">
          Berat (kg)
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="0.5"
            className="input mt-1"
            value={berat}
            onChange={(e) => setBerat(e.target.value)}
          />
        </label>
        <label className="block text-xs text-muted">
          Layanan
          <select
            className="input mt-1"
            value={layanan}
            onChange={(e) => setLayanan(e.target.value)}
          >
            {Object.values(LAYANAN).map((l) => (
              <option key={l.id} value={l.id}>
                {l.nama} · {l.singkat}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div
        className="mt-4 rounded-xl border border-line bg-tint p-4"
        aria-live="polite"
        data-testid="hasil-ongkir"
      >
        {hasil.ok ? (
          <>
            <p className="text-xs text-muted">Estimasi ongkir</p>
            <p className="mt-1 text-3xl font-semibold tracking-tight text-ink">
              {RUPIAH.format(hasil.ongkir)}
            </p>
            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
              <div>
                <dt className="text-muted">Zona</dt>
                <dd className="mt-0.5 text-sm text-ink">{hasil.zona.nama}</dd>
              </div>
              <div>
                <dt className="text-muted">Jarak garis lurus</dt>
                <dd className="mt-0.5 text-sm text-ink">± {hasil.jarak} km</dd>
              </div>
              <div>
                <dt className="text-muted">Berat tertagih</dt>
                <dd className="mt-0.5 text-sm text-ink">{hasil.tertagih} kg</dd>
              </div>
              <div>
                <dt className="text-muted">Estimasi tiba</dt>
                <dd className="mt-0.5 text-sm text-ink">{hasil.estimasi}</dd>
              </div>
            </dl>
          </>
        ) : (
          <p className="text-sm text-danger">{hasil.error}</p>
        )}
      </div>
    </div>
  );
}

function PelacakanStatus() {
  const [langkah, setLangkah] = useState(0);
  const sekarang = ALUR_STATUS[langkah];

  return (
    <div>
      <p className="text-xs text-muted">Aktor: tamu, pelanggan, kurir, admin. Simulasi ini menjalankan aksi kurir.</p>

      <ol className="mt-4">
        {ALUR_STATUS.map((s, i) => {
          const selesai = i < langkah;
          const kini = i === langkah;
          return (
            <li key={s.kunci} className="relative flex gap-3 pb-5 last:pb-0">
              {i < ALUR_STATUS.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`absolute left-[0.6875rem] top-6 h-[calc(100%-1.25rem)] w-px ${
                    selesai ? 'bg-accent' : 'bg-line-strong'
                  }`}
                />
              )}
              <span
                aria-hidden="true"
                className={`relative z-10 grid h-6 w-6 flex-none place-items-center rounded-full border text-[10px] font-semibold ${
                  selesai
                    ? 'border-accent bg-accent text-canvas'
                    : kini
                      ? 'border-accent text-accent ring-4 ring-accent/20'
                      : 'border-line-strong text-muted'
                }`}
              >
                {selesai ? <Gambar nama="check" className="h-3 w-3" /> : i + 1}
              </span>
              <span className={`pt-0.5 text-sm ${kini ? 'font-semibold text-ink' : selesai ? 'text-soft' : 'text-muted'}`}>
                {s.label}
              </span>
            </li>
          );
        })}
      </ol>

      <p className="sr-only" aria-live="polite">
        Status saat ini: {sekarang.label}
      </p>

      <div className="mt-5">
        {sekarang.aksi ? (
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => setLangkah((l) => Math.min(l + 1, ALUR_STATUS.length - 1))}
          >
            {sekarang.aksi}
          </button>
        ) : (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setLangkah(0)}>
            Ulangi simulasi
          </button>
        )}
      </div>
    </div>
  );
}

function PratinjauPhelya() {
  const [tab, setTab] = useState('ongkir');

  return (
    <PratinjauFrame
      judul="Simulasi · Phelya Express"
      catatan="Simulasi memakai aturan tarif dan urutan status dari kode Phelya Express. Tarif di repositori masih berupa data dummy."
    >
      <div className="flex gap-1" role="group" aria-label="Pilih simulasi">
        <button type="button" className="tab" aria-pressed={tab === 'ongkir'} onClick={() => setTab('ongkir')}>
          Hitung ongkir
        </button>
        <button type="button" className="tab" aria-pressed={tab === 'lacak'} onClick={() => setTab('lacak')}>
          Pelacakan status
        </button>
      </div>
      <div className="mt-4">{tab === 'ongkir' ? <KalkulatorOngkir /> : <PelacakanStatus />}</div>
    </PratinjauFrame>
  );
}

function PratinjauAhp() {
  const [indeks, setIndeks] = useState(0);
  const skenario = SKENARIO[indeks];

  const baris = ALTERNATIF.map((nama, i) => ({ nama, skor: skenario.skor[i] }));
  const urut = [...baris].sort((a, b) => b.skor - a.skor);
  const peringkat = (skor) => 1 + baris.filter((b) => b.skor > skor).length;
  const juara = baris.filter((b) => peringkat(b.skor) === 1).map((b) => b.nama);

  return (
    <PratinjauFrame
      judul="Hitung ulang · 5 e-wallet"
      catatan="Angka dari berkas hitung ulang saya (sheet Skenario, skala 1 sampai 5). Ini uji kepekaan terhadap aturan model, bukan penilaian kualitas e-wallet."
    >
      <div className="flex flex-wrap gap-1" role="group" aria-label="Pilih skenario">
        {SKENARIO.map((s, i) => (
          <button
            key={s.kode}
            type="button"
            className="tab"
            aria-pressed={i === indeks}
            onClick={() => setIndeks(i)}
          >
            {s.kode}
          </button>
        ))}
      </div>

      <p className="mt-3 min-h-[2.5rem] text-sm leading-snug text-ink">{skenario.judul}</p>

      <table className="mt-3 w-full text-sm">
        <caption className="sr-only">Skor akhir lima e-wallet pada skenario {skenario.kode}</caption>
        <thead className="text-left text-xs text-muted">
          <tr>
            <th scope="col" className="w-8 pb-2 font-medium">
              #
            </th>
            <th scope="col" className="pb-2 font-medium">
              E-wallet
            </th>
            <th scope="col" className="pb-2 pr-3 text-right font-medium">
              Skor
            </th>
          </tr>
        </thead>
        <tbody>
          {urut.map((b) => {
            const rank = peringkat(b.skor);
            return (
              <tr key={b.nama} className="border-t border-line">
                <td className={`py-2.5 font-mono text-xs ${rank === 1 ? 'text-accent' : 'text-muted'}`}>
                  {rank}
                </td>
                <td className="py-2.5">
                  <div className={rank === 1 ? 'font-semibold text-ink' : 'text-soft'}>{b.nama}</div>
                  <div className="bar mt-1.5">
                    <span style={{ width: `${(b.skor / 5) * 100}%` }} />
                  </div>
                </td>
                <td
                  className={`py-2.5 pr-3 text-right font-mono text-xs ${rank === 1 ? 'text-ink' : 'text-muted'}`}
                >
                  {KOMA(b.skor, 3)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <p className="mt-3 text-xs text-muted" aria-live="polite">
        Peringkat 1: <span className="font-semibold text-ink">{juara.join(' = ')}</span>
        {juara.length > 1 ? ' (seri)' : ''}
      </p>

      <div className="mt-5 border-t border-line pt-4">
        <p className="text-sm font-medium text-ink">Sensitivitas: 5.151 kombinasi bobot aspek</p>
        <p className="mt-1 text-xs text-muted">Porsi kombinasi tempat tiap e-wallet berada di peringkat 1.</p>
        <ul className="mt-3 space-y-2.5">
          {ALTERNATIF.map((nama, i) => (
            <li key={nama} className="grid grid-cols-[5.5rem_1fr_3rem] items-center gap-3 text-xs">
              <span className="text-soft">{nama}</span>
              <span className="bar">
                <span style={{ width: `${PORSI_PERINGKAT_1[i] * 100}%` }} />
              </span>
              <span className="text-right font-mono text-muted">{KOMA(PORSI_PERINGKAT_1[i] * 100, 1)}%</span>
            </li>
          ))}
        </ul>
      </div>
    </PratinjauFrame>
  );
}

function KartuUnggulan({ p, nomor, total, children }) {
  return (
    <article className="card @container p-5 sm:p-7">
      <div className="grid gap-8 @3xl:grid-cols-[0.9fr_1.1fr]">
        <div className="min-w-0">
          <p className="font-mono text-xs text-muted">
            {String(nomor).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </p>
          <h3 className="type-h2 mt-3 text-[1.625rem]">{p.nama}</h3>
          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
            <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-medium text-accent">
              {p.jenis}
            </span>
            <span>{p.konteks}</span>
          </p>

          {p.sorotan && (
            <ul className="mt-6 grid gap-3">
              {p.sorotan.map((m) => (
                <li
                  key={m.nilai}
                  className="flex items-center gap-4 rounded-2xl border border-accent/25 bg-accent/[0.07] px-4 py-3.5"
                >
                  <span className="text-4xl font-semibold leading-none tracking-tight text-accent [font-variant-numeric:tabular-nums]">
                    {m.nilai}
                  </span>{' '}
                  <span className="text-sm leading-snug text-soft">{m.teks}</span>
                </li>
              ))}
            </ul>
          )}

          <p className="mt-5 text-sm leading-relaxed text-soft">{p.ringkas}</p>

          <dl className="mt-5 divide-y divide-line border-y border-line text-sm">
            <Baris judul="Peran">{p.peran}</Baris>
            {p.temuan && <Baris judul="Temuan">{p.temuan}</Baris>}
            {p.status && <Baris judul="Status">{p.status}</Baris>}
          </dl>

          <div className="mt-5">
            <DaftarChip item={p.stack} />
          </div>
          <TautanProyek tautan={p.tautan} />
        </div>

        <div className="min-w-0">{children}</div>
      </div>
    </article>
  );
}

function KartuLain({ p, nomor }) {
  return (
    <article className="card card-hover flex flex-col p-5">
      <p className="font-mono text-xs text-muted">{String(nomor).padStart(2, '0')}</p>
      <h4 className="type-h3 mt-2">{p.nama}</h4>
      <p className="mt-2 text-xs text-muted">
        {p.jenis} · {p.konteks}
      </p>
      <p className="mt-4 text-sm leading-relaxed text-soft">{p.ringkas}</p>

      <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
        <Baris judul="Peran">{p.peran}</Baris>
        {p.status && <Baris judul="Status">{p.status}</Baris>}
      </dl>

      <div className="mt-4">
        <DaftarChip item={p.stack} />
      </div>
      <div className="mt-auto">
        <TautanProyek tautan={p.tautan} />
      </div>
    </article>
  );
}

function Proyek() {
  return (
    <section id="proyek" className="breakout scroll-mt-10">
      <Eyebrow>Karya &amp; riset</Eyebrow>
      <h2 className="type-h2 mt-5">Proyek unggulan</h2>
      <p className="mt-3 max-w-xl text-base text-muted">
        Setiap proyek memuat peran saya dan statusnya, termasuk bagian yang belum selesai.
      </p>

      <div className="mt-8 space-y-5">
        {PROYEK_UNGGULAN.map((p, i) => (
          <KartuUnggulan key={p.id} p={p} nomor={i + 1} total={PROYEK_UNGGULAN.length}>
            {p.id === 'phelya-express' ? <PratinjauPhelya /> : <PratinjauAhp />}
          </KartuUnggulan>
        ))}
      </div>

      <h3 className="type-h3 mt-14">Proyek lainnya</h3>
      <div className="@container mt-5">
        <div className="grid gap-4 @xl:grid-cols-2 @3xl:grid-cols-3">
          {PROYEK_LAIN.map((p, i) => (
            <KartuLain key={p.id} p={p} nomor={PROYEK_UNGGULAN.length + i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function GitHubSeksi() {
  return (
    <section id="github" className="scroll-mt-10">
      <Eyebrow>GitHub</Eyebrow>
      <h2 className="type-h2 mt-5">Repositori yang saya sematkan</h2>

      <div className="mt-8 rounded-3xl border border-line bg-tint p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-full border border-line bg-tint text-ink">
              <IkonGitHub className="h-6 w-6" />
            </span>
            <div>
              <p className="text-lg font-semibold text-ink">@{GITHUB_USER}</p>
              <p className="text-sm text-muted">4 repositori pilihan di profil GitHub saya</p>
            </div>
          </div>
          <TautanLuar href={GITHUB} className="btn btn-primary btn-sm">
            Lihat Profil GitHub
            <Gambar nama="panah" className="h-3.5 w-3.5" />
          </TautanLuar>
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {REPO_GITHUB.map((r) => (
            <li key={r.nama}>
              <TautanLuar
                href={r.href}
                className="card-hover flex h-full flex-col rounded-2xl border border-line bg-tint p-5"
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="flex min-w-0 items-center gap-2 font-semibold text-ink">
                    <Gambar nama="repo" className="h-4 w-4 flex-none text-accent" />
                    <span className="truncate">{r.nama}</span>
                  </span>
                  <Gambar nama="panah" className="h-3.5 w-3.5 flex-none opacity-60" />
                </span>
                <span className="mt-3 text-sm leading-relaxed text-muted">{r.deskripsi}</span>
                <span className="mt-auto flex items-center gap-2 pt-4 text-xs text-soft">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: r.warna }}
                  />
                  {r.bahasa}
                </span>
              </TautanLuar>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Keahlian() {
  return (
    <section id="keahlian" className="scroll-mt-10">
      <Eyebrow>Keahlian &amp; alat</Eyebrow>
      <h2 className="type-h2 mt-5 max-w-2xl">Alat dan metode yang saya gunakan</h2>
      <p className="mt-3 max-w-xl text-base text-muted">
        Semua yang tercantum pernah saya pakai di tugas atau proyek kuliah.
      </p>

      <div className="@container mt-8">
        <div className="grid gap-4 @3xl:grid-cols-3">
          {KEAHLIAN.map((grup) => (
            <article key={grup.judul} className="card card-hover p-6">
              <h3 className="type-h3">{grup.judul}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {grup.item.map((i) => (
                  <li key={i.nama} className="chip">
                    <Gambar nama={i.ikon} className="h-3.5 w-3.5" />
                    {i.nama}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SalinEmail() {
  const [pesan, setPesan] = useState('');

  async function salin() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setPesan('Email tersalin.');
    } catch {
      setPesan(`Salin manual: ${EMAIL}`);
    }
    window.setTimeout(() => setPesan(''), 3000);
  }

  return (
    <>
      <button type="button" onClick={salin} className="btn btn-ghost">
        <Gambar nama={pesan === 'Email tersalin.' ? 'check' : 'copy'} />
        Salin email
      </button>
      <span role="status" className="text-sm text-muted empty:hidden">
        {pesan}
      </span>
    </>
  );
}

function Kontak() {
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [pesan, setPesan] = useState('');
  const [info, setInfo] = useState('');

  function kirim(e) {
    e.preventDefault();
    const subjek = `Pesan dari ${nama.trim()} lewat portofolio`;
    const isi = `${pesan.trim()}\n\nSalam,\n${nama.trim()}\n${email.trim()}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subjek)}&body=${encodeURIComponent(isi)}`;
    setInfo('Aplikasi email Anda akan terbuka dengan pesan yang sudah terisi. Tekan kirim di sana untuk mengirimnya.');
  }

  return (
    <section id="kontak" className="scroll-mt-10">
      <Eyebrow>Kontak</Eyebrow>
      <h2 className="type-h2 mt-5 max-w-3xl">
        Punya proyek atau peluang untuk didiskusikan? Kirim email atau isi formulir di bawah.
      </h2>

      <form onSubmit={kirim} className="mt-10 max-w-3xl">
        <div>
          <label htmlFor="kontak-nama" className="text-xs font-medium text-muted">
            Nama *
          </label>
          <input
            id="kontak-nama"
            name="nama"
            type="text"
            required
            autoComplete="name"
            className="field"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
          />
        </div>
        <div className="mt-2">
          <label htmlFor="kontak-email" className="text-xs font-medium text-muted">
            Alamat email *
          </label>
          <input
            id="kontak-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="mt-2">
          <label htmlFor="kontak-pesan" className="text-xs font-medium text-muted">
            Ceritakan singkat tentang peran atau proyeknya *
          </label>
          <textarea
            id="kontak-pesan"
            name="pesan"
            required
            rows={3}
            className="field resize-y"
            value={pesan}
            onChange={(e) => setPesan(e.target.value)}
          />
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <button type="submit" className="btn btn-primary">
            Kirim pesan
            <Gambar nama="send" />
          </button>
          <a
            href={`mailto:${EMAIL}`}
            className="link-underline text-base font-medium text-ink sm:text-lg"
          >
            {EMAIL}
          </a>
        </div>
        <p role="status" className="mt-4 text-sm text-muted empty:hidden">
          {info}
        </p>
        <p className="mt-2 text-xs text-muted">
          Formulir ini membuka aplikasi email Anda dengan subjek dan isi pesan yang terisi otomatis.
        </p>
      </form>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <SalinEmail />
        <TautanLuar href={GITHUB} className="btn btn-ghost">
          <IkonGitHub className="h-4 w-4" />
          GitHub
        </TautanLuar>
        <TautanLuar href={LINKEDIN} className="btn btn-ghost">
          <IkonLinkedIn className="h-4 w-4" />
          LinkedIn
        </TautanLuar>
      </div>

      <figure className="mt-24 max-w-3xl">
        <blockquote className="text-2xl font-light leading-snug tracking-tight text-ink sm:text-3xl">
          “Desain bukan sekadar bagaimana tampilannya dan terasa. Desain adalah bagaimana ia
          bekerja.”
        </blockquote>
        <figcaption className="mt-4 text-right text-muted">Steve Jobs</figcaption>
      </figure>

      <footer className="relative mt-16 border-t border-line pt-12">
        <div className="flex items-start justify-between gap-4">
          <p className="giant">
            Hafidz
            <br />
            <span className="font-bold uppercase">Raharjo</span>
          </p>
          <a
            href="#beranda"
            aria-label="Kembali ke atas"
            className="grid h-14 w-14 flex-none place-items-center rounded-full border border-line bg-tint text-base font-bold tracking-tight text-ink transition-colors hover:bg-tint-strong sm:h-16 sm:w-16"
          >
            HR
          </a>
        </div>

        <p
          aria-hidden="true"
          className="giant giant-outline pointer-events-none mt-6 hidden select-none text-right sm:block"
        >
          Hafidz
          <br />
          <span className="font-bold uppercase">Raharjo</span>
        </p>

        <p className="mt-8 text-sm leading-relaxed text-muted sm:-mt-24">
          © {TAHUN} Hafidz Raharjo
          <br />
          Dibangun dengan React, Vite, dan Tailwind CSS.
        </p>
      </footer>
    </section>
  );
}

const JUDUL = 'Hafidz Raharjo | Mahasiswa Sistem Informasi UNNES';
const DESKRIPSI =
  'Portofolio Hafidz Raharjo, mahasiswa Sistem Informasi Universitas Negeri Semarang. Web development dengan React, Next.js, dan Supabase, serta analisis sistem dan keputusan multikriteria.';

function useMetaHalaman() {
  useEffect(() => {
    document.title = JUDUL;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', DESKRIPSI);
  }, []);
}

function App() {
  const aktif = useSectionAktif(SECTION_IDS);
  const [tema, ganti] = useTema();
  useMetaHalaman();

  return (
    <>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent-strong focus:px-4 focus:py-2 focus:text-white"
      >
        Lewati ke konten
      </a>

      <JamWidget />
      <Dock aktif={aktif} tema={tema} ganti={ganti} />

      <div className="flex flex-col gap-8 px-4 pb-28 pt-4 sm:px-6 lg:flex-row lg:gap-10 lg:px-[var(--pad-x)] lg:pb-[var(--pad-y)] lg:pt-[var(--pad-y)]">
        <KartuProfil />

        <main id="konten" tabIndex={-1} className="min-w-0 flex-1 outline-none lg:pr-[7.75rem]">
          <div className="@container">
            <div className="mx-auto w-full max-w-[760px] space-y-24 lg:space-y-36">
              <Beranda />
              <Tentang />
              <Proyek />
              <GitHubSeksi />
              <Keahlian />
              <Kontak />
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

export default App;
