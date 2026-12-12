import { useEffect, useRef, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { profile } from '../../data/profile';
import type { UIStrings } from '../../i18n/translations';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { MagneticButton } from '../ui/MagneticButton';
import { SplitText } from '../ui/SplitText';
import { RingsMark, StarSpark } from '../ui/RingsMark';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  strings: UIStrings['hero'];
}

export function HeroSection({ strings }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cutoutWrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !cutoutWrapRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(cutoutWrapRef.current, {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseTilt({ x: nx * -16, y: ny * -10 });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouseTilt({ x: 0, y: 0 })}
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-8 sm:pt-28 sm:pb-10 overflow-hidden"
    >
      {/* Top Meta Bar */}
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 z-30">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#111111]/90 px-4 py-2 font-mono text-[11px] sm:text-xs uppercase tracking-wider text-white">
          <span className="h-2 w-2 rounded-full bg-[#FF5A1F]" />
          <span>{profile.chipLabel}</span>
        </div>

        <div className="hidden sm:flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#A1A1A1]">
          <StarSpark size={14} />
          <span>{profile.domain}</span>
        </div>
      </div>

      {/* Centered Layered Stage: Orange Glow (z-0) -> Giant Text (z-10) -> Real Cutout Photo (z-20) */}
      <div className="relative mx-auto max-w-7xl w-full px-4 sm:px-6 my-auto flex flex-col items-center justify-center pt-5 sm:pt-3">
        <div className="relative w-full flex flex-col items-center justify-center min-h-[310px] sm:min-h-[400px] lg:min-h-[430px]">
          {/* z-0: Subtle Orange Radial Aura + Ring Motif */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center z-0"
          >
            <div
              className="h-[240px] w-[240px] sm:h-[360px] sm:w-[360px] rounded-full blur-[105px]"
              style={{ background: 'rgba(255, 90, 31, 0.34)' }}
            />
            <div className="absolute h-[210px] w-[210px] sm:h-[320px] sm:w-[320px] rounded-full border border-[#FF5A1F]/35" />
            <div className="absolute h-[265px] w-[265px] sm:h-[390px] sm:w-[390px] rounded-full border border-white/10" />
          </div>

          {/* z-10: Giant Editorial Typography BEHIND the cutout photo */}
          <div className="relative z-10 w-full text-center select-none pointer-events-none mt-2 sm:mt-0">
            <h1 className="font-editorial text-[12.5vw] sm:text-[9.5vw] lg:text-[7.6rem] leading-[0.88] tracking-[-0.03em] uppercase">
              <span className="sr-only">Balya Malkan - </span>
              <span className="block text-white">
                <SplitText text="SOFTWARE" immediate />
              </span>
              <span className="block mt-1 sm:mt-2">
                <span className="text-[#FF5A1F]">
                  <SplitText text="&" immediate delay={0.14} />
                </span>{' '}
                <span className="text-stroke-white">
                  <SplitText text="GAME DEV" immediate delay={0.2} />
                </span>
              </span>
            </h1>
          </div>

          {/* z-20: Real Transparent PNG Cutout layered IN FRONT of the giant text */}
          <div
            ref={cutoutWrapRef}
            data-cursor="view"
            className="relative z-20 -mt-[19vw] sm:-mt-[13vw] lg:-mt-[150px] w-[215px] sm:w-[270px] lg:w-[295px]"
          >
            <div
              style={{
                transform: reducedMotion
                  ? undefined
                  : `translate3d(${mouseTilt.x.toFixed(1)}px, ${mouseTilt.y.toFixed(1)}px, 0)`,
                transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <img
                src="/images/hero-cutout.png"
                alt="Balya Malkan — Software & Game Developer"
                fetchPriority="high"
                decoding="async"
                className="w-full h-auto object-contain select-none drop-shadow-[0_24px_45px_rgba(0,0,0,0.85)]"
              />
            </div>

            {/* Smooth fade into #0A0A0A base so bottom leg edge melts cleanly */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/65 to-transparent"
            />
          </div>
        </div>

        {/* z-30: Name + Summary + CTAs */}
        <div className="relative z-30 mt-2 w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pt-4 border-t border-white/10">
          <div className="lg:col-span-7 space-y-2.5 text-center lg:text-left">
            <div className="inline-flex items-center gap-3">
              <RingsMark size={24} />
              <span className="font-editorial text-2xl sm:text-4xl text-white">
                {profile.name}
              </span>
            </div>
            <p className="text-sm sm:text-base text-[#A1A1A1] max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {profile.heroSummary}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap items-center justify-center lg:justify-end gap-3.5">
            <MagneticButton
              href={profile.showProjects ? '#projects' : '#certificates'}
              variant="orange"
            >
              {strings.ctaPortfolio}
            </MagneticButton>
            <MagneticButton href="#contact" variant="outline">
              {strings.ctaContact}
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 pt-6 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-[#A1A1A1] z-30">
        <span>PURWOKERTO, JAWA TENGAH</span>
        <a
          href="#about"
          className="inline-flex items-center gap-2 hover:text-[#FF5A1F] transition-colors"
        >
          <span>Gulir ke Bawah</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#FF5A1F] animate-bounce" />
        </a>
      </div>
    </section>
  );
}
