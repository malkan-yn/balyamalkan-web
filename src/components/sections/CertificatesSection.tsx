import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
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
  ShieldCheck,
} from 'lucide-react';
import { certificates } from '../../data/certificates';
import { profile } from '../../data/profile';
import type { Certificate } from '../../types';
import type { UIStrings } from '../../i18n/translations';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { CertificateModal } from '../ui/CertificateModal';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

interface CertificatesSectionProps {
  strings: UIStrings['certificates'];
  lightboxStrings?: UIStrings['gallery'];
}

function CertificateCard({
  cert,
  compact = false,
  inMarquee = false,
  onGuardClick,
  onPreview,
}: {
  cert: Certificate;
  compact?: boolean;
  inMarquee?: boolean;
  onGuardClick?: () => boolean;
  onPreview: (cert: Certificate) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <TiltCard
      cursorMode="view"
      className={`${
        inMarquee ? 'cert-marquee-card' : 'glass-panel'
      } glass-card-hover group relative h-full rounded-3xl ${
        compact ? 'p-3.5' : 'p-4'
      } flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1.5`}
    >
      {/* Top metallic glow hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-6 h-px bg-gradient-to-r from-transparent via-[#FF5A1F]/45 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
      />

      {/* Interactive Preview Trigger */}
      <button
        type="button"
        onClick={() => {
          if (onGuardClick && onGuardClick()) return;
          onPreview(cert);
        }}
        draggable={false}
        aria-label={`Buka pratinjau sertifikat ${cert.title} dari ${cert.issuer}`}
        className="text-left w-full focus:outline-none group/btn"
      >
        <div
          className={`relative overflow-hidden rounded-2xl aspect-[7/5] ${
            compact ? 'mb-3' : 'mb-4'
          } border border-white/12 bg-[#161616]`}
        >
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
              loading="eager"
              decoding="sync"
              draggable={false}
              onError={() => setImgError(true)}
              className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          )}

          {/* Subtle vignette for top pills */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#0A0A0A]/75 to-transparent"
          />

          <div className="absolute top-2.5 left-2.5 flex items-center gap-2">
            <span className="rounded-full bg-[#0A0A0A]/85 backdrop-blur-md border border-white/15 px-2.5 py-1 font-sans text-[10px] font-bold uppercase tracking-wider text-white">
              {cert.category}
            </span>
          </div>

          {cert.level && (
            <div className="absolute top-2.5 right-2.5">
              <span className="rounded-full bg-[#FF5A1F] px-2.5 py-1 font-sans text-[10px] font-extrabold uppercase tracking-wider text-[#0A0A0A] shadow-sm">
                {cert.level}
              </span>
            </div>
          )}

          {/* Hover Preview Pill */}
          <div className="pointer-events-none absolute bottom-2.5 right-2.5 opacity-90 sm:opacity-0 sm:translate-y-1.5 transition-all duration-250 sm:group-hover:opacity-100 sm:group-hover:translate-y-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A]/90 backdrop-blur-md border border-[#FF5A1F]/70 px-2.5 py-1 font-sans text-[10px] font-bold uppercase tracking-wider text-white shadow-lg">
              <Expand className="h-3 w-3 text-[#FF5A1F]" />
              <span>Pratinjau</span>
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 font-sans text-[11px] font-bold uppercase tracking-wider text-[#FF5A1F] mb-1.5">
          <span className="inline-flex items-center gap-1.5 truncate">
            <Award className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{cert.issuer}</span>
          </span>
          {cert.credentialId && (
            <span className="font-mono text-[10px] font-medium text-[#A1A1A1] truncate max-w-[115px]">
              #{cert.credentialId}
            </span>
          )}
        </div>

        <h3
          className={`${
            compact ? 'text-sm sm:text-base min-h-[2.5rem]' : 'text-base sm:text-lg min-h-[2.75rem]'
          } font-bold text-white leading-snug line-clamp-2 mb-3 group-hover:text-[#FF5A1F] transition-colors`}
        >
          {cert.title}
        </h3>
      </button>

      {/* Footer Actions */}
      <div className="pt-2.5 border-t border-white/10 flex items-center justify-between gap-2 font-mono text-[11px] text-[#A1A1A1]">
        <span className="inline-flex items-center gap-1.5 truncate">
          <Calendar className="h-3.5 w-3.5 text-[#FF5A1F] shrink-0" />
          <span className="truncate">{cert.issuedAt}</span>
        </span>

        {cert.url ? (
          <a
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              if (onGuardClick && onGuardClick()) {
                e.preventDefault();
              }
            }}
            aria-label={`Verifikasi sertifikat ${cert.title} di tab baru`}
            className="inline-flex items-center gap-1 rounded-full border border-[#FF5A1F]/50 bg-[#FF5A1F]/12 px-2.5 py-1 font-sans text-[11px] font-bold text-[#FF5A1F] shrink-0 transition-colors hover:bg-[#FF5A1F] hover:text-[#0A0A0A]"
          >
            <span>Verifikasi</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => {
              if (onGuardClick && onGuardClick()) return;
              onPreview(cert);
            }}
            aria-label={`Lihat sertifikat ${cert.title}`}
            className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/5 px-2.5 py-1 font-sans text-[11px] font-bold text-white shrink-0 transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
          >
            <span>Lihat</span>
            <Expand className="h-3 w-3" />
          </button>
        )}
      </div>
    </TiltCard>
  );
}

interface MarqueeRowProps {
  items: Certificate[];
  direction: 1 | -1;
  speed: number;
  paused: boolean;
  reducedMotion: boolean;
  compact: boolean;
  onPauseChange: (paused: boolean) => void;
  onPreview: (cert: Certificate) => void;
  trackRefExternal?: React.RefObject<HTMLDivElement | null>;
}

function CertificateMarqueeRow({
  items,
  direction,
  speed,
  paused,
  reducedMotion,
  compact,
  onPauseChange,
  onPreview,
  trackRefExternal,
}: MarqueeRowProps) {
  const internalRef = useRef<HTMLDivElement>(null);
  const trackRef = trackRefExternal ?? internalRef;
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const repeated = useMemo(() => [...items, ...items], [items]);

  // Set initial scroll offset so reverse row has seamless room to glide rightwards visually
  useEffect(() => {
    const container = trackRef.current;
    if (!container) return;
    const half = container.scrollWidth / 2;
    if (half > 0 && direction < 0 && container.scrollLeft === 0) {
      container.scrollLeft = half * 0.5;
    }
  }, [items.length, direction, trackRef]);

  useEffect(() => {
    if (reducedMotion || paused || isDragging) return;
    const container = trackRef.current;
    if (!container || items.length < 2) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;

      const halfWidth = container.scrollWidth / 2;
      if (halfWidth > 0) {
        container.scrollLeft += direction * (dt / 1000) * speed;
        if (direction > 0 && container.scrollLeft >= halfWidth) {
          container.scrollLeft -= halfWidth;
        } else if (direction < 0 && container.scrollLeft <= 2) {
          container.scrollLeft += halfWidth;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [direction, speed, reducedMotion, paused, isDragging, items.length, trackRef]);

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

  return (
    <div
      ref={trackRef}
      data-cursor="drag"
      onMouseEnter={() => onPauseChange(true)}
      onMouseLeave={() => {
        onPauseChange(false);
        handlePointerEnd();
      }}
      onFocusCapture={() => onPauseChange(true)}
      onBlurCapture={() => onPauseChange(false)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      className={`relative flex gap-4 sm:gap-5 overflow-x-auto py-2 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:[mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {repeated.map((cert, index) => (
        <div
          key={`${cert.id}-r-${index}`}
          className="w-[270px] sm:w-[325px] shrink-0"
        >
          <CertificateCard
            cert={cert}
            compact={compact}
            inMarquee
            onGuardClick={wasDragged}
            onPreview={onPreview}
          />
        </div>
      ))}
    </div>
  );
}

export function CertificatesSection({ strings }: CertificatesSectionProps) {
  const reducedMotion = useReducedMotion();
  const [viewMode, setViewMode] = useState<'marquee' | 'grid'>('marquee');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [isPaused, setIsPaused] = useState(false);
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const rowOneRef = useRef<HTMLDivElement>(null);
  const rowTwoRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(
    () => Array.from(new Set(certificates.map((c) => c.category).filter(Boolean))),
    []
  );

  const filteredCertificates = useMemo(() => {
    if (selectedCategory === 'ALL') return certificates;
    return certificates.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  // Show dual opposing rows when 6+ items match (e.g. "Semua" 12 items -> 6 + 6, "Software" 6 items -> 3 + 3),
  // single marquee row when 3-5 items, and clean grid when < 3 items.
  const useDualRow = viewMode === 'marquee' && filteredCertificates.length >= 6;
  const useSingleRow =
    viewMode === 'marquee' &&
    filteredCertificates.length >= 3 &&
    filteredCertificates.length < 6;

  const [rowOneItems, rowTwoItems] = useMemo(() => {
    const mid = Math.ceil(filteredCertificates.length / 2);
    return [filteredCertificates.slice(0, mid), filteredCertificates.slice(mid)];
  }, [filteredCertificates]);

  const handleOpenModal = (cert: Certificate) => {
    const idx = certificates.findIndex((item) => item.id === cert.id);
    if (idx >= 0) {
      setModalIndex(idx);
    }
  };

  const nudge = (dir: -1 | 1) => {
    rowOneRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });
    rowTwoRef.current?.scrollBy({ left: -dir * 340, behavior: 'smooth' });
  };

  return (
    <section id="certificates" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <div>
            <SectionHeader
              eyebrow={strings.eyebrow}
              title={strings.title}
              subtitle={strings.subtitle}
            />
            <div className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-[#FF5A1F]/35 bg-[#FF5A1F]/10 backdrop-blur-md px-4 py-1.5 font-sans text-xs font-medium text-white">
              <ShieldCheck className="h-4 w-4 text-[#FF5A1F] shrink-0" />
              <span>
                <strong className="text-[#FF5A1F]">{certificates.length}</strong> Sertifikat Resmi &amp; Terverifikasi — Klik kartu untuk pratinjau penuh
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:mb-14">
            <div
              role="group"
              aria-label="Mode tampilan sertifikat"
              className="inline-flex rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode('marquee')}
                aria-pressed={viewMode === 'marquee'}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-sans text-xs font-bold uppercase tracking-wider transition-all ${
                  viewMode === 'marquee'
                    ? 'bg-[#FF5A1F] text-[#0A0A0A] shadow-[0_0_16px_rgba(255,90,31,0.35)]'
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
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-sans text-xs font-bold uppercase tracking-wider transition-all ${
                  viewMode === 'grid'
                    ? 'bg-[#FF5A1F] text-[#0A0A0A] shadow-[0_0_16px_rgba(255,90,31,0.35)]'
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
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.03] px-4 py-2 font-sans text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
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
              className={`rounded-full border px-4 py-1.5 font-sans text-xs font-bold uppercase tracking-wider transition-all ${
                selectedCategory === 'ALL'
                  ? 'bg-[#FF5A1F] border-[#FF5A1F] text-[#0A0A0A] shadow-[0_0_16px_rgba(255,90,31,0.3)]'
                  : 'bg-white/[0.03] border-white/15 text-[#A1A1A1] hover:border-white/30 hover:text-white'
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
                  className={`rounded-full border px-4 py-1.5 font-sans text-xs font-bold uppercase tracking-wider transition-all ${
                    active
                      ? 'bg-[#FF5A1F] border-[#FF5A1F] text-[#0A0A0A] shadow-[0_0_16px_rgba(255,90,31,0.3)]'
                      : 'bg-white/[0.03] border-white/15 text-[#A1A1A1] hover:border-white/30 hover:text-white'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {(useDualRow || useSingleRow) && (
            <div className="flex items-center gap-2.5">
              <span className="hidden sm:inline-flex items-center gap-2 font-sans text-[11px] font-semibold tracking-wider text-[#A1A1A1]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A1F] animate-pulse" />
                {isPaused ? 'Dijeda saat hover' : strings.dragHint}
              </span>
              <button
                type="button"
                onClick={() => nudge(-1)}
                aria-label="Geser sertifikat ke kiri"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => nudge(1)}
                aria-label="Geser sertifikat ke kanan"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Dual-Row Opposing Runway vs Single Runway vs Grid */}
        {useDualRow ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.04 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative space-y-4"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-4 top-1/2 -translate-y-1/2 h-56 rounded-full bg-[#FF5A1F]/10 blur-[110px]"
            />

            <CertificateMarqueeRow
              trackRefExternal={rowOneRef}
              items={rowOneItems}
              direction={1}
              speed={42}
              paused={isPaused}
              reducedMotion={reducedMotion}
              compact
              onPauseChange={setIsPaused}
              onPreview={handleOpenModal}
            />

            <CertificateMarqueeRow
              trackRefExternal={rowTwoRef}
              items={rowTwoItems}
              direction={-1}
              speed={36}
              paused={isPaused}
              reducedMotion={reducedMotion}
              compact
              onPauseChange={setIsPaused}
              onPreview={handleOpenModal}
            />
          </motion.div>
        ) : useSingleRow ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.04 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-4 top-1/2 -translate-y-1/2 h-40 rounded-full bg-[#FF5A1F]/10 blur-[90px]"
            />
            <CertificateMarqueeRow
              trackRefExternal={rowOneRef}
              items={filteredCertificates}
              direction={1}
              speed={44}
              paused={isPaused}
              reducedMotion={reducedMotion}
              compact={false}
              onPauseChange={setIsPaused}
              onPreview={handleOpenModal}
            />
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCertificates.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.04 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.25) }}
              >
                <CertificateCard
                  cert={cert}
                  onPreview={handleOpenModal}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Professional Certificate Preview Modal */}
      <CertificateModal
        certificates={certificates}
        activeIndex={modalIndex}
        onClose={() => setModalIndex(null)}
        onChangeIndex={setModalIndex}
      />
    </section>
  );
}
