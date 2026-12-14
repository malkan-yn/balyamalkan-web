import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Gamepad2, Layers, Wrench } from 'lucide-react';
import { skills } from '../../data/skills';
import type { SkillGroup } from '../../types';
import type { UIStrings } from '../../i18n/translations';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

interface SkillsSectionProps {
  strings: UIStrings['skills'];
}

const groupMeta: Record<SkillGroup, { label: string; icon: typeof Code2 }> = {
  Web: { label: 'Web', icon: Code2 },
  Game: { label: 'Game', icon: Gamepad2 },
  Tools: { label: 'Tools', icon: Wrench },
};

export function SkillsSection({ strings }: SkillsSectionProps) {
  const [activeGroup, setActiveGroup] = useState<'ALL' | SkillGroup>('ALL');

  const filteredSkills = useMemo(() => {
    if (activeGroup === 'ALL') return skills;
    return skills.filter((item) => item.group === activeGroup);
  }, [activeGroup]);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <SectionHeader
            eyebrow={strings.eyebrow}
            title={strings.title}
            subtitle={strings.subtitle}
          />

          {/* Glass Segmented Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter grup keahlian"
            className="inline-flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-1.5 lg:mb-14"
          >
            {(['ALL', 'Web', 'Game', 'Tools'] as const).map((group) => {
              const active = activeGroup === group;
              const Icon = group === 'ALL' ? Layers : groupMeta[group].icon;
              const count =
                group === 'ALL'
                  ? skills.length
                  : skills.filter((s) => s.group === group).length;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveGroup(group)}
                  className={`relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                    active ? 'text-[#0A0A0A] font-bold' : 'text-[#A1A1A1] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-active-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#FF5A1F] shadow-[0_0_18px_rgba(255,90,31,0.35)]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5" />
                    <span>
                      {group === 'ALL' ? 'Semua' : groupMeta[group].label} ({count})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Glass Bento Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {filteredSkills.map((skill, idx) => {
            const Icon = groupMeta[skill.group].icon;
            const spanClass = skill.featured ? 'md:col-span-2' : 'md:col-span-1';

            return (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.38, delay: Math.min(idx * 0.04, 0.24) }}
                className={spanClass}
              >
                <TiltCard className="glass-panel glass-card-hover group relative h-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -right-16 h-36 w-36 rounded-full bg-[#FF5A1F]/10 blur-[45px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="relative z-10 flex items-start justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#FF5A1F]/35 bg-[#FF5A1F]/12 text-[#FF5A1F] transition-colors group-hover:bg-[#FF5A1F] group-hover:text-[#0A0A0A]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="block font-mono text-[11px] uppercase tracking-widest text-[#FF5A1F]">
                          {skill.group}
                        </span>
                        <span className="block font-mono text-[11px] text-[#A1A1A1]">
                          {skill.tag}
                        </span>
                      </div>
                    </div>

                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-[#A1A1A1] group-hover:border-[#FF5A1F]/40 group-hover:text-white transition-colors">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="relative z-10">
                    <h3 className="font-editorial text-2xl sm:text-3xl text-white mb-2.5 group-hover:text-[#FF5A1F] transition-colors">
                      {skill.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#B5B5B5]">
                      {skill.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1A1]">
                      {skill.featured ? 'CORE STACK' : 'SUPPORTING TOOL'}
                    </span>
                    <div className="flex items-center gap-1" aria-hidden="true">
                      <span className="h-1.5 w-5 rounded-full bg-[#FF5A1F]" />
                      <span className="h-1.5 w-3 rounded-full bg-[#FF5A1F]/65" />
                      <span className="h-1.5 w-1.5 rounded-full bg-white/25 group-hover:bg-[#FF5A1F]/50 transition-colors" />
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
