import type { ProjectItem } from '../types';

/**
 * Proyek & Karya.
 * Entri pameran gim sekolah merujuk pada pengalaman nyata sebagai programmer pameran gim sekolah;
 * TODO: lengkapi judul spesifik gim/proyek, screenshot asli, serta link repo/demo kamu.
 */
export const projects: ProjectItem[] = [
  {
    id: 'proj-game-expo',
    indexLabel: '01',
    // TODO: ganti dengan judul gim asli yang dipamerkan di sekolah
    title: 'Proyek Gim — Pameran Pembuatan Game Sekolah',
    category: 'Game Dev',
    year: '2025/2026',
    description:
      'Berperan sebagai salah satu programmer dalam pameran pembuatan gim di SMK Negeri 1 Purwokerto. Bertanggung jawab pada logika gameplay, mekanik interaksi, perbaikan bug sebelum demo, dan pengujian langsung bersama pengunjung pameran.',
    techStack: ['Game Programming', 'Gameplay Logic', 'Team Collaboration', 'Playtesting'],
    // TODO: ganti dengan screenshot asli gim pameran sekolah
    previewImage: '/images/projects/project-2.svg',
    previewAlt: 'Placeholder preview proyek pameran gim sekolah SMKN 1 Purwokerto',
    // TODO: tambahkan link repo GitHub / itch.io jika ada
    repoUrl: 'https://github.com/balyamalkan',
  },
  {
    id: 'proj-portfolio',
    indexLabel: '02',
    title: 'balyamalkan.my.id — Personal Branding Web',
    category: 'Web App',
    year: '2026',
    description:
      'Website portofolio statis interaktif yang dibangun dari nol menggunakan React, TypeScript, Tailwind CSS, Framer Motion, dan GSAP untuk menampilkan karya, sertifikasi Dicoding, serta rekam jejak organisasi & pendakian.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'GSAP'],
    previewImage: '/images/projects/project-4.svg',
    previewAlt: 'Preview arsitektur website portofolio balyamalkan.my.id',
    demoUrl: 'https://balyamalkan.my.id',
    repoUrl: 'https://github.com/balyamalkan',
  },
  {
    id: 'proj-placeholder-3',
    indexLabel: '03',
    // TODO: ganti dengan proyek web/aplikasi PPLG asli kamu
    title: 'Aplikasi Manajemen Perlengkapan / Unit (Contoh)',
    category: 'Tools',
    year: '2025',
    description:
      'Placeholder proyek web pendataan perlengkapan dan jadwal kegiatan terinspirasi dari kebutuhan inventaris organisasi sekolah.',
    techStack: ['TypeScript', 'Vite', 'REST API'],
    previewImage: '/images/projects/project-3.svg',
    previewAlt: 'Placeholder preview aplikasi manajemen perlengkapan',
    repoUrl: 'https://github.com/balyamalkan',
  },
  {
    id: 'proj-placeholder-4',
    indexLabel: '04',
    // TODO: ganti dengan proyek web/UI asli kamu lainnya
    title: 'Eksplorasi UI & Dashboard Sekolah (Contoh)',
    category: 'UI / Motion',
    year: '2025',
    description:
      'Placeholder eksplorasi desain antarmuka responsif dan komponen interaktif untuk tugas jurusan XII PPLG 1.',
    techStack: ['HTML/CSS', 'JavaScript', 'Tailwind CSS'],
    previewImage: '/images/projects/project-1.svg',
    previewAlt: 'Placeholder preview eksplorasi UI dashboard',
    repoUrl: 'https://github.com/balyamalkan',
  },
];
