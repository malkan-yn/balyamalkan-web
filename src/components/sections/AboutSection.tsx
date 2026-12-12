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
          {/* Sleek Architectural Portrait Card (NO harsh orange arch frame) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <TiltCard
              cursorMode="view"
              className="group relative rounded-3xl border border-white/12 bg-[#111111] p-3 shadow-[0_24px_70px_rgba(0,0,0,0.6)]"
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
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#0A0A0A]/95 via-[#0A0A0A]/55 to-transparent flex items-end justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-white">{profile.name}</p>
                    <p className="inline-flex items-center gap-1.5 text-xs text-[#A1A1A1] mt-0.5">
                      <MapPin className="h-3.5 w-3.5 text-[#FF5A1F]" />
                      Purwokerto, Jawa Tengah
                    </p>
                  </div>
                  <span className="rounded-full bg-[#FF5A1F] px-3 py-1 font-mono text-[11px] font-bold text-[#0A0A0A]">
                    XII PPLG 1
                  </span>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Clean Editorial Story Switcher (human labels, NO .json/.log/.md) */}
          <div className="lg:col-span-7 space-y-6">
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

            {/* Interactive Pill Switcher */}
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
                    className={`rounded-full border px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                      active
                        ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#0A0A0A] font-bold'
                        : 'border-white/12 bg-[#111111] text-[#A1A1A1] hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {tab.fileName}
                  </button>
                );
              })}
            </div>

            {/* Clean Editorial Card */}
            <div className="rounded-3xl border border-white/12 bg-[#111111] p-6 sm:p-8 min-h-[210px] border-l-4 border-l-[#FF5A1F]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3.5"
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

            {/* Minimalist Stat Tiles */}
            <div
              className={`grid grid-cols-2 ${
                stats.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-4'
              } gap-3.5`}
            >
              {stats.map((stat) => (
                <div
                  key={stat.id}
                  className="rounded-2xl border border-white/10 bg-[#111111] p-4 transition-colors hover:border-[#FF5A1F]/50"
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
          </div>
        </div>
      </div>
    </section>
  );
}
