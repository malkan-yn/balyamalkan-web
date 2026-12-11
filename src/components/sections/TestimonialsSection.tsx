import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '../../data/testimonials';
import type { UIStrings } from '../../i18n/translations';
import { SectionHeader } from '../ui/SectionHeader';

interface TestimonialsSectionProps {
  strings: UIStrings['testimonials'];
}

export function TestimonialsSection({ strings }: TestimonialsSectionProps) {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  return (
    <section id="testimonials" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-8">
          <SectionHeader eyebrow={strings.eyebrow} title={strings.title} />

          <div className="flex items-center gap-2 sm:mb-14">
            <button
              type="button"
              onClick={prev}
              aria-label={strings.prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#111111] text-white hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={strings.next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#111111] text-white hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/12 bg-[#111111] p-6 sm:p-12">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <Quote className="h-8 w-8 text-[#FF5A1F]" />
            {current.isPlaceholder && (
              <span className="rounded-full border border-[#FF5A1F]/40 bg-[#FF5A1F]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#FF5A1F]">
                {strings.placeholderTag}
              </span>
            )}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <blockquote className="text-xl sm:text-3xl font-semibold text-white leading-snug max-w-4xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                <div>
                  <p className="font-bold text-white">{current.name}</p>
                  <p className="font-mono text-xs text-[#A1A1A1] mt-0.5">{current.role}</p>
                </div>

                <div className="flex items-center gap-2" role="tablist" aria-label="Pilih testimoni">
                  {testimonials.map((t, i) => (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={i === index}
                      aria-label={`Testimoni ${i + 1}`}
                      onClick={() => setIndex(i)}
                      className={`h-2.5 rounded-full transition-all ${
                        i === index ? 'w-8 bg-[#FF5A1F]' : 'w-2.5 bg-white/25 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
