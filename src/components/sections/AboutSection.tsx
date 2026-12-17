import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { Award, Code2, Gamepad2, MapPin, Mountain, Sparkles, Users } from 'lucide-react';
import { profile } from '../../data/profile';
import { certificates } from '../../data/certificates';
import { projects } from '../../data/projects';
import type { UIStrings } from '../../i18n/translations';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { TiltCard } from '../ui/TiltCard';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface AboutSectionProps {
  strings: UIStrings['about'];
}

const tabIcons: Record<string, typeof Code2> = {
  bio: Code2,
  'game-expo': Gamepad2,
  org: Users,
  hiking: Mountain,
};

export function AboutSection({ strings }: AboutSectionProps) {
  const reducedMotion = useReducedMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.05 });
  const [activeTabId, setActiveTabId] = useState(profile.aboutTabs[0].id);
  const activeTab =
    profile.aboutTabs.find((tab) => tab.id === activeTabId) ?? profile.aboutTabs[0];

  const stats = [
    {
      id: 'certs',
      label: strings.certsLabel,
      value: certificates.length,
      suffix: '',
      icon: Award,
    },
    ...(profile.showProjects
      ? [
          {
            id: 'projects',
            label: strings.projectsLabel,
            value: projects.length,
            suffix: '',
            icon: Code2,
          },
        ]
      : []),
    {
      id: 'orgs',
      label: profile.extraStats[0]?.label ?? 'Organisasi Aktif',
      value: profile.extraStats[0]?.value ?? 3,
      suffix: profile.extraStats[0]?.suffix ?? '',
      icon: Users,
    },
    {
      id: 'mdpl',
      label: profile.extraStats[1]?.label ?? 'Puncak Sindoro',
      value: profile.extraStats[1]?.value ?? 3153,
      suffix: profile.extraStats[1]?.suffix ?? ' MDPL',
      icon: Mountain,
    },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Interactive Glass Portrait Card with Telemetry Chips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 relative"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-[#FF5A1F]/12 blur-2xl"
            />
            <TiltCard
              cursorMode="view"
              className="glass-panel glass-card-hover group relative rounded-3xl p-3"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/4.8] bg-[#161616]">
                <img
                  src={profile.aboutPhotoUrl}
                  alt={profile.aboutPhotoAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_35%] transition-transform duration-700 group-hover:scale-105"
                />

                {/* Top Floating Glass Badges */}
                <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A]/80 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
                    <Sparkles className="h-3 w-3 text-[#FF5A1F]" />
                    <span>SMKN 1 PURWOKERTO</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A]/80 backdrop-blur-md border border-[#FF5A1F]/40 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#FF5A1F]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A1F] animate-pulse" />
                    <span>AKTIF</span>
                  </span>
                </div>

                {/* Clean bottom gradient caption */}
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/75 to-transparent flex items-end justify-between gap-3">
                  <div>
                    <p className="text-base font-bold text-white">{profile.name}</p>
                    <p className="inline-flex items-center gap-1.5 text-xs text-[#A1A1A1] mt-0.5">
                      <MapPin className="h-3.5 w-3.5 text-[#FF5A1F]" />
                      Purwokerto, Jawa Tengah
                    </p>
                  </div>
                  <span className="rounded-full bg-[#FF5A1F] px-3.5 py-1 font-mono text-[11px] font-bold text-[#0A0A0A] shadow-[0_0_20px_rgba(255,90,31,0.45)]">
                    XII PPLG 1
                  </span>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Right: Editorial Bento Story Dock */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 space-y-6"
          >
            <div>
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="h-[3px] w-7 rounded-full bg-[#FF5A1F] shadow-[0_0_10px_rgba(255,90,31,0.75)]" />
                <p className="font-sans text-xs sm:text-sm font-extrabold tracking-[0.14em] uppercase text-[#FF5A1F]">
                  {strings.eyebrow}
                </p>
              </div>
              <h2
                ref={headingRef}
                aria-label={strings.title}
                className="font-editorial text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-white"
              >
                <motion.span
                  initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                  animate={reducedMotion || headingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-white"
                >
                  The Person
                </motion.span>
                <span className="block mt-1">
                  <motion.span
                    initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                    animate={reducedMotion || headingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
                    className="inline-block italic font-normal text-[1.12em] tracking-normal text-white/95 mr-2.5"
                  >
                    Behind the
                  </motion.span>
                  <span className="relative inline-block">
                    <motion.span
                      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                      animate={reducedMotion || headingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                      transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-block text-gradient-animated"
                    >
                      Code
                    </motion.span>
                    <motion.span
                      aria-hidden="true"
                      initial={reducedMotion ? false : { scaleX: 0 }}
                      animate={reducedMotion || headingInView ? { scaleX: 1 } : { scaleX: 0 }}
                      transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: 'left center' }}
                      className="block h-[3px] w-full rounded-full bg-gradient-to-r from-[#FF5A1F] via-[#FF8A3D] to-transparent mt-0.5 shadow-[0_0_12px_rgba(255,90,31,0.6)]"
                    />
                  </span>
                </span>
              </h2>
            </div>

            {/* Interactive Icon-Segmented Dock */}
            <div
              role="tablist"
              aria-label="Pilih topik tentang saya"
              className="inline-flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-1.5"
            >
              {profile.aboutTabs.map((tab) => {
                const active = tab.id === activeTab.id;
                const Icon = tabIcons[tab.id] ?? Code2;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
                      active ? 'text-[#0A0A0A] font-bold' : 'text-[#A1A1A1] hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="about-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-[#FF5A1F] shadow-[0_0_20px_rgba(255,90,31,0.38)]"
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5" />
                    <span className="relative z-10">{tab.fileName}</span>
                  </button>
                );
              })}
            </div>

            {/* Frosted Glass Spotlight Story Card */}
            <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8 min-h-[225px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#FF5A1F]/70 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full bg-[#FF5A1F]/12 blur-[65px]"
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="relative z-10 space-y-3.5"
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5A1F]/35 bg-[#FF5A1F]/12 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#FF5A1F]">
                    {activeTab.highlightTag}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                    {activeTab.title}
                  </h3>
                  <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#B5B5B5]">
                    {activeTab.body.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Highlighted Glass Metric Cards */}
            <div
              className={`grid grid-cols-1 ${
                stats.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-4'
              } gap-3.5`}
            >
              {stats.map((stat) => {
                const StatIcon = stat.icon;
                return (
                  <div
                    key={stat.id}
                    className="glass-panel glass-card-hover group relative overflow-hidden rounded-2xl p-4 sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#FF5A1F]/35 bg-[#FF5A1F]/12 text-[#FF5A1F]">
                        <StatIcon className="h-4 w-4" />
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-white/25 group-hover:bg-[#FF5A1F] transition-colors" />
                    </div>
                    <div className="font-editorial text-2xl sm:text-3xl text-white group-hover:text-[#FF5A1F] transition-colors">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#A1A1A1]">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
