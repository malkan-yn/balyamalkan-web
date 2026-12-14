import type { ExperienceBlock } from '../types';

/**
 * Pengalaman seimbang lintas bidang:
 * Teknologi (Pameran Game), Organisasi (GENAKSI, PMR Wira Unit, Basket Smecone, 5 Menit Sebelum Purna), & Outdoor (Pendakian Gunung).
 */
export const experiences: ExperienceBlock[] = [
  {
    id: 'exp-game-expo',
    category: 'Teknologi',
    badge: 'GAME PROGRAMMER // PPLG',
    organization: 'Pameran Pembuatan Gim — SMK Negeri 1 Purwokerto',
    role: 'Programmer Tim Pembuatan Game',
    period: 'XII PPLG 1',
    mainImage: '/images/profile/balya-portrait.jpg',
    mainImageAlt: 'Balya Malkan — Programmer di Pameran Pembuatan Game Sekolah',
    summary:
      'Terlibat aktif sebagai salah satu programmer dalam tim pembuatan gim yang ditampilkan pada pameran karya di sekolah. Menerjemahkan konsep desain menjadi mekanik gim yang dapat dimainkan secara langsung oleh pengunjung.',
    highlights: [
      'Menulis dan menyusun skrip logika gameplay serta kontrol karakter.',
      'Melakukan playtesting dan debugging bersama tim menjelang pameran.',
      'Mendemonstrasikan cara kerja gim serta menjawab pertanyaan teknis pengunjung.',
    ],
  },
  {
    id: 'exp-genaksi',
    category: 'Organisasi',
    badge: 'FORUM KETUA EKSKUL',
    organization: 'GENAKSI — SMK Negeri 1 Purwokerto',
    role: 'Anggota Forum Ketua Ekstrakurikuler',
    period: 'Periode 2025 / 2026',
    mainImage: '/images/organisasi/genaksi/genaksi-group.jpg',
    mainImageAlt: 'Foto bersama pengurus GENAKSI SMK Negeri 1 Purwokerto',
    summary:
      'Berperan dalam organisasi GENAKSI yang menghimpun para ketua ekstrakurikuler di SMK Negeri 1 Purwokerto. Menjadi ruang komunikasi lintas bidang untuk menyelaraskan agenda kegiatan dan memperkuat solidaritas antarekskul.',
    highlights: [
      'Berkoordinasi bersama para ketua ekstrakurikuler lain dari berbagai bidang.',
      'Terlibat dalam kegiatan bersama dan konsolidasi program kerja lintas organisasi.',
      'Melatih kemampuan negosiasi, empati organisasi, dan kerja sama skala sekolah.',
    ],
    galleryOrgKey: 'genaksi',
  },
  {
    id: 'exp-lima-menit-purna',
    category: 'Organisasi',
    badge: 'ORGANISASI // PURNA',
    organization: 'Kepengurusan Organisasi — SMK Negeri 1 Purwokerto',
    role: '5 Menit Sebelum Purna',
    period: 'Periode 2025 / 2026',
    mainImage: '/images/organisasi/genaksi/lima-menit-sebelum-purna.jpg',
    mainImageAlt: '5 Menit Sebelum Purna — kebersamaan pengurus organisasi sebelum purna tugas',
    summary:
      'Momen berkesan menjelang berakhirnya masa bakti kepengurusan organisasi di SMK Negeri 1 Purwokerto. Menutup periode pengabdian dengan solidaritas dan rasa kebersamaan bersama rekan-rekan pengurus.',
    highlights: [
      'Mengawal estafet kepengurusan organisasi agar berjalan tertib hingga akhir periode.',
      'Menjaga kekompakan lintas pengurus selama bertugas di lapangan.',
      'Menjadi pengingat pentingnya dedikasi hingga detik terakhir masa bakti.',
    ],
    galleryOrgKey: 'genaksi',
  },
  {
    id: 'exp-pmr',
    category: 'Organisasi',
    badge: 'DIVISI PERLENGKAPAN',
    organization: 'PMR Wira Unit — SMK Negeri 1 Purwokerto',
    role: 'Anggota Divisi Perlengkapan',
    period: 'Periode 2025 / 2026',
    mainImage: '/images/organisasi/pmr/pmr-portrait.jpg',
    mainImageAlt: 'Balya Malkan berseragam PMR Wira Unit SMK Negeri 1 Purwokerto',
    summary:
      'Bertanggung jawab di Divisi Perlengkapan PMR Wira Unit untuk memastikan seluruh peralatan P3K dan dukungan logistik lapangan selalu siap dipakai saat kegiatan sekolah berlangsung.',
    highlights: [
      'Mendata dan merawat kelengkapan peralatan pertolongan pertama unit.',
      'Menyiapkan distribusi perlengkapan saat apel, upacara, maupun agenda sekolah.',
      'Menjaga ketelitian inventaris serta koordinasi cepat bersama anggota siaga.',
    ],
    galleryOrgKey: 'pmr',
  },
  {
    id: 'exp-basket',
    category: 'Organisasi',
    badge: 'KETUA // JERSEY #14',
    organization: 'Basketball Smecone — SMK Negeri 1 Purwokerto',
    role: 'Ketua Ekstrakurikuler Basket',
    period: 'Masa Bakti 2025 / 2026',
    mainImage: '/images/organisasi/basket/basket-studio.jpg',
    mainImageAlt: 'Balya Malkan mengenakan jersey Basketball Smecone nomor 14',
    summary:
      'Dipercaya memimpin kepengurusan Ekstrakurikuler Basketball SMKN 1 Purwokerto masa bakti 2025/2026 (Nomor Sertifikat: 400.3.8/0972-011/2026). Mengatur jalannya latihan dan menjaga kekompakan skuad.',
    highlights: [
      'Mengoordinasikan jadwal latihan rutin dan kesiapan pertandingan tim.',
      'Menghubungkan komunikasi antara pembina, pelatih, dan seluruh pemain.',
      'Berpartisipasi bersama tim dalam turnamen seperti Banyumas Championship.',
    ],
    galleryOrgKey: 'basket',
  },
  {
    id: 'exp-hiking',
    category: 'Outdoor',
    badge: 'EXPEDITION // 3.153 MDPL',
    organization: 'Pendakian Gunung Indonesia',
    role: 'Pendaki — Puncak Sindoro Via Watu Lunyu',
    period: 'Pengalaman Alam Bebas',
    mainImage: '/images/pendakian/sindoro-puncak.jpg',
    mainImageAlt: 'Balya Malkan di Puncak Gunung Sindoro 3.153 MDPL Via Watu Lunyu - Kapencar',
    summary:
      'Menaklukkan jalur pendakian hingga Puncak Gunung Sindoro (3.153 MDPL) via Watu Lunyu - Kapencar serta perjalanan gunung lainnya. Aktivitas ini menuntut perencanaan logistik, manajemen energi, dan kekompakan tim.',
    highlights: [
      'Berhasil mencapai Puncak Sindoro 3.153 MDPL via Watu Lunyu - Kapencar.',
      'Menyusun manajemen perlengkapan, logistik, dan ritme perjalanan kelompok.',
      'Melatih ketenangan mental dan ketahanan fisik di cuaca serta medan ekstrem.',
    ],
    galleryOrgKey: 'pendakian',
  },
];
