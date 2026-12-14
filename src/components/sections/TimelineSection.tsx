import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { timelineAchievements } from '../../data/testimonials';
import type { UIStrings } from '../../i18n/translations';
import { SectionHeader } from '../ui/SectionHeader';
import { StarSpark } from '../ui/RingsMark';

interface TimelineSectionProps {
  strings: UIStrings['timeline'];
}

export function TimelineSection({ strings }: TimelineSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const nudge = (dir: -1 | 1) => {
    scrollRef.current?.scrollBy({ left: dir * 350, behavior: 'smooth' });
  };

  return (
    <section id="timeline" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
          <SectionHeader
            eyebrow={strings.eyebrow}
            title={strings.title}
            subtitle={strings.subtitle}
          />

          <div className="flex items-center gap-2 sm:mb-14">
            <button
              type="button"
              onClick={() => nudge(-1)}
              aria-label="Geser linimasa ke kiri"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => nudge(1)}
              aria-label="Geser linimasa ke kanan"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Connected Horizontal Glass Timeline Rail */}
        <div
          ref={scrollRef}
          data-cursor="drag"
          className="relative flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:thin]"
        >
          {timelineAchievements.map((item, idx) => (
            <div key={item.id} className="w-[295px] sm:w-[345px] shrink-0 snap-start">
              {/* Milestone Node + Connecting Rail */}
              <div className="flex items-center gap-2 mb-4 px-1">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#FF5A1F]/70 bg-[#FF5A1F]/15 shadow-[0_0_14px_rgba(255,90,31,0.4)]">
                  <span className="h-2 w-2 rounded-full bg-[#FF5A1F]" />
                </span>
                <span className="font-mono text-[11px] font-bold tracking-widest text-[#FF5A1F]">
                  {item.year}
                </span>
                <div className="h-px flex-1 bg-gradient-to-r from-[#FF5A1F]/60 via-white/15 to-transparent" />
              </div>

              <motion.article
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.06, 0.24) }}
                className="glass-panel glass-card-hover group relative overflow-hidden rounded-3xl p-6 min-h-[235px] flex flex-col justify-between"
              >
                {/* Oversized Faded Watermark Year */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -bottom-3 right-3 font-editorial text-7xl text-white/[0.035] group-hover:text-[#FF5A1F]/[0.08] transition-colors"
                >
                  {item.year}
                </span>

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5A1F]/35 bg-[#FF5A1F]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#FF5A1F]">
                      <StarSpark size={10} />
                      {item.type}
                    </span>
                    <span className="font-mono text-[11px] text-white/35">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white leading-snug mb-2 group-hover:text-[#FF5A1F] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#B5B5B5] leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>

                <div className="relative z-10 mt-6 pt-3 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-[#A1A1A1] uppercase tracking-widest">
                  <span>BALYA MALKAN // {item.year}</span>
                </div>
              </motion.article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
