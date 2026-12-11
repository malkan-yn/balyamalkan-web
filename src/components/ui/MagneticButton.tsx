import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: 'orange' | 'outline';
  children: ReactNode;
  className?: string;
  showArrow?: boolean;
  type?: 'button' | 'submit';
  disabled?: boolean;
  target?: string;
  rel?: string;
}

export function MagneticButton({
  href,
  onClick,
  variant = 'orange',
  children,
  className = '',
  showArrow = true,
  type = 'button',
  disabled = false,
  target,
  rel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    setOffset({ x, y });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  const baseStyles =
    variant === 'orange'
      ? 'bg-[#FF5A1F] text-[#0A0A0A] hover:bg-[#FF6B00] font-bold'
      : 'bg-transparent text-white border border-white/35 hover:border-[#FF5A1F] hover:text-[#FF5A1F] font-semibold';

  const sharedClasses = `group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm tracking-wide transition-colors duration-200 ${baseStyles} ${className}`;

  const inlineStyle = reducedMotion
    ? undefined
    : {
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
        transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
      };

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        target={target}
        rel={rel}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={inlineStyle}
        className={sharedClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={inlineStyle}
      className={`${sharedClasses} disabled:opacity-50`}
    >
      {content}
    </button>
  );
}
