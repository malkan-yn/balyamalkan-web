import type { ProfileData } from '../types';

export const profile: ProfileData = {
  name: 'Balya Malkan',
  shortName: 'BM',
  domain: 'balyamalkan.my.id',
  school: 'SMK Negeri 1 Purwokerto',
  majorClass: 'XII PPLG 1 (Pengembangan Perangkat Lunak dan Gim)',
  chipLabel: 'XII PPLG 1 • SMK Negeri 1 Purwokerto',
  location: 'Purwokerto, Jawa Tengah, Indonesia',
  heroRoleTitle: 'Software & Game Developer',
  heroSummary:
    'Calon Software & Game Developer dari XII PPLG 1 SMKN 1 Purwokerto — berpengalaman sebagai programmer pameran gim sekolah, aktif di forum ketua ekskul GENAKSI, PMR Wira Unit, Basket Smecone, dan pendakian gunung.',
  heroFacets: [
    {
      id: 'dev',
      index: '01',
      label: 'Software & Web',
      headline: 'SOFTWARE',
      description:
        'Berfokus pada pengembangan aplikasi web modern dan antarmuka interaktif yang rapi dan responsif.',
      image: '/images/hero-cutout.png',
      imageAlt: 'Foto cutout Balya Malkan mengenakan jersey nomor 14',
      tag: 'XII PPLG 1 • SOFTWARE & GAME DEV',
    },
  ],
  aboutPhotoUrl: '/images/profile/balya-mountain-deck.jpg',
  aboutPhotoAlt: 'Balya Malkan berfoto dengan latar pegunungan yang cerah',
  aboutTabs: [
    {
      id: 'bio',
      fileName: 'Ringkasan',
      title: 'Pelajar XII PPLG 1 yang Membangun Karya Web & Gim',
      body: [
        'Halo, saya Balya Malkan, siswa kelas XII PPLG 1 (Pengembangan Perangkat Lunak dan Gim) di SMK Negeri 1 Purwokerto. Saya fokus mempelajari rekayasa perangkat lunak, pemrograman web modern, dan pengembangan gim interaktif.',
        'Bagi saya, keseimbangan antara menulis kode, bekerja dalam tim organisasi sekolah, dan menjelajahi alam bebas membentuk cara berpikir yang terstruktur sekaligus tangguh di lapangan.',
      ],
      highlightTag: 'Software & Game Developer',
    },
    {
      id: 'game-expo',
      fileName: 'Pameran Game',
      title: 'Programmer dalam Pameran Pembuatan Gim Sekolah',
      body: [
        'Salah satu pengalaman berharga selama menempuh jurusan PPLG adalah bergabung sebagai salah satu programmer pada pameran pembuatan gim di SMK Negeri 1 Purwokerto.',
        'Saya terlibat dalam penyusunan logika gameplay, perbaikan bug menjelang pameran, serta mendemokan langsung cara bermain gim karya tim kepada guru dan pengunjung stand.',
      ],
      highlightTag: 'Game Exhibition Programmer',
    },
    {
      id: 'org',
      fileName: 'GENAKSI & Organisasi',
      title: 'Kolaborasi Lintas Ekstrakurikuler di Sekolah',
      body: [
        'Saya aktif mengikuti organisasi GENAKSI yang menghimpun para ketua ekstrakurikuler di SMK Negeri 1 Purwokerto untuk saling berkoordinasi, berkolaborasi, dan menyelaraskan agenda kegiatan kesiswaan.',
        'Pada periode 2025/2026 saya juga dipercaya sebagai anggota Divisi Perlengkapan PMR Wira Unit sekaligus Ketua Ekstrakurikuler Basket (Basketball Smecone).',
      ],
      highlightTag: 'GENAKSI • PMR • Basket 2025/2026',
    },
    {
      id: 'hiking',
      fileName: 'Pendakian Sindoro',
      title: 'Belajar Ketahanan & Ritme Tim di Jalur Gunung',
      body: [
        'Di luar aktivitas sekolah dan coding, saya menyukai kegiatan mendaki gunung—termasuk mencapai Puncak Gunung Sindoro (3.153 MDPL) via jalur Watu Lunyu - Kapencar.',
        'Pendakian melatih kesiapan perlengkapan, manajemen waktu, dan menjaga kekompakan tim hingga puncak.',
      ],
      highlightTag: 'Puncak Sindoro 3.153 MDPL',
    },
  ],
  // TODO: ganti dengan email aktif kamu
  email: 'hello@balyamalkan.my.id',
  // TODO: ganti dengan link profil Dicoding asli kamu
  dicodingProfileUrl: 'https://www.dicoding.com/users/balyamalkan',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      // TODO: ganti dengan username & link GitHub asli kamu
      handle: '@balyamalkan',
      url: 'https://github.com/balyamalkan',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      // TODO: ganti dengan profil LinkedIn asli kamu
      handle: 'in/balyamalkan',
      url: 'https://www.linkedin.com/in/balyamalkan',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      // TODO: ganti dengan handle Instagram asli kamu
      handle: '@balyamalkan',
      url: 'https://www.instagram.com/balyamalkan',
    },
    {
      id: 'dicoding',
      label: 'Dicoding',
      // TODO: ganti dengan profil Dicoding asli kamu
      handle: 'dicoding/balyamalkan',
      url: 'https://www.dicoding.com/users/balyamalkan',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      // TODO: ganti dengan nomor WhatsApp aktif kamu (wa.me/628...)
      handle: '+62 8xx-xxxx-xxxx',
      url: 'https://wa.me/6281234567890',
    },
  ],
  extraStats: [
    {
      id: 'orgs',
      label: 'Organisasi Aktif',
      value: 3,
      suffix: '',
    },
    {
      id: 'mdpl',
      label: 'Puncak Sindoro',
      value: 3153,
      suffix: ' MDPL',
    },
  ],
};
