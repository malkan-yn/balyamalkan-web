import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gamepad2, Images, Mountain, Users } from 'lucide-react';
import { experiences } from '../../data/organizations';
import type { ExperienceCategory, GalleryCategory } from '../../types';
import type { UIStrings } from '../../i18n/translations';
import { MagneticButton } from '../ui/MagneticButton';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

interface OrganizationsSectionProps {
  strings: UIStrings['organizations'];
  onJumpToGallery: (category: GalleryCategory) => void;
}

const catIcons: Record<ExperienceCategory, typeof Gamepad2> = {
  Teknologi: Gamepad2,
  Organisasi: Users,
  Outdoor: Mountain,
};

export function OrganizationsSection({
  strings,
  onJumpToGallery,
}: OrganizationsSectionProps) {
  const [filterCat, setFilterCat] = useState<'ALL' | ExperienceCategory>('ALL');
  const [activeId, setActiveId] = useState<string>(experiences[0].id);

  const visibleList = useMemo(() => {
    if (filterCat === 'ALL') return experiences;
    return experiences.filter((item) => item.category === filterCat);
  }, [filterCat]);

  const activeItem =
    visibleList.find((item) => item.id === activeId) ?? visibleList[0] ?? experiences[0];

  const handleCategoryChange = (cat: 'ALL' | ExperienceCategory) => {
    setFilterCat(cat);
    const nextList =
      cat === 'ALL' ? experiences : experiences.filter((item) => item.category === cat);
    if (nextList[0]) {
      setActiveId(nextList[0].id);
    }
  };

  return (
    <section id="organizations" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <SectionHeader
            eyebrow={strings.eyebrow}
            title={strings.title}
            subtitle={strings.subtitle}
          />

          <div
            role="tablist"
            aria-label="Filter bidang pengalaman"
            className="flex flex-wrap gap-2 lg:mb-14"
          >
            {(['ALL', 'Teknologi', 'Organisasi', 'Outdoor'] as const).map((cat) => {
              const active = filterCat === cat;
              const Icon = cat === 'ALL' ? null : catIcons[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(cat)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                    active
                      ? 'bg-[#FF5A1F] border-[#FF5A1F] text-[#0A0A0A] font-bold'
                      : 'bg-[#111111] border-white/15 text-[#A1A1A1] hover:text-white'
                  }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5" />}
                  <span>{cat === 'ALL' ? strings.allTab : cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Master-Detail Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Interactive Selector List */}
          <div className="lg:col-span-5 space-y-3">
            {visibleList.map((item) => {
              const isSelected = item.id === activeItem.id;
              const Icon = catIcons[item.category];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`w-full text-left rounded-2xl border p-4 sm:p-5 transition-all ${
                    isSelected
                      ? 'border-[#FF5A1F] bg-[#161616] shadow-[0_12px_36px_rgba(255,90,31,0.12)]'
                      : 'border-white/10 bg-[#111111] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider ${
                        isSelected ? 'text-[#FF5A1F]' : 'text-[#A1A1A1]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {item.badge}
                    </span>
                    <span className="font-mono text-[11px] text-[#A1A1A1]">
                      {item.period}
                    </span>
                  </div>
                  <div className="text-base sm:text-lg font-bold text-white">
                    {item.role}
                  </div>
                  <div className="text-xs text-[#A1A1A1] mt-0.5">
                    {item.organization}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Active Detail Showcase */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeItem.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="rounded-3xl border border-white/12 bg-[#111111] p-5 sm:p-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-5">
                    <TiltCard
                      cursorMode="view"
                      className="rounded-2xl border border-white/12 bg-[#161616] overflow-hidden aspect-[4/4.6]"
                    >
                      <img
                        src={activeItem.mainImage}
                        alt={activeItem.mainImageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </TiltCard>
                  </div>

                  <div className="md:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#FF5A1F] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0A0A0A]">
                        {activeItem.badge}
                      </span>
                      <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] text-[#A1A1A1]">
                        {activeItem.period}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-editorial text-2xl sm:text-3xl text-white">
                        {activeItem.role}
                      </h3>
                      <p className="font-mono text-xs text-[#FF5A1F] mt-1">
                        {activeItem.organization}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-[#A1A1A1]">
                      {activeItem.summary}
                    </p>

                    <ul className="space-y-2 pt-1">
                      {activeItem.highlights.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-white/90">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#FF5A1F] shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {activeItem.galleryOrgKey && (
                      <div className="pt-2">
                        <MagneticButton
                          onClick={() => onJumpToGallery(activeItem.galleryOrgKey!)}
                          variant="outline"
                        >
                          <span className="inline-flex items-center gap-2">
                            <Images className="h-4 w-4 text-[#FF5A1F]" />
                            {strings.viewGallery}
                          </span>
                        </MagneticButton>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
