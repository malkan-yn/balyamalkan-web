import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { UIStrings } from '../../i18n/translations';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { RingsMark } from '../ui/RingsMark';

interface BootCurtainProps {
  strings: UIStrings['boot'];
  onStartReveal?: () => void;
  onDone: () => void;
}

export function BootCurtain({ strings, onStartReveal, onDone }: BootCurtainProps) {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!reducedMotion);
  const [progress, setProgress] = useState(0);
  const completedRef = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      onStartReveal?.();
      onDone();
      return;
    }

    let cancelled = false;
    let rafId = 0;
    const startedAt = performance.now();
    const minDuration = 1050;
    const hardTimeout = 1500;
    let assetsReady = false;

    const preloadHeroAsset = new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = () => {
        if (typeof img.decode === 'function') {
          img.decode().catch(() => undefined).finally(resolve);
        } else {
          resolve();
        }
      };
      img.onerror = () => resolve();
      img.src = '/images/hero-cutout.png';
    });

    const fontsReady =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    Promise.all([preloadHeroAsset, fontsReady]).then(() => {
      assetsReady = true;
    });

    const finishTimer = window.setTimeout(() => {
      assetsReady = true;
    }, hardTimeout);

    const tick = (now: number) => {
      if (cancelled || completedRef.current) return;
      const elapsed = now - startedAt;
      const minRatio = Math.min(1, elapsed / minDuration);

      if (assetsReady && elapsed >= minDuration) {
        setProgress(100);
        completedRef.current = true;
        window.setTimeout(() => {
          if (!cancelled) {
            onStartReveal?.();
            setVisible(false);
            window.setTimeout(onDone, 620);
          }
        }, 140);
        return;
      }

      const easedTarget = assetsReady
        ? Math.min(98, Math.round(minRatio * 98))
        : Math.min(92, Math.round((1 - Math.pow(1 - minRatio * 0.92, 2)) * 92));

      setProgress((prev) => (easedTarget > prev ? easedTarget : prev));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(finishTimer);
    };
  }, [reducedMotion, onStartReveal, onDone]);

  const handleSkip = () => {
    completedRef.current = true;
    onStartReveal?.();
    setVisible(false);
    onDone();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            opacity: 0.96,
            transition: { duration: 0.68, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0A0A0A] p-6 sm:p-10 border-b border-[#FF5A1F]/45 overflow-hidden"
        >
          {/* Ambient radial aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <motion.div
              animate={{ scale: [0.95, 1.1, 1], opacity: [0.24, 0.4, 0.28] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="h-[360px] w-[360px] sm:h-[460px] sm:w-[460px] rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(255, 90, 31, 0.36) 0%, rgba(255, 90, 31, 0.1) 45%, transparent 72%)',
              }}
            />
          </div>

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#FF5A1F] animate-pulse" />
              <span className="font-mono text-[11px] sm:text-xs tracking-[0.2em] text-[#A1A1A1] uppercase">
                {strings.label}
              </span>
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 font-mono text-xs text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
            >
              {strings.skip}
            </button>
          </div>

          {/* Centered BM Emblem + BALYA MALKAN + Orange Progress Indicator */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 my-auto mx-auto flex flex-col items-center text-center max-w-md w-full"
          >
            <div className="relative flex items-center justify-center mb-6">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute h-28 w-28 sm:h-32 sm:w-32 rounded-full border border-dashed border-[#FF5A1F]/45"
              />
              <div className="flex h-22 w-22 sm:h-24 sm:w-24 items-center justify-center rounded-3xl border border-white/15 bg-[#121214]/90 backdrop-blur-xl shadow-[0_0_45px_rgba(255,90,31,0.22)]">
                <div className="flex flex-col items-center">
                  <RingsMark size={28} />
                  <span className="font-editorial text-2xl tracking-wider text-white mt-1">
                    BM
                  </span>
                </div>
              </div>
            </div>

            <h2 className="font-editorial text-3xl sm:text-5xl tracking-[0.06em] text-white uppercase">
              BALYA MALKAN
            </h2>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.24em] text-[#A1A1A1]">
              SOFTWARE &amp; GAME DEVELOPER
            </p>

            {/* Orange Progress Indicator */}
            <div className="mt-7 w-full max-w-[270px] space-y-2.5">
              <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#FF8A3D] shadow-[0_0_14px_rgba(255,90,31,0.85)]"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.14, ease: 'easeOut' }}
                />
              </div>
              <div className="flex items-center justify-between font-mono text-[11px] text-[#A1A1A1]">
                <span>MENYIAPKAN PORTOFOLIO</span>
                <span className="text-[#FF5A1F] font-bold tabular-nums">{progress}%</span>
              </div>
            </div>
          </motion.div>

          {/* Bottom Signature */}
          <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1A1]">
            <span>XII PPLG 1 &middot; SMKN 1 PURWOKERTO</span>
            <span className="hidden sm:inline text-[#FF5A1F]">BALYAMALKAN.MY.ID</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
