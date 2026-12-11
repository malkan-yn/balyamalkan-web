import type { TestimonialItem, TimelineAchievement } from '../types';

/**
 * Linimasa perjalanan Balya Malkan lintas PPLG, Pameran Game, GENAKSI, PMR, Basket, & Pendakian.
 */
export const timelineAchievements: TimelineAchievement[] = [
  {
    id: 'tl-pplg',
    year: '2024',
    type: 'Pendidikan',
    title: 'Jurusan PPLG — SMK Negeri 1 Purwokerto',
    subtitle: 'Mempelajari rekayasa perangkat lunak, pemrograman web, basis data, dan pengembangan gim.',
  },
  {
    id: 'tl-game-expo',
    year: '2025',
    type: 'Proyek',
    title: 'Programmer — Pameran Pembuatan Game Sekolah',
    subtitle: 'Mengembangkan logika gim, melakukan debugging tim, dan mendemokan gim di pameran sekolah.',
  },
  {
    id: 'tl-org',
    year: '2025/2026',
    type: 'Organisasi',
    title: 'GENAKSI, PMR Wira Unit & Ketua Basket Smecone',
    subtitle: 'Aktif di forum ketua ekskul GENAKSI, Divisi Perlengkapan PMR, dan Ketua Basket (#14, No. 400.3.8/0972-011/2026).',
  },
  {
    id: 'tl-sindoro',
    year: 'Pendakian',
    type: 'Pendakian',
    title: 'Puncak Gunung Sindoro 3.153 MDPL',
    subtitle: 'Mencapai Puncak Sindoro via jalur Watu Lunyu - Kapencar bersama tim pendakian.',
  },
  {
    id: 'tl-web',
    year: '2026',
    type: 'Sertifikat',
    title: 'Kelas XII PPLG 1 & Portofolio balyamalkan.my.id',
    subtitle: 'Menyiapkan langkah menuju karier Software/Game Developer dan pendidikan tinggi.',
  },
];

/**
 * Testimoni Slider (Placeholder).
 * CATATAN: Tidak mengarang testimoni nyata — ganti seluruh item di bawah dengan kutipan asli
 * dari guru pembina, rekan tim pameran gim, atau sesama ketua ekskul GENAKSI.
 */
export const testimonials: TestimonialItem[] = [
  {
    id: 'testi-1',
    name: '[Nama Guru / Pembina — Placeholder]',
    role: 'TODO: Guru PPLG / Pembina Ekstrakurikuler SMKN 1 Purwokerto',
    quote:
      'Slot placeholder testimoni 01. Ganti teks ini dengan catatan asli dari guru pembina PPLG atau pembina ekstrakurikuler kamu.',
    isPlaceholder: true,
  },
  {
    id: 'testi-2',
    name: '[Nama Rekan Tim Game / GENAKSI — Placeholder]',
    role: 'TODO: Rekan Tim Pameran Game / Forum GENAKSI',
    quote:
      'Slot placeholder testimoni 02. Ganti teks ini dengan kesan asli dari rekan tim saat membuat gim pameran atau kegiatan GENAKSI.',
    isPlaceholder: true,
  },
];
