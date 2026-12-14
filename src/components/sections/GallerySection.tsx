import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { galleryItems } from '../../data/gallery';
import type { GalleryCategory, GalleryItem } from '../../types';
import type { UIStrings } from '../../i18n/translations';
import { GalleryLightbox } from '../ui/GalleryLightbox';
import { SectionHeader } from '../ui/SectionHeader';

interface GallerySectionProps {
  strings: UIStrings['gallerySection'];
  lightboxStrings: UIStrings['gallery'];
  activeFilter: 'ALL' | GalleryCategory;
  onChangeFilter: (cat: 'ALL' | GalleryCategory) => void;
}

const filterLabels: { id: 'ALL' | GalleryCategory; label: string }[] = [
  { id: 'ALL', label: 'Semua' },
  { id: 'genaksi', label: 'GENAKSI' },
  { id: 'pendakian', label: 'Pendakian Gunung' },
  { id: 'pmr', label: 'PMR Wira' },
  { id: 'basket', label: 'Basket #14' },
];

function GalleryThumbCard({
  item,
  onOpen,
  index,
}: {
  item: GalleryItem;
  onOpen: () => void;
  index: number;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.button
      type="button"
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
      onClick={onOpen}
      data-cursor={item.org === 'basket' ? 'basket' : 'view'}
      aria-label={`Perbesar foto: ${item.caption}`}
      className={`glass-panel glass-card-hover group relative overflow-hidden rounded-3xl text-left ${
        item.featured ? 'sm:col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
      }`}
    >
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#161616] to-[#FF5A1F]/15" />
      )}
      <img
        src={item.src}
        alt={item.caption}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-105 ${
          loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'
        }`}
      />

      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
        <span className="rounded-full bg-[#0A0A0A]/80 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#FF5A1F]">
          {item.label}
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0A0A]/80 backdrop-blur-md border border-white/15 text-white opacity-85 transition-all group-hover:opacity-100 group-hover:border-[#FF5A1F] group-hover:bg-[#FF5A1F] group-hover:text-[#0A0A0A]">
          <Expand className="h-3.5 w-3.5" />
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#0A0A0A]/95 via-[#0A0A0A]/70 to-transparent">
        <p className="text-xs sm:text-sm font-semibold text-white line-clamp-2 group-hover:text-[#FF5A1F] transition-colors">
          {item.caption}
        </p>
        <p className="font-mono text-[11px] text-[#FF5A1F] mt-1">{item.date}</p>
      </div>
    </motion.button>
  );
}

export function GallerySection({
  strings,
  lightboxStrings,
  activeFilter,
  onChangeFilter,
}: GallerySectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'ALL') return galleryItems;
    return galleryItems.filter((item) => item.org === activeFilter);
  }, [activeFilter]);

  return (
    <section id="gallery" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <SectionHeader
            eyebrow={strings.eyebrow}
            title={strings.title}
            subtitle={strings.subtitle}
          />

          <div
            role="tablist"
            aria-label="Filter galeri dokumentasi"
            className="flex flex-wrap gap-2 lg:mb-14"
          >
            {filterLabels.map((tab) => {
              const active = activeFilter === tab.id;
              const count =
                tab.id === 'ALL'
                  ? galleryItems.length
                  : galleryItems.filter((i) => i.org === tab.id).length;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangeFilter(tab.id)}
                  className={`rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all ${
                    active
                      ? 'bg-[#FF5A1F] border-[#FF5A1F] text-[#0A0A0A] font-bold shadow-[0_0_16px_rgba(255,90,31,0.3)]'
                      : 'bg-white/[0.03] border-white/15 text-[#A1A1A1] hover:border-white/30 hover:text-white'
                  }`}
                >
                  {tab.id === 'ALL' ? strings.allFilter : tab.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredItems.map((item, idx) => (
            <GalleryThumbCard
              key={item.id}
              item={item}
              index={idx}
              onOpen={() => setLightboxIndex(idx)}
            />
          ))}
        </div>
      </div>

      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        strings={lightboxStrings}
      />
    </section>
  );
}
