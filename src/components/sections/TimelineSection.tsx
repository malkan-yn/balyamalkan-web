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
    <section id="timeline" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-8">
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

        {/* Horizontal Glassmorphic Timeline Track */}
        <div
          ref={scrollRef}
          data-cursor="drag"
          className="relative flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:thin]"
        >
          {timelineAchievements.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.06, 0.24) }}
              className="glass-panel glass-card-hover group relative w-[290px] sm:w-[340px] shrink-0 snap-start rounded-3xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="font-editorial text-4xl text-[#FF5A1F]">
                    {item.year}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white">
                    <StarSpark size={10} />
                    {item.type}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white leading-snug mb-2 group-hover:text-[#FF5A1F] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A1A1A1] leading-relaxed">
                  {item.subtitle}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[11px] text-white/45 uppercase">
                <span>MILESTONE // 0{idx + 1}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A1F]/60 group-hover:bg-[#FF5A1F] transition-colors" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
