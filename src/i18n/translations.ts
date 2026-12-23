import type { Locale } from '../types';

export interface UIStrings {
  skipToContent: string;
  boot: {
    label: string;
    skip: string;
  };
  nav: {
    about: string;
    skills: string;
    certificates: string;
    projects: string;
    organizations: string;
    gallery: string;
    contactCta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    ctaPortfolio: string;
    ctaContact: string;
    interactiveHint: string;
  };
  about: {
    eyebrow: string;
    title: string;
    certsLabel: string;
    projectsLabel: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  certificates: {
    eyebrow: string;
    title: string;
    subtitle: string;
    modeCarousel: string;
    modeGrid: string;
    allFilter: string;
    dragHint: string;
    openTab: string;
    visitProfile: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    liveDemo: string;
    sourceCode: string;
  };
  organizations: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewGallery: string;
    allTab: string;
  };
  gallerySection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allFilter: string;
  };
  gallery: {
    close: string;
    prev: string;
    next: string;
    keyboardHint: string;
  };
  timeline: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    placeholderTag: string;
    prev: string;
    next: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    submittingButton: string;
    successMessage: string;
    mailtoFallbackNote: string;
    errorRequired: string;
    errorEmail: string;
    socialsLabel: string;
  };
  footer: {
    builtIn: string;
    backToTop: string;
    hoopButton: string;
    hoopClose: string;
    hoopTitle: string;
    hoopHint: string;
    hoopScore: string;
    hoopThrow: string;
  };
}

export const translations: Record<Locale, UIStrings> = {
  id: {
    skipToContent: 'Langsung ke konten utama',
    boot: {
      label: 'MEMUAT PORTOFOLIO · BALYAMALKAN.MY.ID',
      skip: 'LEWATI',
    },
    nav: {
      about: 'Tentang',
      skills: 'Skills',
      certificates: 'Sertifikat',
      projects: 'Proyek',
      organizations: 'Pengalaman',
      gallery: 'Galeri',
      contactCta: 'Kontak',
      openMenu: 'Buka menu',
      closeMenu: 'Tutup menu',
    },
    hero: {
      ctaPortfolio: 'Lihat Portofolio',
      ctaContact: 'Hubungi Saya',
      interactiveHint: 'Pilih sisi cerita untuk melihat preview interaktif',
    },
    about: {
      eyebrow: '01 · TENTANG SAYA',
      title: 'The Person Behind the Code',
      certsLabel: 'Sertifikat',
      projectsLabel: 'Proyek Karya',
    },
    skills: {
      eyebrow: '02 · KEAHLIAN & STACK',
      title: 'Tech Stack & Alat Kerja',
      subtitle: 'Klik kategori untuk menyaring keahlian dan arahkan kursor untuk melihat detail peran tiap teknologi.',
    },
    certificates: {
      eyebrow: '03 · SERTIFIKAT',
      title: 'Sertifikat & Pencapaian',
      subtitle: 'Geser carousel otomatis, arahkan kursor untuk menjeda, atau pindah ke tampilan grid untuk menyaring kategori.',
      modeCarousel: 'Carousel',
      modeGrid: 'Grid',
      allFilter: 'Semua',
      dragHint: 'DRAG / HOVER UNTUK JEDA',
      openTab: 'Verifikasi',
      visitProfile: 'Profil Dicoding',
    },
    projects: {
      eyebrow: '04 · SELECTED WORKS',
      title: 'Projects & Engineering Builds',
      subtitle: 'Kumpulan sistem informasi, aplikasi web institusi PKL, platform sekolah berbasis AI, dan aplikasi desktop berbasis database.',
      liveDemo: 'Lihat Detail',
      sourceCode: 'GitHub',
    },
    organizations: {
      eyebrow: '05 · PENGALAMAN, ORGANISASI & PENDAKIAN',
      title: 'Kolaborasi, Pameran Gim, & Puncak Gunung',
      subtitle: 'Tidak hanya satu peran—mulai dari programmer pameran game sekolah, forum ketua ekskul GENAKSI, PMR Wira Unit, Basket Smecone #14, hingga pendakian Puncak Sindoro 3.153 MDPL.',
      viewGallery: 'Buka Foto di Galeri',
      allTab: 'Semua',
    },
    gallerySection: {
      eyebrow: '06 · ARSIP FOTO DOKUMENTASI',
      title: 'Galeri Kegiatan',
      subtitle: 'Dokumentasi asli kegiatan GENAKSI, Basketball Smecone, PMR Wira Unit, dan pendakian gunung. Klik foto mana saja untuk melihat ukuran penuh.',
      allFilter: 'Semua Foto',
    },
    gallery: {
      close: 'Tutup galeri',
      prev: 'Foto sebelumnya',
      next: 'Foto berikutnya',
      keyboardHint: 'Gunakan tombol ← / → atau geser, Esc untuk keluar',
    },
    timeline: {
      eyebrow: '07 · LINIMASA PERJALANAN',
      title: 'Jejak Per Tahun',
      subtitle: 'Rangkuman perjalanan di PPLG, pameran gim, organisasi GENAKSI/PMR/Basket, hingga pendakian gunung.',
    },
    testimonials: {
      eyebrow: '08 · KATA REKAN & PEMBINA',
      title: 'Testimoni',
      placeholderTag: 'PLACEHOLDER — SIAP DIISI',
      prev: 'Sebelumnya',
      next: 'Berikutnya',
    },
    contact: {
      eyebrow: '09 · HUBUNGI SAYA',
      heading: 'Mari Berdiskusi & Berkolaborasi.',
      subtitle: 'Terbuka untuk peluang magang/PKL, pengembangan web & gim, maupun kolaborasi tim.',
      formTitle: 'Kirim Pesan Langsung',
      nameLabel: 'Nama',
      namePlaceholder: 'Nama lengkap atau instansi',
      emailLabel: 'Email',
      emailPlaceholder: 'nama@email.com',
      subjectLabel: 'Subjek',
      subjectPlaceholder: 'Topik diskusi / peluang kerja sama',
      messageLabel: 'Pesan',
      messagePlaceholder: 'Tulis pesan Anda di sini...',
      submitButton: 'Kirim Pesan',
      submittingButton: 'Mengirim...',
      successMessage: 'Pesan siap dikirim! Terima kasih telah menghubungi.',
      mailtoFallbackNote: 'Membuka aplikasi email Anda (mailto:) karena endpoint form eksternal belum diisi.',
      errorRequired: 'Mohon lengkapi nama, email, dan pesan terlebih dahulu.',
      errorEmail: 'Alamat email tidak valid.',
      socialsLabel: 'Platform & Kontak',
    },
    footer: {
      builtIn: 'Built in Purwokerto',
      backToTop: 'Kembali ke Atas',
      hoopButton: 'Mini-Game: Lempar Basket',
      hoopClose: 'Tutup Mini-Game',
      hoopTitle: 'MINI COURT · SHOOT TIMING',
      hoopHint: 'Klik Lempar Bola saat indikator berada di tengah zona oranye!',
      hoopScore: 'Skor',
      hoopThrow: 'Lempar Bola',
    },
  },
  en: {
    skipToContent: 'Skip to main content',
    boot: {
      label: 'LOADING PORTFOLIO · BALYAMALKAN.MY.ID',
      skip: 'SKIP',
    },
    nav: {
      about: 'About',
      skills: 'Skills',
      certificates: 'Certificates',
      projects: 'Projects',
      organizations: 'Experience',
      gallery: 'Gallery',
      contactCta: 'Contact',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      ctaPortfolio: 'View Portfolio',
      ctaContact: 'Contact Me',
      interactiveHint: 'Select a chapter to switch the interactive preview',
    },
    about: {
      eyebrow: '01 · ABOUT ME',
      title: 'The Person Behind the Code',
      certsLabel: 'Certificates',
      projectsLabel: 'Portfolio Projects',
    },
    skills: {
      eyebrow: '02 · SKILLS & STACK',
      title: 'Tech Stack & Tools',
      subtitle: 'Filter by category and hover any card to explore.',
    },
    certificates: {
      eyebrow: '03 · CERTIFICATES',
      title: 'Certificates & Credentials',
      subtitle: 'Drag the auto-scrolling carousel, hover to pause, or switch to grid view.',
      modeCarousel: 'Carousel',
      modeGrid: 'Grid',
      allFilter: 'All',
      dragHint: 'DRAG / HOVER TO PAUSE',
      openTab: 'Verify',
      visitProfile: 'Dicoding Profile',
    },
    projects: {
      eyebrow: '04 · SELECTED WORKS',
      title: 'Projects & Engineering Builds',
      subtitle: 'Selected real systems built across desktop apps, institution PKL web reservations, and school health platforms.',
      liveDemo: 'View Details',
      sourceCode: 'GitHub',
    },
    organizations: {
      eyebrow: '05 · EXPERIENCE, ORGANIZATIONS & HIKING',
      title: 'Collaboration, Game Expo, & Mountain Summits',
      subtitle: 'Beyond one role: school game expo programmer, GENAKSI, PMR Wira Unit, Basketball #14, and Mount Sindoro 3,153 MASL.',
      viewGallery: 'Open in Gallery',
      allTab: 'All',
    },
    gallerySection: {
      eyebrow: '06 · PHOTO ARCHIVE',
      title: 'Activity Gallery',
      subtitle: 'Real photos across GENAKSI, Basketball Smecone, PMR Wira Unit, and mountain expeditions.',
      allFilter: 'All Photos',
    },
    gallery: {
      close: 'Close gallery',
      prev: 'Previous photo',
      next: 'Next photo',
      keyboardHint: 'Use ← / → keys or swipe, Esc to exit',
    },
    timeline: {
      eyebrow: '07 · JOURNEY TIMELINE',
      title: 'Year by Year',
      subtitle: 'Milestones across PPLG, game exhibition, GENAKSI/PMR/Basket, and hiking.',
    },
    testimonials: {
      eyebrow: '08 · ENDORSEMENTS',
      title: 'Testimonials',
      placeholderTag: 'PLACEHOLDER — READY TO EDIT',
      prev: 'Previous',
      next: 'Next',
    },
    contact: {
      eyebrow: '09 · GET IN TOUCH',
      heading: "Let's Discuss & Collaborate.",
      subtitle: 'Open for internships, web & game builds, or team collaborations.',
      formTitle: 'Send a Direct Message',
      nameLabel: 'Name',
      namePlaceholder: 'Full name or organization',
      emailLabel: 'Email',
      emailPlaceholder: 'name@email.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Discussion topic / opportunity',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your message here...',
      submitButton: 'Send Message',
      submittingButton: 'Sending...',
      successMessage: 'Message ready to send! Thank you for reaching out.',
      mailtoFallbackNote: 'Opening your email app (mailto:) as no external form endpoint is configured.',
      errorRequired: 'Please complete name, email, and message.',
      errorEmail: 'Invalid email address.',
      socialsLabel: 'Platforms & Contact',
    },
    footer: {
      builtIn: 'Built in Purwokerto',
      backToTop: 'Back to Top',
      hoopButton: 'Mini-Game: Shoot Hoop',
      hoopClose: 'Close Mini-Game',
      hoopTitle: 'MINI COURT · SHOOT TIMING',
      hoopHint: 'Click Shoot when the marker hits the orange center!',
      hoopScore: 'Score',
      hoopThrow: 'Shoot Ball',
    },
  },
};
