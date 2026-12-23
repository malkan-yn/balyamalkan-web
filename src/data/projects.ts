import type { ProjectItem } from '../types';

/**
 * SELECTED WORKS / PROJECTS
 * Seluruh data dan tangkapan layar disusun langsung dari proyek serta source code asli milik Balya Malkan.
 */
export const projects: ProjectItem[] = [
  {
    id: 'proj-perpusapp',
    indexLabel: '01',
    title: 'Sistem Informasi Perpustakaan',
    category: 'Desktop App',
    contextBadge: 'DESKTOP & DATABASE SYSTEM',
    year: '2025',
    description:
      'Sistem informasi perpustakaan digital ("PerpusApp — Mahakarya Ilmu") untuk pengelolaan data buku, keanggotaan, peminjaman, dan statistik real-time terhubung ke database MySQL.',
    goal: 'Mendigitalisasi pencatatan koleksi buku, data anggota, dan transaksi peminjaman perpustakaan agar lebih terstruktur serta terintegrasi langsung dengan basis data relasional.',
    features: [
      'FormLogin & dashboard FormMenu dengan ringkasan jumlah Total Buku, Total Anggota, dan Sedang Dipinjam.',
      'Modul CRUD pengelolaan Data Buku (FormBuku) dan Data Anggota (FormAnggota).',
      'Transaksi pencatatan peminjaman buku (FormPeminjaman) dengan kueri SQL terpusat.',
      'Skema basis data relasional MySQL (dbperpus & dbperpus_laravel) dikelola melalui phpMyAdmin.',
    ],
    roleContribution:
      'Merancang antarmuka desktop Java Swing di Apache NetBeans IDE, menghubungkan koneksi JDBC ke MySQL (config.java), dan menyusun struktur tabel database perpustakaan di phpMyAdmin.',
    techStack: ['Java Swing', 'Apache NetBeans', 'MySQL', 'phpMyAdmin', 'Laravel Schema'],
    previewImage: '/images/projects/perpusapp-netbeans.jpg',
    previewAlt: 'Tampilan Apache NetBeans IDE 22 untuk proyek PerpusApp (FormMenu.java)',
    mockupLabel: 'PerpusApp // NetBeans Desktop + MySQL',
    screenshots: [
      {
        src: '/images/projects/perpusapp-netbeans.jpg',
        alt: 'Tampilan antarmuka dan kode FormMenu.java pada PerpusApp di Apache NetBeans IDE',
        label: 'UI & Kode (NetBeans IDE)',
      },
      {
        src: '/images/projects/phpmyadmin-dbperpus.jpg',
        alt: 'Struktur tabel database dbperpus di phpMyAdmin pada server MySQL localhost:3306',
        label: 'Struktur Database (phpMyAdmin)',
      },
    ],
  },
  {
    id: 'proj-fk-unsoed',
    indexLabel: '02',
    title: 'Aplikasi Booking Ruangan FK UNSOED',
    category: 'Institution App',
    contextBadge: 'PKL · FAKULTAS KEDOKTERAN UNSOED',
    year: '2026',
    featured: true,
    description:
      'Aplikasi pemesanan dan manajemen ruangan berbasis web yang dikembangkan selama masa PKL di Fakultas Kedokteran Universitas Jenderal Soedirman (FK UNSOED).',
    goal: 'Memudahkan sivitas akademika dan pengelola institusi dalam melihat katalog ruangan kampus, memeriksa ketersediaan slot waktu, serta memproses persetujuan reservasi ruangan secara terpusat.',
    features: [
      'Katalog ruangan & gedung (RoomCatalogController) lengkap dengan kapasitas ruangan.',
      'Pengajuan pemesanan ruangan dan manajemen slot waktu (BookingController & timeSlots).',
      'Dasbor admin dengan daftar antrean persetujuan (STATUS_PENDING & STATUS_APPROVED) serta strip kalender mingguan 7 hari (DashboardController).',
      'Navigasi portal pengguna, kalender jadwal (CalendarController), dan sistem notifikasi (NotificationController).',
    ],
    roleContribution:
      'Mengembangkan logika backend Laravel pada DashboardController dan alur data reservasi ruangan menggunakan Eloquent ORM, serta membangun tampilan landing portal pemesanan ruang institusi.',
    techStack: ['Laravel', 'PHP', 'Eloquent ORM', 'MySQL', 'Tailwind CSS', 'Vite'],
    previewImage: '/images/projects/fk-unsoed-ui.jpg',
    previewAlt: 'Antarmuka halaman utama aplikasi FK UNSOED Space & Room Reservation',
    mockupLabel: 'FK UNSOED // Space & Room Reservation',
    screenshots: [
      {
        src: '/images/projects/fk-unsoed-ui.jpg',
        alt: 'Halaman utama portal pemesanan ruangan Fakultas Kedokteran UNSOED',
        label: 'Portal Pemesanan (Live UI)',
      },
      {
        src: '/images/projects/fk-unsoed-code.jpg',
        alt: 'Source code DashboardController.php proyek FK_unsoedbook di VS Code',
        label: 'Backend Laravel (VS Code)',
      },
    ],
  },
  {
    id: 'proj-smeconecare',
    indexLabel: '03',
    title: 'SmeconeCare – Sistem Manajemen UKS',
    category: 'School & AI App',
    contextBadge: 'PROYEK JURUSAN · DIGITALISASI UKS + AI',
    year: '2026',
    description:
      'Platform digitalisasi layanan Usaha Kesehatan Sekolah (UKS) di SMKN 1 Purwokerto untuk pencatatan kunjungan siswa, pengelolaan stok obat, informasi kesehatan, dan integrasi AI Analytics.',
    goal: 'Menggantikan pencatatan manual di UKS sekolah dengan sistem digital terpadu bagi petugas UKS untuk memantau riwayat kunjungan siswa, ketersediaan jenis obat, dan ringkasan kesehatan berbasis AI.',
    features: [
      'Portal autentikasi petugas UKS (Masuk & Daftar Akun) untuk akses data kesehatan terproteksi.',
      'Dashboard rekap monitoring kunjungan siswa, jumlah data siswa terdaftar, dan jenis stok obat.',
      'Pencatatan data kunjungan kesehatan siswa dan pengelolaan stok obat UKS.',
      'Konsep monitoring kesehatan real-time dan integrasi AI Analytics untuk informasi kesehatan.',
    ],
    roleContribution:
      'Merancang dan membangun antarmuka platform serta modul manajemen layanan UKS sebagai proyek jurusan XII PPLG 1 di SMK Negeri 1 Purwokerto.',
    techStack: ['Web Platform', 'AI Integration', 'UI Design', 'Health Data Management'],
    previewImage: '/images/projects/smeconecare-ui.jpg',
    previewAlt: 'Tampilan halaman masuk dan monitoring SmeconeCare Sistem UKS Digital',
    mockupLabel: 'SmeconeCare // Sistem UKS Digital & AI',
    screenshots: [
      {
        src: '/images/projects/smeconecare-ui.jpg',
        alt: 'Tampilan portal SmeconeCare — Sistem UKS Digital Monitoring Kesehatan Real-time & AI',
        label: 'Portal UKS Digital (UI)',
      },
    ],
  },
  {
    id: 'proj-connect-db',
    indexLabel: '04',
    title: 'Aplikasi Manajemen Produk & Database Desktop',
    category: 'Desktop App',
    contextBadge: 'C# WINFORMS & SQL DATABASE',
    year: '2025',
    description:
      'Aplikasi desktop berbasis C# WinForms (solution "connect") yang terhubung langsung ke SQL Server untuk mengelola data produk dan kategori dengan kueri SQL terparameter.',
    goal: 'Menerapkan arsitektur aplikasi desktop berorientasi objek dengan koneksi database langsung (SqlConnection) untuk operasional CRUD data produk dan kategori secara aman.',
    features: [
      'Kelas koneksi terpusat (Koneksi.cs) menggunakan SqlConnection.',
      'Modul manajemen daftar & detail produk (FormProdukUtama.cs, FormProdukDetail.cs).',
      'Pengelolaan kategori dengan DataGridView (Kategori.cs & FormKategori.cs) serta reload data otomatis.',
      'Operasi hapus/ubah dengan parameterized query (SqlCommand, @id) dan dialog konfirmasi aman.',
    ],
    roleContribution:
      'Mengimplementasikan form antarmuka WinForms di Visual Studio, kelas koneksi SQL, serta logika event handling dan eksekusi parameterized query C#.',
    techStack: ['C#', '.NET WinForms', 'SQL Server', 'Visual Studio'],
    previewImage: '/images/projects/csharp-connect-db.jpg',
    previewAlt: 'Source code Kategori.cs dan Solution Explorer proyek C# connect di Visual Studio',
    mockupLabel: 'connect.sln // C# WinForms & SQL',
    screenshots: [
      {
        src: '/images/projects/csharp-connect-db.jpg',
        alt: 'Kode C# Kategori.cs dengan SqlConnection dan SqlCommand di Visual Studio',
        label: 'Source Code C# (Visual Studio)',
      },
      {
        src: '/images/projects/phpmyadmin-dbperpus.jpg',
        alt: 'Pengelolaan skema dan tabel database relasional di phpMyAdmin',
        label: 'Database Management (phpMyAdmin)',
      },
    ],
  },
];
