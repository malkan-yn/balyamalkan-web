import { motion } from 'framer-motion';
import { SplitText } from './SplitText';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-10 sm:mb-14 max-w-4xl">
      <div className="inline-flex items-center gap-3 mb-3.5">
        <span className="h-[3px] w-7 rounded-full bg-[#FF5A1F] shadow-[0_0_10px_rgba(255,90,31,0.75)]" />
        <p className="font-sans text-xs sm:text-sm font-extrabold tracking-[0.14em] uppercase text-[#FF5A1F]">
          {eyebrow}
        </p>
      </div>

      <h2 className="font-editorial text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight">
        <SplitText text={title} />
      </h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mt-4 max-w-2xl text-sm sm:text-base font-medium leading-relaxed text-[#B5B5BC]"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
