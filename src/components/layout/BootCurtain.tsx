import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { UIStrings } from '../../i18n/translations';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { RingsMark } from '../ui/RingsMark';

interface BootCurtainProps {
  strings: UIStrings['boot'];
  onDone: () => void;
}

export function BootCurtain({ strings, onDone }: BootCurtainProps) {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!reducedMotion);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      onDone();
      return;
    }

    const start = performance.now();
    const duration = 900;
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 2.5);
      const next = Math.round(eased * 100);
      setCount(next);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          onDone();
        }, 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, onDone]);

  const handleSkip = () => {
    setVisible(false);
    onDone();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0A0A0A] p-6 sm:p-10 border-b border-[#FF5A1F]/40"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <RingsMark size={30} />
              <span className="font-mono text-xs tracking-[0.2em] text-[#A1A1A1] uppercase">
                {strings.label}
              </span>
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="rounded-full border border-white/20 px-4 py-1.5 font-mono text-xs text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
            >
              {strings.skip}
            </button>
          </div>

          <div className="flex items-end justify-between gap-4">
            <p className="font-mono text-xs text-[#A1A1A1] hidden sm:block">
              BALYA MALKAN // XII PPLG 1 SMKN 1 PURWOKERTO
            </p>
            <div
              className="font-editorial text-[26vw] sm:text-[18vw] leading-none text-[#FF5A1F] tabular-nums ml-auto"
              aria-label={`${count}%`}
            >
              {String(count).padStart(2, '0')}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
