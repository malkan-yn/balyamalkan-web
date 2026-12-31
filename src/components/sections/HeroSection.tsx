import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { profile } from '../../data/profile';
import type { UIStrings } from '../../i18n/translations';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { MagneticButton } from '../ui/MagneticButton';
import { RingsMark, StarSpark } from '../ui/RingsMark';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  strings: UIStrings['hero'];
  ready?: boolean;
}

export function HeroSection({ strings, ready = true }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const auraWrapRef = useRef<HTMLDivElement>(null);
  const textWrapRef = useRef<HTMLDivElement>(null);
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

      if (textWrapRef.current) {
        gsap.to(textWrapRef.current, {
          yPercent: -3,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (auraWrapRef.current) {
        gsap.to(auraWrapRef.current, {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reducedMotion || !sectionRef.current) return;
    if (window.visualViewport && window.visualViewport.scale > 1.05) return;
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
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: -12 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-7xl w-full px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 z-30"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#111111]/90 backdrop-blur-md px-4 py-2 font-mono text-[11px] sm:text-xs uppercase tracking-wider text-white">
          <span className="h-2 w-2 rounded-full bg-[#FF5A1F]" />
          <span>{profile.chipLabel}</span>
        </div>

        <div className="hidden sm:flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#A1A1A1]">
          <StarSpark size={14} />
          <span>{profile.domain}</span>
        </div>
      </motion.div>

      {/* Centered Layered Stage: Orange Glow (z-0) -> Giant Text (z-10) -> Real Cutout Photo (z-20) */}
      <div className="relative mx-auto max-w-7xl w-full px-4 sm:px-6 my-auto flex flex-col items-center justify-center pt-5 sm:pt-3">
        <div className="relative w-full flex flex-col items-center justify-center min-h-[310px] sm:min-h-[400px] lg:min-h-[430px]">
          {/* z-0: Subtle Orange Radial Aura + Slow Rotating Concentric Rings + Light Parallax */}
          <div
            ref={auraWrapRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center z-0"
            style={{
              transform: reducedMotion
                ? undefined
                : `translate3d(${(mouseTilt.x * -0.45).toFixed(1)}px, ${(mouseTilt.y * -0.45).toFixed(1)}px, 0)`,
              transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* Drifting / Breathing Orange Ambient Glow (radial gradient avoids heavy filter blur during zoom) */}
            <motion.div
              animate={
                reducedMotion
                  ? undefined
                  : {
                      scale: [1, 1.09, 0.96, 1],
                      x: [-8, 12, -5, -8],
                      y: [-6, 10, -4, -6],
                      opacity: [0.85, 1, 0.82, 0.85],
                    }
              }
              transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
              className="h-[340px] w-[340px] sm:h-[500px] sm:w-[500px] rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(255, 90, 31, 0.34) 0%, rgba(255, 90, 31, 0.12) 45%, transparent 72%)',
              }}
            />

            {/* Inner Orange Circle — Very Slow Rotation */}
            <motion.div
              animate={reducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              className="absolute h-[210px] w-[210px] sm:h-[320px] sm:w-[320px] rounded-full border border-[#FF5A1F]/40"
            >
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-[#FF5A1F] shadow-[0_0_12px_#FF5A1F]" />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-[#FF5A1F]/65" />
            </motion.div>

            {/* Outer Concentric Circle — Very Slow Reverse Rotation */}
            <motion.div
              animate={reducedMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 76, repeat: Infinity, ease: 'linear' }}
              className="absolute h-[265px] w-[265px] sm:h-[390px] sm:w-[390px] rounded-full border border-dashed border-white/15"
            >
              <span className="absolute top-1/2 -right-1 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-[#FF5A1F]/60" />
            </motion.div>
          </div>

          {/* z-10: Giant Editorial Typography BEHIND the cutout photo */}
          <div
            ref={textWrapRef}
            className="relative z-10 w-full text-center select-none pointer-events-none mt-2 sm:mt-0"
          >
            <h1 className="font-editorial text-[12.5vw] sm:text-[9.5vw] lg:text-[7.6rem] leading-[0.88] tracking-[-0.03em] uppercase">
              <span className="sr-only">Balya Malkan - </span>
              <span aria-label="SOFTWARE" className="block text-white">
                {reducedMotion ? (
                  'SOFTWARE'
                ) : (
                  <span className="inline-flex justify-center">
                    {Array.from('SOFTWARE').map((char, idx) => (
                      <span key={idx} aria-hidden="true" className="inline-block overflow-hidden">
                        <motion.span
                          initial={{ y: '112%', opacity: 0, filter: 'blur(8px)' }}
                          animate={
                            ready
                              ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                              : { y: '112%', opacity: 0, filter: 'blur(8px)' }
                          }
                          transition={{
                            duration: 0.65,
                            delay: 0.06 + idx * 0.045,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{ animationDelay: `${idx * 140}ms` }}
                          className="inline-block hero-software-char"
                        >
                          {char}
                        </motion.span>
                      </span>
                    ))}
                  </span>
                )}
              </span>

              <motion.span
                initial={
                  reducedMotion
                    ? false
                    : { clipPath: 'inset(0 100% 0 0)', opacity: 0.25 }
                }
                animate={
                  ready
                    ? { clipPath: 'inset(0 0% 0 0)', opacity: 1 }
                    : { clipPath: 'inset(0 100% 0 0)', opacity: 0.25 }
                }
                transition={{
                  duration: 0.9,
                  delay: 0.26,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block mt-1 sm:mt-2"
              >
                <motion.span
                  animate={
                    reducedMotion
                      ? undefined
                      : {
                          textShadow: [
                            '0 0 0px rgba(255,90,31,0)',
                            '0 0 26px rgba(255,90,31,0.75)',
                            '0 0 0px rgba(255,90,31,0)',
                          ],
                          scale: [1, 1.04, 1],
                        }
                  }
                  transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-block text-[#FF5A1F]"
                >
                  &amp;
                </motion.span>{' '}
                <span className={reducedMotion ? 'text-stroke-white' : 'hero-gamedev-stroke'}>
                  GAME DEV
                </span>
              </motion.span>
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
              <motion.div
                initial={
                  reducedMotion
                    ? false
                    : {
                        clipPath: 'inset(100% 0% 0% 0%)',
                        opacity: 0.2,
                        scale: 1.05,
                      }
                }
                animate={
                  ready
                    ? {
                        clipPath: 'inset(0% 0% 0% 0%)',
                        opacity: 1,
                        scale: 1,
                      }
                    : {
                        clipPath: 'inset(100% 0% 0% 0%)',
                        opacity: 0.2,
                        scale: 1.05,
                      }
                }
                transition={{
                  duration: 0.95,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <img
                  src="/images/hero-cutout.png"
                  alt="Balya Malkan — Software & Game Developer"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-auto object-contain select-none drop-shadow-[0_24px_45px_rgba(0,0,0,0.85)]"
                />
              </motion.div>
            </div>

            {/* Smooth fade into #0A0A0A base so bottom leg edge melts cleanly */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/65 to-transparent"
            />
          </div>
        </div>

        {/* z-30: Name + Summary + CTAs */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 1, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 1, y: 12 }}
          transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-30 mt-2 w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pt-4 border-t border-white/10"
        >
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
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 10 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.5, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-7xl w-full px-4 sm:px-6 pt-6 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-[#A1A1A1] z-30"
      >
        <span>PURWOKERTO, JAWA TENGAH</span>
        <a
          href="#about"
          className="inline-flex items-center gap-2 hover:text-[#FF5A1F] transition-colors"
        >
          <span>Gulir ke Bawah</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#FF5A1F] animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}
