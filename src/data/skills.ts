import type { SkillItem } from '../types';

/**
 * Daftar keahlian dan teknologi yang dikuasai Balya Malkan.
 */
export const skills: SkillItem[] = [
  {
    id: 'skill-laravel-php',
    name: 'Laravel & PHP',
    group: 'Web',
    tag: 'BACKEND & WEB APP',
    description:
      'Membangun aplikasi web terstruktur dengan MVC, Eloquent ORM, kontroler alur booking, dan manajemen autentikasi.',
    featured: true,
  },
  {
    id: 'skill-react-ts',
    name: 'React + TypeScript',
    group: 'Web',
    tag: 'FRONTEND CORE',
    description: 'Membangun antarmuka web modern yang cepat, modular, dan type-safe.',
  },
  {
    id: 'skill-tailwind',
    name: 'HTML5, CSS3 & Tailwind CSS',
    group: 'Web',
    tag: 'UI SYSTEM',
    description: 'Layout responsif, editorial typography, dan sistem komponen yang rapi.',
  },
  {
    id: 'skill-csharp-java',
    name: 'C# (.NET) & Java Desktop',
    group: 'Game',
    tag: 'APPLICATION & GAME LOGIC',
    description:
      'Pengembangan aplikasi desktop (WinForms & Java Swing) serta penyusunan logika interaktif untuk gim pameran sekolah.',
    featured: true,
  },
  {
    id: 'skill-motion',
    name: 'GSAP & Framer Motion',
    group: 'Web',
    tag: 'MOTION & 3D UI',
    description: 'Animasi scroll choreography, micro-interaction, dan transisi 3D responsif.',
  },
  {
    id: 'skill-mysql',
    name: 'MySQL, SQL Server & phpMyAdmin',
    group: 'Tools',
    tag: 'DATABASE MANAGEMENT',
    description:
      'Perancangan skema relasional, relasi tabel, migrasi database, serta pengelolaan data melalui phpMyAdmin dan SQL query.',
  },
  {
    id: 'skill-git',
    name: 'Git & GitHub',
    group: 'Tools',
    tag: 'VERSION CONTROL',
    description: 'Manajemen kode, branching, dan kolaborasi proyek tim.',
  },
  {
    id: 'skill-figma',
    name: 'UI Prototyping & Figma',
    group: 'Tools',
    tag: 'DESIGN SYSTEM',
    description: 'Perancangan antarmuka, alur pengguna, dan eksplorasi tata letak interaktif.',
  },
  {
    id: 'skill-leadership',
    name: 'Team Leadership & Logistics',
    group: 'Tools',
    tag: 'SOFT SKILL',
    description: 'Koordinasi tim Basket Smecone dan manajemen perlengkapan PMR Wira Unit.',
  },
];
