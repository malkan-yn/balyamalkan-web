import { useCallback, useEffect, useState } from 'react';
import { translations } from './i18n/translations';
import { profile } from './data/profile';
import type { GalleryCategory, Locale } from './types';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useLenisGsap } from './hooks/useLenisGsap';
import { BootCurtain } from './components/layout/BootCurtain';
import { EditorialBackground } from './components/layout/EditorialBackground';
import { CustomCursor } from './components/layout/CustomCursor';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { QuickIndexStrip } from './components/sections/QuickIndexStrip';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { CertificatesSection } from './components/sections/CertificatesSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { OrganizationsSection } from './components/sections/OrganizationsSection';
import { GallerySection } from './components/sections/GallerySection';
import { TimelineSection } from './components/sections/TimelineSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { ContactSection } from './components/sections/ContactSection';

export function App() {
  const [locale] = useState<Locale>('id');
  const t = translations[locale];

  const reducedMotion = useReducedMotion();
  const [bootFinished, setBootFinished] = useState(false);
  const [heroReady, setHeroReady] = useState(reducedMotion);
  const [galleryFilter, setGalleryFilter] = useState<'ALL' | GalleryCategory>('ALL');

  useLenisGsap(reducedMotion);

  // Safety guarantee so Hero is always revealed quickly even if assets stall
  useEffect(() => {
    if (heroReady) return;
    const safety = window.setTimeout(() => setHeroReady(true), 1300);
    return () => window.clearTimeout(safety);
  }, [heroReady]);

  const handleStartReveal = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleBootDone = useCallback(() => {
    setHeroReady(true);
    setBootFinished(true);
  }, []);

  const handleJumpToGallery = (category: GalleryCategory) => {
    setGalleryFilter(category);
    const el = document.getElementById('gallery');
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#0A0A0A] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-[#FF5A1F] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-[#0A0A0A]"
      >
        {t.skipToContent}
      </a>

      {!bootFinished && (
        <BootCurtain
          strings={t.boot}
          onStartReveal={handleStartReveal}
          onDone={handleBootDone}
        />
      )}

      <EditorialBackground />
      <CustomCursor />
      <Navbar strings={t.nav} ready={heroReady} />

      <main id="main-content" className="flex-1">
        <HeroSection strings={t.hero} ready={heroReady} />
        <QuickIndexStrip />
        <AboutSection strings={t.about} />
        <SkillsSection strings={t.skills} />
        <CertificatesSection
          strings={t.certificates}
          lightboxStrings={t.gallery}
        />
        {profile.showProjects && <ProjectsSection strings={t.projects} />}
        <OrganizationsSection
          strings={t.organizations}
          onJumpToGallery={handleJumpToGallery}
        />
        <GallerySection
          strings={t.gallerySection}
          lightboxStrings={t.gallery}
          activeFilter={galleryFilter}
          onChangeFilter={setGalleryFilter}
        />
        <TimelineSection strings={t.timeline} />
        <TestimonialsSection strings={t.testimonials} />
        <ContactSection strings={t.contact} />
      </main>

      <Footer strings={t.footer} />
    </div>
  );
}

export default App;
