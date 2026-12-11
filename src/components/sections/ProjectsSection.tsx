import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { projects } from '../../data/projects';
import type { UIStrings } from '../../i18n/translations';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

interface ProjectsSectionProps {
  strings: UIStrings['projects'];
}

export function ProjectsSection({ strings }: ProjectsSectionProps) {
  const categories = useMemo(
    () => Array.from(new Set(projects.map((p) => p.category))),
    []
  );
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const filtered = useMemo(() => {
    if (activeCategory === 'ALL') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <SectionHeader
            eyebrow={strings.eyebrow}
            title={strings.title}
            subtitle={strings.subtitle}
          />

          <div className="flex flex-wrap gap-2 lg:mb-14" role="tablist" aria-label="Filter kategori proyek">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'ALL'}
              onClick={() => setActiveCategory('ALL')}
              className={`rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                activeCategory === 'ALL'
                  ? 'bg-[#FF5A1F] border-[#FF5A1F] text-[#0A0A0A] font-bold'
                  : 'bg-[#111111] border-white/15 text-[#A1A1A1] hover:text-white'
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
                  className={`rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                    active
                      ? 'bg-[#FF5A1F] border-[#FF5A1F] text-[#0A0A0A] font-bold'
                      : 'bg-[#111111] border-white/15 text-[#A1A1A1] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <TiltCard
                cursorMode="view"
                className="group h-full rounded-3xl border border-white/12 bg-[#111111] p-5 flex flex-col justify-between transition-colors hover:border-[#FF5A1F]"
              >
                <div>
                  <div className="relative overflow-hidden rounded-2xl aspect-[16/9.5] mb-5 border border-white/10 bg-[#161616]">
                    <img
                      src={project.previewImage}
                      alt={project.previewAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="rounded-full bg-[#FF5A1F] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0A0A0A]">
                        {project.category}
                      </span>
                      <span className="rounded-full bg-[#0A0A0A]/85 border border-white/15 px-3 py-1 font-mono text-[10px] text-white">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  <div className="font-mono text-xs text-[#FF5A1F] mb-1">
                    PROYEK // {project.indexLabel}
                  </div>
                  <h3 className="font-editorial text-xl sm:text-2xl text-white mb-2.5 group-hover:text-[#FF5A1F] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A1A1A1] mb-4">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4 pt-3 border-t border-white/10">
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/12 bg-[#161616] px-3 py-1 font-mono text-[11px] text-[#A1A1A1]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 font-mono text-xs font-semibold text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>{strings.sourceCode}</span>
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A1F] px-4 py-2 font-mono text-xs font-bold text-[#0A0A0A] transition-colors hover:bg-[#FF6B00]"
                      >
                        <span>{strings.liveDemo}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </TiltCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
