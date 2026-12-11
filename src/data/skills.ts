import type { SkillItem } from '../types';

/**
 * TODO: ganti daftar keahlian sesuai tech stack yang kamu kuasai saat ini.
 */
export const skills: SkillItem[] = [
  {
    id: 'skill-react-ts',
    name: 'React + TypeScript',
    group: 'Web',
    tag: 'FRONTEND CORE',
    description: 'Membangun antarmuka web modern yang cepat, modular, dan type-safe.',
    featured: true,
  },
  {
    id: 'skill-tailwind',
    name: 'HTML5, CSS3 & Tailwind CSS',
    group: 'Web',
    tag: 'UI SYSTEM',
    description: 'Layout responsif, editorial typography, dan sistem komponen yang rapi.',
  },
  {
    id: 'skill-backend',
    name: 'Node.js / PHP & SQL (TODO)',
    group: 'Web',
    tag: 'BACKEND & DB',
    description: 'Pengolahan data relasional dan integrasi REST API sederhana.',
  },
  {
    id: 'skill-game-engine',
    name: 'Unity / Godot Engine (TODO)',
    group: 'Game',
    tag: 'GAME ENGINE',
    description: 'Prototyping mekanik 2D/3D, kontrol pemain, dan desain level.',
    featured: true,
  },
  {
    id: 'skill-scripting',
    name: 'C# / GDScript (TODO)',
    group: 'Game',
    tag: 'GAME LOGIC',
    description: 'Implementasi state machine, sistem skor, dan fisika dasar gim.',
  },
  {
    id: 'skill-motion',
    name: 'GSAP & Framer Motion',
    group: 'Web',
    tag: 'MOTION',
    description: 'Animasi scroll choreography, micro-interaction, dan transisi 60fps.',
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
    name: 'Figma & UI Prototyping (TODO)',
    group: 'Tools',
    tag: 'DESIGN',
    description: 'Wireframing cepat dan eksplorasi tata letak sebelum masuk ke kode.',
  },
  {
    id: 'skill-leadership',
    name: 'Team Leadership & Logistics',
    group: 'Tools',
    tag: 'SOFT SKILL',
    description: 'Koordinasi tim Basket Smecone dan manajemen perlengkapan PMR Wira Unit.',
  },
];
