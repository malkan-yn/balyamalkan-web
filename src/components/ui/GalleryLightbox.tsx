import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../../types';
import type { UIStrings } from '../../i18n/translations';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  strings: UIStrings['gallery'];
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
  strings,
}: GalleryLightboxProps) {
  const reducedMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const currentItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    setImageLoaded(false);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  const goPrev = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  };

  const goNext = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex + 1) % items.length);
  };

  return (
    <AnimatePresence>
      {isOpen && currentItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.caption}
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const diff = endX - touchStartX.current;
            if (diff > 45) goPrev();
            if (diff < -45) goNext();
            touchStartX.current = null;
          }}
          className="fixed inset-0 z-[110] flex flex-col justify-between bg-[#0A0A0A]/95 backdrop-blur-xl p-4 sm:p-8"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between gap-4"
          >
            <div className="font-mono text-xs uppercase tracking-widest text-[#A1A1A1]">
              <span className="text-[#FF5A1F] font-bold">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>{' '}
              / {String(items.length).padStart(2, '0')} &bull; {currentItem.org.toUpperCase()}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={strings.close}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#111111] text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Image Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative mx-auto my-auto flex w-full max-w-5xl items-center justify-center gap-3 sm:gap-6"
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label={strings.prev}
              className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#111111] text-white transition-colors hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-[#0A0A0A]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={currentItem.id}
              initial={reducedMotion ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full overflow-hidden rounded-3xl border border-white/15 bg-[#161616]"
            >
              {!imageLoaded && (
                <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#161616] to-[#FF5A1F]/15" />
              )}
              <img
                src={currentItem.src}
                alt={currentItem.caption}
                onLoad={() => setImageLoaded(true)}
                className="max-h-[68vh] w-full object-contain mx-auto"
              />
            </motion.div>

            <button
              type="button"
              onClick={goNext}
              aria-label={strings.next}
              className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#111111] text-white transition-colors hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-[#0A0A0A]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Caption + Mobile Controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto w-full max-w-4xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t border-white/10"
          >
            <div>
              <p className="text-sm sm:text-base font-semibold text-white">
                {currentItem.caption}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-[#FF5A1F]">
                <Calendar className="h-3.5 w-3.5" />
                {currentItem.date}
              </p>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span className="font-mono text-[11px] text-[#A1A1A1]">
                {strings.keyboardHint}
              </span>
              <div className="flex sm:hidden gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={strings.prev}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#111111] text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={strings.next}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#111111] text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
