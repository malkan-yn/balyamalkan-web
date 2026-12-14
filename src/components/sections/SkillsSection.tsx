import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Gamepad2, Wrench } from 'lucide-react';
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
    <section id="skills" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <SectionHeader
            eyebrow={strings.eyebrow}
            title={strings.title}
            subtitle={strings.subtitle}
          />

          {/* Group Filter */}
          <div
            role="tablist"
            aria-label="Filter grup keahlian"
            className="flex flex-wrap gap-2 lg:mb-14"
          >
            {(['ALL', 'Web', 'Game', 'Tools'] as const).map((group) => {
              const active = activeGroup === group;
              const Icon = group === 'ALL' ? null : groupMeta[group].icon;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveGroup(group)}
                  className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider border transition-colors ${
                    active
                      ? 'border-[#FF5A1F] text-[#0A0A0A] font-bold'
                      : 'bg-white/[0.03] border-white/15 text-[#A1A1A1] hover:border-[#FF5A1F]/60 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-active-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#FF5A1F] shadow-[0_0_16px_rgba(255,90,31,0.32)]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2">
                    {Icon && <Icon className="h-3.5 w-3.5" />}
                    <span>{group === 'ALL' ? 'Semua' : groupMeta[group].label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Glassmorphic Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                <TiltCard className="glass-panel glass-card-hover group h-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-[#FF5A1F]">
                      <Icon className="h-3.5 w-3.5" />
                      {skill.group} // {skill.tag}
                    </span>
                    <span className="font-mono text-xs text-white/30 group-hover:text-[#FF5A1F]/80 transition-colors">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-editorial text-2xl sm:text-3xl text-white mb-2 group-hover:text-[#FF5A1F] transition-colors">
                      {skill.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A1A1A1]">
                      {skill.description}
                    </p>
                  </div>

                  <div className="mt-5 h-0.5 w-10 rounded-full bg-white/15 transition-all duration-300 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-[#FF5A1F] group-hover:to-transparent" />
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
