import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { profile } from '../../data/profile';
import type { UIStrings } from '../../i18n/translations';
import { RingsMark } from '../ui/RingsMark';

interface FooterProps {
  strings: UIStrings['footer'];
}

function BasketballMiniGame({ strings }: { strings: UIStrings['footer'] }) {
  const [marker, setMarker] = useState(50);
  const [score, setScore] = useState(0);
  const [lastResult, setLastResult] = useState<string>('');

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();

    const loop = (now: number) => {
      const t = (now - start) / 480;
      const pct = 50 + Math.sin(t) * 46;
      setMarker(pct);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleShoot = () => {
    if (marker >= 38 && marker <= 62) {
      setScore((s) => s + 2);
      setLastResult('SWISH! +2 PTS');
    } else {
      setLastResult('MELESET — COBA LAGI');
    }
  };

  return (
    <div
      data-cursor="basket"
      className="mb-8 rounded-3xl border border-[#FF5A1F]/40 bg-[#111111] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <p className="font-mono text-xs uppercase tracking-widest text-[#FF5A1F]">
          {strings.hoopTitle}
        </p>
        <p className="font-mono text-sm font-bold text-white">
          {strings.hoopScore}: <span className="text-[#FF5A1F]">{score}</span>
        </p>
      </div>

      <p className="text-xs text-[#A1A1A1] mb-4">{strings.hoopHint}</p>

      {/* Timing Meter */}
      <div className="relative h-6 w-full rounded-full bg-[#161616] border border-white/15 overflow-hidden mb-4">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-[38%] w-[24%] bg-[#FF5A1F]/25 border-x border-[#FF5A1F]"
        />
        <div
          aria-hidden="true"
          className="absolute top-1 bottom-1 w-3 -ml-1.5 rounded-full bg-[#FF5A1F]"
          style={{ left: `${marker}%` }}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleShoot}
          className="rounded-full bg-[#FF5A1F] px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#0A0A0A] hover:bg-[#FF6B00]"
        >
          {strings.hoopThrow}
        </button>
        {lastResult && (
          <span className="font-mono text-xs font-bold text-white">{lastResult}</span>
        )}
      </div>
    </div>
  );
}

export function Footer({ strings }: FooterProps) {
  const year = new Date().getFullYear();
  const [showGame, setShowGame] = useState(false);

  return (
    <footer className="border-t border-white/12 py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {showGame && <BasketballMiniGame strings={strings} />}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <RingsMark size={26} />
            <div>
              <p className="font-mono text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
                {profile.name} &bull; {profile.domain}
              </p>
              <p className="font-mono text-xs text-[#A1A1A1]">
                &copy; {year} &bull; {strings.builtIn}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setShowGame((prev) => !prev)}
              className="rounded-full border border-white/15 bg-[#111111] px-4 py-2 font-mono text-xs text-[#A1A1A1] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
            >
              {showGame ? strings.hoopClose : strings.hoopButton}
            </button>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A1F] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#0A0A0A] hover:bg-[#FF6B00]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              {strings.backToTop}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
