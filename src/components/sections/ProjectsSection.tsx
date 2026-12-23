import { useMemo, useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  ExternalLink,
  Layers,
  Monitor,
  Sparkles,
} from 'lucide-react';
import { projects } from '../../data/projects';
import type { ProjectItem } from '../../types';
import type { UIStrings } from '../../i18n/translations';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { MagneticButton } from '../ui/MagneticButton';
import { ProjectModal } from '../ui/ProjectModal';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

interface ProjectsSectionProps {
  strings: UIStrings['projects'];
}

function Floating3DCubes({ reducedMotion }: { reducedMotion: boolean }) {
  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ perspective: '1000px' }}
    >
      {/* Floating glowing 3D wireframe glass cube — Top Left */}
      <motion.div
        animate={{ y: [-8, 10, -8], rotateX: [18, 34, 18], rotateY: [-22, 18, -22] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block absolute top-10 left-[6%] h-14 w-14 rounded-xl border border-[#FF5A1F]/40 bg-[#FF5A1F]/[0.06] shadow-[0_0_26px_rgba(255,90,31,0.18)]"
      />
      {/* Floating glass prism — Top Right */}
      <motion.div
        animate={{ y: [10, -10, 10], rotateX: [-16, 20, -16], rotateY: [28, -14, 28] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block absolute top-16 right-[7%] h-16 w-16 rounded-2xl border border-white/15 bg-white/[0.03]"
      />
      {/* Floating tiny cube — Bottom Center */}
      <motion.div
        animate={{ y: [-6, 8, -6], rotateZ: [0, 45, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:block absolute bottom-10 left-[46%] h-9 w-9 rounded-lg border border-[#FF5A1F]/30 bg-[#FF5A1F]/[0.05]"
      />
    </div>
  );
}

/**
 * 3D Interactive Perspective Stack inspired by layered Awwwards showcase galleries.
 * Displays all projects in real CSS 3D depth with mouse parallax and clickable focal switching.
 */
function Project3DStage({
  items,
  activeIndex,
  onSelectIndex,
  onOpenModal,
  reducedMotion,
}: {
  items: ProjectItem[];
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
  onOpenModal: (project: ProjectItem) => void;
  reducedMotion: boolean;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState({ rx: 0, ry: 0 });
  const activeProject = items[activeIndex] ?? items[0];

  if (!activeProject) return null;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !stageRef.current) return;
    if (window.visualViewport && window.visualViewport.scale > 1.05) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      rx: -ny * 8,
      ry: nx * 12,
    });
  };

  const handleMouseLeave = () => setParallax({ rx: 0, ry: 0 });

  const goPrev = () => onSelectIndex((activeIndex - 1 + items.length) % items.length);
  const goNext = () => onSelectIndex((activeIndex + 1) % items.length);

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-panel relative overflow-hidden rounded-[2rem] p-5 sm:p-8 lg:p-10 mb-12"
    >
      {/* Ambient Radial Floor Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[10%] h-[420px] w-[420px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 90, 31, 0.2) 0%, rgba(255, 90, 31, 0.04) 48%, transparent 72%)',
        }}
      />
      <Floating3DCubes reducedMotion={reducedMotion} />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Editorial Telemetry & Active Project Summary */}
        <div className="lg:col-span-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5A1F]/40 bg-[#FF5A1F]/12 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FF5A1F]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>3D INTERACTIVE STAGE</span>
            </span>

            <span className="font-mono text-xs text-[#A1A1A1]">
              <strong className="text-white">{activeProject.indexLabel}</strong> /{' '}
              {String(items.length).padStart(2, '0')}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.24 }}
              className="space-y-4"
            >
              <div className="font-mono text-xs uppercase tracking-widest text-[#FF5A1F]">
                {activeProject.contextBadge}
              </div>

              <h3 className="font-editorial text-2xl sm:text-4xl text-white leading-[1.08]">
                {activeProject.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#B5B5BC]">
                {activeProject.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {activeProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-white/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls: Index Pills + Arrows + Details CTA */}
          <div className="pt-2 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton
                onClick={() => onOpenModal(activeProject)}
                variant="orange"
              >
                Lihat Detail Project
              </MagneticButton>

              {activeProject.demoUrl && (
                <MagneticButton
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                >
                  Live Preview
                </MagneticButton>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/10">
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Pilih project pada stage 3D">
                {items.map((item, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => onSelectIndex(idx)}
                      className={`rounded-full border px-3 py-1 font-mono text-xs transition-all ${
                        selected
                          ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#0A0A0A] font-bold shadow-[0_0_14px_rgba(255,90,31,0.4)]'
                          : 'border-white/15 bg-white/[0.04] text-[#A1A1A1] hover:text-white'
                      }`}
                    >
                      {item.indexLabel}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Project sebelumnya di stage 3D"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Project berikutnya di stage 3D"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: 3D Angled Layered Perspective Stack */}
        <div className="lg:col-span-7">
          <div
            style={{
              perspective: '1300px',
              transformStyle: 'preserve-3d',
            }}
            className="relative h-[290px] sm:h-[380px] lg:h-[420px] flex items-center justify-center"
          >
            {items.map((item, idx) => {
              // Circular relative distance so stack smoothly fans behind active card
              let offset = idx - activeIndex;
              if (offset < 0) offset += items.length;
              const isFront = offset === 0;

              const rotateY = reducedMotion
                ? 0
                : isFront
                ? -6 + parallax.ry * 0.75
                : -16 - offset * 2.5 + parallax.ry * 0.35;
              const rotateX = reducedMotion ? 0 : 4 + parallax.rx * 0.7;
              const translateX = offset * 34;
              const translateY = offset * -14;
              const translateZ = isFront ? 48 : -offset * 70;
              const scale = isFront ? 1 : Math.max(0.76, 1 - offset * 0.08);
              const opacity = isFront ? 1 : Math.max(0.32, 0.85 - offset * 0.22);

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (isFront) {
                      onOpenModal(item);
                    } else {
                      onSelectIndex(idx);
                    }
                  }}
                  aria-label={
                    isFront
                      ? `Buka detail ${item.title}`
                      : `Tampilkan ${item.title} ke depan`
                  }
                  animate={{
                    rotateY,
                    rotateX,
                    x: translateX,
                    y: translateY,
                    z: translateZ,
                    scale,
                    opacity,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 220,
                    damping: 26,
                  }}
                  style={{
                    zIndex: items.length - offset,
                    transformStyle: 'preserve-3d',
                  }}
                  className={`group absolute w-[88%] sm:w-[82%] max-w-[540px] rounded-2xl border text-left overflow-hidden transition-shadow ${
                    isFront
                      ? 'border-[#FF5A1F]/70 bg-[#121216] shadow-[0_32px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(255,90,31,0.18)]'
                      : 'border-white/15 bg-[#121216]/90 shadow-[0_24px_60px_rgba(0,0,0,0.75)] hover:border-[#FF5A1F]/45'
                  }`}
                >
                  {/* Browser/Device Top Frame */}
                  <div className="flex items-center justify-between gap-3 px-3.5 py-2 border-b border-white/10 bg-[#1A1A20]">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-[#FF5A1F]" />
                      <span className="h-2 w-2 rounded-full bg-white/30" />
                      <span className="h-2 w-2 rounded-full bg-white/15" />
                    </div>
                    <span className="font-mono text-[10px] text-[#A1A1A1] truncate">
                      {item.mockupLabel}
                    </span>
                    <span className="rounded-full bg-[#FF5A1F]/15 border border-[#FF5A1F]/40 px-2 py-0.5 font-mono text-[9px] font-bold text-[#FF5A1F]">
                      {item.indexLabel}
                    </span>
                  </div>

                  {/* Screenshot Canvas */}
                  <div className="relative aspect-[16/10] bg-[#0B0B0E] overflow-hidden">
                    <img
                      src={item.previewImage}
                      alt={item.previewAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0A0A0A]/45 via-transparent to-white/[0.06]"
                    />
                    {isFront && (
                      <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A]/85 backdrop-blur-md border border-[#FF5A1F]/60 px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-wider text-white">
                        <span>Klik untuk Detail</span>
                        <ArrowUpRight className="h-3 w-3 text-[#FF5A1F]" />
                      </div>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsSection({ strings }: ProjectsSectionProps) {
  const reducedMotion = useReducedMotion();
  const categories = useMemo(
    () => Array.from(new Set(projects.map((p) => p.category))),
    []
  );
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  // Default focus on FK UNSOED (index 1) or first filtered project in 3D stack
  const defaultFeaturedIdx = Math.max(
    0,
    projects.findIndex((p) => p.featured)
  );
  const [stageIndex, setStageIndex] = useState<number>(defaultFeaturedIdx);
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'ALL') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const flagshipProject = useMemo(() => {
    return filtered.find((p) => p.featured) ?? filtered[0];
  }, [filtered]);

  const secondaryProjects = useMemo(() => {
    if (!flagshipProject) return [];
    return filtered.filter((p) => p.id !== flagshipProject.id);
  }, [filtered, flagshipProject]);

  const openProjectModal = (project: ProjectItem) => {
    const idx = projects.findIndex((p) => p.id === project.id);
    if (idx >= 0) setModalIndex(idx);
  };

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <SectionHeader
            eyebrow={strings.eyebrow}
            title={strings.title}
            subtitle={strings.subtitle}
          />

          <div
            className="inline-flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 lg:mb-14"
            role="tablist"
            aria-label="Filter kategori proyek"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'ALL'}
              onClick={() => setActiveCategory('ALL')}
              className={`rounded-xl px-3.5 py-2 font-sans text-xs font-bold uppercase tracking-wider transition-all ${
                activeCategory === 'ALL'
                  ? 'bg-[#FF5A1F] text-[#0A0A0A] shadow-[0_0_16px_rgba(255,90,31,0.35)]'
                  : 'text-[#A1A1A1] hover:text-white'
              }`}
            >
              Semua ({projects.length})
            </button>
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-xl px-3.5 py-2 font-sans text-xs font-bold uppercase tracking-wider transition-all ${
                    active
                      ? 'bg-[#FF5A1F] text-[#0A0A0A] shadow-[0_0_16px_rgba(255,90,31,0.35)]'
                      : 'text-[#A1A1A1] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive 3D Perspective Stage */}
        {activeCategory === 'ALL' && (
          <Project3DStage
            items={projects}
            activeIndex={stageIndex}
            onSelectIndex={setStageIndex}
            onOpenModal={openProjectModal}
            reducedMotion={reducedMotion}
          />
        )}

        {/* Flagship Spotlight Card + Dynamic Asymmetric Bento Cards */}
        <div className="space-y-6">
          {flagshipProject && (
            <motion.article
              key={flagshipProject.id}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.45 }}
            >
              <TiltCard
                cursorMode="view"
                maxTilt={4}
                className="glass-panel glass-card-hover group rounded-3xl p-5 sm:p-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
                  {/* Left: 3D Device Mockup Frame */}
                  <div className="lg:col-span-6">
                    <button
                      type="button"
                      onClick={() => openProjectModal(flagshipProject)}
                      className="block w-full text-left rounded-2xl border border-white/15 bg-[#121216] overflow-hidden shadow-[0_24px_55px_rgba(0,0,0,0.6)] focus:outline-none"
                    >
                      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-white/10 bg-[#18181D]">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5A1F]" />
                          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        </div>
                        <span className="font-mono text-[10px] text-[#A1A1A1] truncate">
                          {flagshipProject.mockupLabel}
                        </span>
                        <Monitor className="h-3.5 w-3.5 text-[#FF5A1F]" />
                      </div>
                      <div className="relative aspect-[16/10] bg-[#0B0B0D] overflow-hidden">
                        <img
                          src={flagshipProject.previewImage}
                          alt={flagshipProject.previewAlt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                          <span className="rounded-full bg-[#FF5A1F] px-3 py-1 font-sans text-[10px] font-extrabold uppercase tracking-wider text-[#0A0A0A]">
                            UNGGULAN &middot; {flagshipProject.category}
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>

                  {/* Right: Flagship Specs */}
                  <div className="lg:col-span-6 space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF5A1F]">
                        PROJECT {flagshipProject.indexLabel} &middot; {flagshipProject.contextBadge}
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#A1A1A1]">
                        {flagshipProject.year}
                      </span>
                    </div>

                    <h3 className="font-editorial text-2xl sm:text-4xl text-white group-hover:text-[#FF5A1F] transition-colors">
                      {flagshipProject.title}
                    </h3>

                    <p className="text-sm sm:text-base leading-relaxed text-[#B5B5BC]">
                      {flagshipProject.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {flagshipProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-white/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openProjectModal(flagshipProject)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#FF5A1F] px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-wider text-[#0A0A0A] transition-colors hover:bg-[#FF6B00]"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </button>

                      {flagshipProject.demoUrl && (
                        <a
                          href={flagshipProject.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                        >
                          <span>Live Preview</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.article>
          )}

          {/* Secondary Dynamic Bento Grid */}
          {secondaryProjects.length > 0 && (
            <div
              className={`grid grid-cols-1 md:grid-cols-2 ${
                secondaryProjects.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
              } gap-6`}
            >
              {secondaryProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.06 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                >
                  <TiltCard
                    cursorMode="view"
                    className="glass-panel glass-card-hover group h-full rounded-3xl p-5 flex flex-col justify-between"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => openProjectModal(project)}
                        className="block w-full text-left focus:outline-none"
                      >
                        {/* Mini 3D Device Chrome */}
                        <div className="rounded-2xl border border-white/12 bg-[#121216] overflow-hidden mb-5">
                          <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-white/10 bg-[#18181D]">
                            <div className="flex items-center gap-1" aria-hidden="true">
                              <span className="h-2 w-2 rounded-full bg-[#FF5A1F]" />
                              <span className="h-2 w-2 rounded-full bg-white/25" />
                            </div>
                            <span className="font-mono text-[10px] text-[#A1A1A1] truncate">
                              {project.mockupLabel}
                            </span>
                            <Cpu className="h-3 w-3 text-[#FF5A1F]" />
                          </div>

                          <div className="relative aspect-[16/10] bg-[#0B0B0D] overflow-hidden">
                            <img
                              src={project.previewImage}
                              alt={project.previewAlt}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                              <span className="rounded-full bg-[#FF5A1F] px-2.5 py-0.5 font-sans text-[10px] font-extrabold uppercase tracking-wider text-[#0A0A0A]">
                                {project.category}
                              </span>
                            </div>
                            <div className="absolute top-2.5 right-2.5">
                              <span className="rounded-full bg-[#0A0A0A]/85 border border-white/15 px-2.5 py-0.5 font-mono text-[10px] text-white">
                                {project.year}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FF5A1F] mb-1.5">
                          <span className="inline-flex items-center gap-1.5">
                            <Layers className="h-3.5 w-3.5" />
                            PROJECT {project.indexLabel}
                          </span>
                          <Code2 className="h-3.5 w-3.5 text-white/35" />
                        </div>

                        <h3 className="font-editorial text-xl sm:text-2xl text-white mb-2 group-hover:text-[#FF5A1F] transition-colors leading-snug">
                          {project.title}
                        </h3>

                        <p className="text-sm leading-relaxed text-[#B5B5BC] line-clamp-3 mb-4">
                          {project.description}
                        </p>
                      </button>
                    </div>

                    <div className="space-y-4 pt-3 border-t border-white/10">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-[#D0D0D6]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => openProjectModal(project)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5A1F]/50 bg-[#FF5A1F]/12 px-4 py-2 font-sans text-xs font-bold uppercase tracking-wider text-[#FF5A1F] transition-colors hover:bg-[#FF5A1F] hover:text-[#0A0A0A]"
                        >
                          <span>View Details</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>

                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-2 font-sans text-xs font-semibold text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                          >
                            <span>Live Preview</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Rich Project Detail Modal */}
      <ProjectModal
        projects={projects}
        activeIndex={modalIndex}
        onClose={() => setModalIndex(null)}
        onChangeIndex={setModalIndex}
      />
    </section>
  );
}
