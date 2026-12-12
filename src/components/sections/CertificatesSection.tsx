import { useEffect, useMemo, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Expand,
  ExternalLink,
  LayoutGrid,
  Play,
} from 'lucide-react';
import { certificates } from '../../data/certificates';
import { profile } from '../../data/profile';
import type { Certificate, GalleryItem } from '../../types';
import type { UIStrings } from '../../i18n/translations';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { GalleryLightbox } from '../ui/GalleryLightbox';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

interface CertificatesSectionProps {
  strings: UIStrings['certificates'];
  lightboxStrings: UIStrings['gallery'];
}

function CertificateCard({
  cert,
  onGuardClick,
  onOpenLightbox,
}: {
  cert: Certificate;
  onGuardClick?: () => boolean;
  onOpenLightbox: (cert: Certificate) => void;
}) {
  const [imgError, setImgError] = useState(false);
  const hasUrl = Boolean(cert.url);

  const cardInner = (
    <TiltCard
      cursorMode="view"
      className="h-full rounded-3xl border border-white/12 bg-[#111111] p-4 flex flex-col justify-between transition-colors duration-300 group-hover:border-[#FF5A1F]"
    >
      <div>
        <div className="relative overflow-hidden rounded-2xl aspect-[16/10] mb-4 border border-white/10 bg-[#161616]">
          {!cert.image || imgError ? (
            <div className="h-full w-full bg-gradient-to-br from-[#0A0A0A] via-[#1A0E09] to-[#FF5A1F]/35 p-4 flex flex-col justify-between text-left">
              <div className="flex items-center justify-between gap-2 pt-7">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#FF5A1F]">
                  {cert.issuer}
                </span>
                {cert.credentialId && (
                  <span className="font-mono text-[10px] text-[#A1A1A1] truncate max-w-[110px]">
                    {cert.credentialId}
                  </span>
                )}
              </div>
              <p className="text-sm font-bold text-white leading-snug line-clamp-2">
                {cert.title}
              </p>
              <span className="font-mono text-[10px] text-[#A1A1A1]">
                {cert.issuedAt}
              </span>
            </div>
          ) : (
            <img
              src={cert.image}
              alt={`Sertifikat ${cert.title} dari ${cert.issuer}`}
              loading="lazy"
              decoding="async"
              draggable={false}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}

          <div className="absolute top-3 left-3">
            <span className="rounded-full bg-[#0A0A0A]/85 border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
              {cert.category}
            </span>
          </div>

          {cert.level && (
            <div className="absolute top-3 right-3">
              <span className="rounded-full bg-[#FF5A1F] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0A0A0A]">
                {cert.level}
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#FF5A1F] mb-2">
          <Award className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{cert.issuer}</span>
        </div>

        <h3 className="text-base sm:text-lg font-bold text-white leading-snug line-clamp-2 mb-3 group-hover:text-[#FF5A1F] transition-colors">
          {cert.title}
        </h3>
      </div>

      <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2 font-mono text-xs text-[#A1A1A1]">
        <span className="inline-flex items-center gap-1.5 truncate">
          <Calendar className="h-3.5 w-3.5 text-[#FF5A1F] shrink-0" />
          <span className="truncate">{cert.issuedAt}</span>
        </span>

        {hasUrl ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-[#FF5A1F]/40 bg-[#FF5A1F]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#FF5A1F] shrink-0">
            <span>Verifikasi</span>
            <ExternalLink className="h-3 w-3" />
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#161616] px-2.5 py-0.5 text-[11px] font-semibold text-white shrink-0 group-hover:border-[#FF5A1F] group-hover:text-[#FF5A1F]">
            <span>Lihat</span>
            <Expand className="h-3 w-3" />
          </span>
        )}
      </div>
    </TiltCard>
  );

  if (hasUrl) {
    return (
      <a
        href={cert.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e: MouseEvent<HTMLAnchorElement>) => {
          if (onGuardClick && onGuardClick()) {
            e.preventDefault();
          }
        }}
        draggable={false}
        data-cursor="view"
        className="group block h-full focus:outline-none"
        aria-label={`Verifikasi sertifikat ${cert.title} dari ${cert.issuer} di tab baru`}
      >
        {cardInner}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        if (onGuardClick && onGuardClick()) return;
        onOpenLightbox(cert);
      }}
      draggable={false}
      data-cursor="view"
      className="group block h-full w-full text-left focus:outline-none"
      aria-label={`Lihat foto sertifikat ${cert.title} dari ${cert.issuer}`}
    >
      {cardInner}
    </button>
  );
}

export function CertificatesSection({
  strings,
  lightboxStrings,
}: CertificatesSectionProps) {
  const reducedMotion = useReducedMotion();
  const [viewMode, setViewMode] = useState<'marquee' | 'grid'>('marquee');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [lightboxCertIndex, setLightboxCertIndex] = useState<number | null>(null);

  const trackRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const categories = useMemo(
    () => Array.from(new Set(certificates.map((c) => c.category).filter(Boolean))),
    []
  );

  const filteredCertificates = useMemo(() => {
    if (selectedCategory === 'ALL') return certificates;
    return certificates.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  const marqueeItems = useMemo(() => {
    if (filteredCertificates.length === 0) return [];
    return [...filteredCertificates, ...filteredCertificates];
  }, [filteredCertificates]);

  // Item sertifikat tanpa url eksternal yang bisa dibuka via lightbox
  const lightboxItems: GalleryItem[] = useMemo(
    () =>
      certificates
        .filter((c) => !c.url)
        .map((c) => ({
          id: c.id,
          org: 'basket',
          label: c.category,
          src: c.image,
          caption: `${c.title} — ${c.issuer}`,
          date: c.credentialId ? `${c.issuedAt} • No. ${c.credentialId}` : c.issuedAt,
          featured: true,
        })),
    []
  );

  useEffect(() => {
    if (viewMode !== 'marquee' || reducedMotion || isPaused || isDragging) return;
    const container = trackRef.current;
    if (!container || filteredCertificates.length === 0) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;

      const halfWidth = container.scrollWidth / 2;
      if (halfWidth > 0) {
        container.scrollLeft += (dt / 1000) * 52;
        if (container.scrollLeft >= halfWidth) {
          container.scrollLeft -= halfWidth;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [viewMode, reducedMotion, isPaused, isDragging, filteredCertificates.length]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const container = trackRef.current;
    if (!container) return;

    dragState.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: container.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !trackRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 6) {
      dragState.current.moved = true;
    }
    trackRef.current.scrollLeft = dragState.current.startScrollLeft - dx;
  };

  const handlePointerEnd = () => {
    dragState.current.active = false;
    setIsDragging(false);
    window.setTimeout(() => {
      dragState.current.moved = false;
    }, 60);
  };

  const wasDragged = () => dragState.current.moved;

  const handleOpenLightbox = (cert: Certificate) => {
    const idx = lightboxItems.findIndex((item) => item.id === cert.id);
    if (idx >= 0) {
      setLightboxCertIndex(idx);
    }
  };

  const nudge = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <section id="certificates" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <SectionHeader
            eyebrow={strings.eyebrow}
            title={strings.title}
            subtitle={strings.subtitle}
          />

          <div className="flex flex-wrap items-center gap-3 lg:mb-14">
            <div
              role="group"
              aria-label="Mode tampilan sertifikat"
              className="inline-flex rounded-full border border-white/15 bg-[#111111] p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode('marquee')}
                aria-pressed={viewMode === 'marquee'}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                  viewMode === 'marquee'
                    ? 'bg-[#FF5A1F] text-[#0A0A0A] font-bold'
                    : 'text-[#A1A1A1] hover:text-white'
                }`}
              >
                <Play className="h-3.5 w-3.5" />
                <span>{strings.modeCarousel}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#FF5A1F] text-[#0A0A0A] font-bold'
                    : 'text-[#A1A1A1] hover:text-white'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>{strings.modeGrid}</span>
              </button>
            </div>

            <a
              href={profile.dicodingProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 font-mono text-xs uppercase tracking-wider text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
            >
              <span>{strings.visitProfile}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Category Filter + Carousel Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori sertifikat">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'ALL'}
              onClick={() => setSelectedCategory('ALL')}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                selectedCategory === 'ALL'
                  ? 'bg-[#FF5A1F] border-[#FF5A1F] text-[#0A0A0A] font-bold'
                  : 'bg-[#111111] border-white/15 text-[#A1A1A1] hover:text-white'
              }`}
            >
              {strings.allFilter} ({certificates.length})
            </button>
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              const count = certificates.filter((c) => c.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                    active
                      ? 'bg-[#FF5A1F] border-[#FF5A1F] text-[#0A0A0A] font-bold'
                      : 'bg-[#111111] border-white/15 text-[#A1A1A1] hover:text-white'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {viewMode === 'marquee' && (
            <div className="flex items-center gap-2.5">
              <span className="hidden sm:inline font-mono text-[11px] tracking-widest text-[#A1A1A1]">
                {strings.dragHint}
              </span>
              <button
                type="button"
                onClick={() => nudge(-1)}
                aria-label="Geser sertifikat ke kiri"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#111111] text-white hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => nudge(1)}
                aria-label="Geser sertifikat ke kanan"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#111111] text-white hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Marquee Carousel vs Grid */}
        {viewMode === 'marquee' ? (
          <div
            ref={trackRef}
            data-cursor="drag"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => {
              setIsPaused(false);
              handlePointerEnd();
            }}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            className={`flex gap-5 overflow-x-auto pb-4 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {marqueeItems.map((cert, index) => (
              <div key={`${cert.id}-${index}`} className="w-[290px] sm:w-[340px] shrink-0">
                <CertificateCard
                  cert={cert}
                  onGuardClick={wasDragged}
                  onOpenLightbox={handleOpenLightbox}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCertificates.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.25) }}
              >
                <CertificateCard
                  cert={cert}
                  onOpenLightbox={handleOpenLightbox}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox fullscreen untuk sertifikat tanpa URL eksternal */}
      <GalleryLightbox
        items={lightboxItems}
        activeIndex={lightboxCertIndex}
        onClose={() => setLightboxCertIndex(null)}
        onChangeIndex={setLightboxCertIndex}
        strings={lightboxStrings}
      />
    </section>
  );
}
