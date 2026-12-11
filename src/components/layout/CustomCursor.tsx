import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { CursorMode } from '../../types';

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [mode, setMode] = useState<CursorMode>('default');
  const [isPointerHover, setIsPointerHover] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined' || !window.matchMedia) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest('[data-cursor]') as HTMLElement | null;
      const zoneValue = cursorZone?.getAttribute('data-cursor') as CursorMode | null;

      if (zoneValue === 'view' || zoneValue === 'drag' || zoneValue === 'basket') {
        setMode(zoneValue);
      } else {
        setMode('default');
      }

      const interactive = target?.closest('a, button, input, textarea, [role="button"]');
      setIsPointerHover(Boolean(interactive));
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reducedMotion]);

  if (!enabled) return null;

  const isExpanded = mode !== 'default';
  const size = isExpanded ? 64 : isPointerHover ? 28 : 14;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[95] flex items-center justify-center rounded-full transition-[width,height,background-color] duration-150 ease-out"
      style={{
        width: size,
        height: size,
        transform: `translate3d(${pos.x - size / 2}px, ${pos.y - size / 2}px, 0)`,
        backgroundColor: isExpanded
          ? '#FF5A1F'
          : isPointerHover
          ? 'rgba(255, 90, 31, 0.25)'
          : '#FF5A1F',
        border: isPointerHover && !isExpanded ? '1.5px solid #FF5A1F' : 'none',
        opacity: pos.x < 0 ? 0 : 0.95,
      }}
    >
      {mode === 'view' && (
        <span className="font-mono text-[10px] font-bold tracking-wider text-[#0A0A0A]">
          VIEW
        </span>
      )}
      {mode === 'drag' && (
        <span className="font-mono text-[10px] font-bold tracking-wider text-[#0A0A0A]">
          DRAG
        </span>
      )}
      {mode === 'basket' && (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="2">
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 0 0 0 18M12 3a14.5 14.5 0 0 1 0 18" />
        </svg>
      )}
    </div>
  );
}
