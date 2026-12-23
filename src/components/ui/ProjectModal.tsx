import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Layers,
  Target,
  UserCheck,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../../types';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ProjectModalProps {
  projects: ProjectItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function ProjectModal({
  projects,
  activeIndex,
  onClose,
  onChangeIndex,
}: ProjectModalProps) {
  const reducedMotion = useReducedMotion();
  const [shotIdx, setShotIdx] = useState(0);

  const isOpen = activeIndex !== null && projects[activeIndex] !== undefined;
  const project = isOpen ? projects[activeIndex] : null;

  useEffect(() => {
    setShotIdx(0);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + projects.length) % projects.length);
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % projects.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, projects.length, onClose, onChangeIndex]);

  const currentShot = project
    ? project.screenshots[shotIdx] ?? project.screenshots[0]
    : null;

  const goPrev = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex - 1 + projects.length) % projects.length);
  };

  const goNext = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex + 1) % projects.length);
  };

  return (
    <AnimatePresence>
      {isOpen && project && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Detail project ${project.title}`}
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[115] flex items-center justify-center bg-[#0A0A0A]/92 backdrop-blur-xl p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            key={project.id}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative w-full max-w-6xl rounded-3xl overflow-hidden my-auto"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#FF5A1F]/70 to-transparent"
            />

            {/* Header Strip */}
            <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-white/10">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[#A1A1A1]">
                <span className="text-[#FF5A1F] font-bold">{project.indexLabel}</span>
                <span>/</span>
                <span>{String(projects.length).padStart(2, '0')}</span>
                <span className="hidden sm:inline text-white/25">&bull;</span>
                <span className="hidden sm:inline text-white truncate max-w-[320px]">
                  {project.contextBadge}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {projects.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Project sebelumnya"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Project berikutnya"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup detail project"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-[#0A0A0A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left: Device Mockup + Multi-Screenshot Switcher */}
              <div className="lg:col-span-6 bg-[#0D0D10]/90 p-5 sm:p-7 flex flex-col justify-between gap-4 border-b lg:border-b-0 lg:border-r border-white/10">
                <div className="rounded-2xl border border-white/15 bg-[#131317] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                  {/* Mockup Window Chrome */}
                  <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-white/10 bg-[#19191E]">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FF5A1F]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    </div>
                    <span className="font-mono text-[10px] text-[#A1A1A1] truncate">
                      {project.mockupLabel}
                    </span>
                    <span className="font-mono text-[10px] text-[#FF5A1F]">{project.year}</span>
                  </div>

                  {/* Screenshot Canvas */}
                  {currentShot && (
                    <div className="relative aspect-[16/10] bg-[#0A0A0A] overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={currentShot.src}
                          src={currentShot.src}
                          alt={currentShot.alt}
                          loading="lazy"
                          decoding="async"
                          initial={reducedMotion ? false : { opacity: 0.25, scale: 1.02 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={reducedMotion ? undefined : { opacity: 0.25 }}
                          transition={{ duration: 0.24 }}
                          className="h-full w-full object-cover"
                        />
                      </AnimatePresence>
                    </div>
                  )}
                </div>

                {/* Screenshot Selector Tabs */}
                {project.screenshots.length > 1 && (
                  <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pilih tangkapan layar aplikasi">
                    {project.screenshots.map((shot, idx) => {
                      const active = idx === shotIdx;
                      return (
                        <button
                          key={shot.src}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setShotIdx(idx)}
                          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-sans text-xs font-semibold transition-all ${
                            active
                              ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#0A0A0A]'
                              : 'border-white/15 bg-white/[0.04] text-[#A1A1A1] hover:border-white/30 hover:text-white'
                          }`}
                        >
                          <Layers className="h-3.5 w-3.5" />
                          <span>{shot.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Role & Contribution Card */}
                <div className="rounded-2xl border border-[#FF5A1F]/30 bg-[#FF5A1F]/8 p-4">
                  <div className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-wider text-[#FF5A1F] mb-1.5">
                    <UserCheck className="h-4 w-4 shrink-0" />
                    <span>Peran &amp; Kontribusi Saya</span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-white/90">
                    {project.roleContribution}
                  </p>
                </div>
              </div>

              {/* Right: Engineering Specs */}
              <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2.5">
                      <span className="rounded-full bg-[#FF5A1F] px-3 py-1 font-sans text-[11px] font-extrabold uppercase tracking-wider text-[#0A0A0A]">
                        {project.category}
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#A1A1A1]">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="font-editorial text-2xl sm:text-4xl text-white leading-tight">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#B5B5BC]">
                      {project.description}
                    </p>
                  </div>

                  {/* Tujuan Project */}
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-wider text-[#FF5A1F] mb-1.5">
                      <Target className="h-4 w-4 shrink-0" />
                      <span>Tujuan Project</span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#D0D0D6]">
                      {project.goal}
                    </p>
                  </div>

                  {/* Fitur Utama */}
                  <div>
                    <div className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-wider text-white mb-2.5">
                      <Code2 className="h-4 w-4 text-[#FF5A1F]" />
                      <span>Fitur Utama</span>
                    </div>
                    <ul className="space-y-2">
                      {project.features.map((feat, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D0D0D6] leading-relaxed"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#FF5A1F] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-[#A1A1A1] mb-2">
                      Teknologi yang Digunakan
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-white"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2.5">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#FF5A1F] px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-wider text-[#0A0A0A] transition-colors hover:bg-[#FF6B00]"
                      >
                        <span>Live Preview</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                      >
                        <span>Repository</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1A1]">
                    Tombol ← / → berpindah project &bull; Esc tutup
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
