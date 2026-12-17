import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  immediate?: boolean;
  mode?: 'word' | 'char';
}

export function SplitText({
  text,
  className = '',
  delay = 0,
  immediate = false,
  mode = 'word',
}: SplitTextProps) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLSpanElement>(null);
  // Observe the non-translated outer container so y-offset children inside overflow-hidden never miss IntersectionObserver on mobile
  const inView = useInView(containerRef, { once: true, amount: 0.05 });
  const shouldShow = immediate || inView;

  if (reducedMotion) {
    return <span className={className}>{text}</span>;
  }

  if (mode === 'char') {
    const chars = Array.from(text);
    return (
      <span
        ref={containerRef}
        aria-label={text}
        className={`inline-flex flex-wrap ${className}`}
      >
        {chars.map((char, idx) => (
          <span
            key={`${char}-${idx}`}
            aria-hidden="true"
            className="inline-block overflow-hidden"
          >
            <motion.span
              className="inline-block"
              initial={{ y: '108%', opacity: 0 }}
              animate={shouldShow ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
              transition={{
                duration: 0.55,
                delay: delay + idx * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          </span>
        ))}
      </span>
    );
  }

  const words = text.split(' ');

  return (
    <span
      ref={containerRef}
      className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}
    >
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ y: '105%', opacity: 0 }}
            animate={shouldShow ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
            transition={{
              duration: 0.55,
              delay: delay + idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
