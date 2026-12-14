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
  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setOffset({
      x: (px - 0.5) * 12,
      y: (py - 0.5) * 9,
    });
    setGlow({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0 });
    setGlow((prev) => ({ ...prev, active: false }));
  };

  const baseStyles =
    variant === 'orange'
      ? 'bg-[#FF5A1F] text-[#0A0A0A] hover:bg-[#FF6B00] font-bold hover:shadow-[0_0_28px_rgba(255,90,31,0.45)]'
      : 'bg-white/[0.02] backdrop-blur-sm text-white border border-white/35 hover:border-[#FF5A1F] hover:text-[#FF5A1F] hover:shadow-[0_0_24px_rgba(255,90,31,0.22)] font-semibold';

  const sharedClasses = `relative overflow-hidden group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm tracking-wide transition-all duration-250 ${baseStyles} ${className}`;

  const inlineStyle = reducedMotion
    ? undefined
    : {
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
        transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 250ms ease, border-color 250ms ease',
      };

  const content = (
    <>
      {glow.active && !reducedMotion && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-80"
          style={{
            background:
              variant === 'orange'
                ? `radial-gradient(120px circle at ${glow.x}% ${glow.y}%, rgba(255,255,255,0.28), transparent 70%)`
                : `radial-gradient(120px circle at ${glow.x}% ${glow.y}%, rgba(255,90,31,0.25), transparent 70%)`,
          }}
        />
      )}
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
