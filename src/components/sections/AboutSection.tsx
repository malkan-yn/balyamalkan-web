import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { profile } from '../../data/profile';
import { certificates } from '../../data/certificates';
import { projects } from '../../data/projects';
import type { UIStrings } from '../../i18n/translations';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { StarSpark } from '../ui/RingsMark';
import { TiltCard } from '../ui/TiltCard';

interface AboutSectionProps {
  strings: UIStrings['about'];
}

export function AboutSection({ strings }: AboutSectionProps) {
  const [activeTabId, setActiveTabId] = useState(profile.aboutTabs[0].id);
  const activeTab =
    profile.aboutTabs.find((tab) => tab.id === activeTabId) ?? profile.aboutTabs[0];

  const stats = [
    { id: 'certs', label: strings.certsLabel, value: certificates.length, suffix: '' },
    ...(profile.showProjects
      ? [{ id: 'projects', label: strings.projectsLabel, value: projects.length, suffix: '' }]
      : []),
    ...profile.extraStats,
  ];

  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Sleek Glassmorphic Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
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
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Clean bottom gradient caption */}
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#0A0A0A]/95 via-[#0A0A0A]/60 to-transparent flex items-end justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-white">{profile.name}</p>
                    <p className="inline-flex items-center gap-1.5 text-xs text-[#A1A1A1] mt-0.5">
                      <MapPin className="h-3.5 w-3.5 text-[#FF5A1F]" />
                      Purwokerto, Jawa Tengah
                    </p>
                  </div>
                  <span className="rounded-full bg-[#FF5A1F] px-3 py-1 font-mono text-[11px] font-bold text-[#0A0A0A] shadow-[0_0_16px_rgba(255,90,31,0.35)]">
                    XII PPLG 1
                  </span>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Clean Editorial Story Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 space-y-6"
          >
            <div>
              <div className="flex items-center gap-2.5 mb-2.5">
                <StarSpark size={14} />
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#FF5A1F]">
                  {strings.eyebrow}
                </p>
              </div>
              <h2 className="font-editorial text-3xl sm:text-5xl text-white">
                {strings.title}
              </h2>
            </div>

            {/* Interactive Pill Switcher with sliding indicator */}
            <div
              role="tablist"
              aria-label="Pilih topik tentang saya"
              className="flex flex-wrap gap-2"
            >
              {profile.aboutTabs.map((tab) => {
                const active = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`relative rounded-full border px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                      active
                        ? 'border-[#FF5A1F] text-[#0A0A0A] font-bold'
                        : 'border-white/12 bg-white/[0.03] text-[#A1A1A1] hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="about-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#FF5A1F] shadow-[0_0_18px_rgba(255,90,31,0.35)]"
                      />
                    )}
                    <span className="relative z-10">{tab.fileName}</span>
                  </button>
                );
              })}
            </div>

            {/* Glassmorphic Editorial Story Panel */}
            <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8 min-h-[215px] border-l-4 border-l-[#FF5A1F]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-[#FF5A1F]/10 blur-[60px]"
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
                  <p className="font-mono text-xs uppercase tracking-wider text-[#FF5A1F]">
                    {activeTab.highlightTag}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                    {activeTab.title}
                  </h3>
                  <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#A1A1A1]">
                    {activeTab.body.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Minimalist Glassmorphic Stat Tiles */}
            <div
              className={`grid grid-cols-2 ${
                stats.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-4'
              } gap-3.5`}
            >
              {stats.map((stat) => (
                <div
                  key={stat.id}
                  className="glass-panel glass-card-hover rounded-2xl p-4"
                >
                  <div className="font-editorial text-2xl sm:text-3xl text-white">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-[#A1A1A1]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
