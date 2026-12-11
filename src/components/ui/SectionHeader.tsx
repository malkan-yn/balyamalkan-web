import { motion } from 'framer-motion';
import { SplitText } from './SplitText';
import { StarSpark } from './RingsMark';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-10 sm:mb-14 max-w-4xl">
      <div className="flex items-center gap-2.5 mb-3">
        <StarSpark size={14} />
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#FF5A1F]">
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
          className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#A1A1A1]"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
