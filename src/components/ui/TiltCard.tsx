import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  cursorMode?: 'view' | 'drag' | 'basket';
}

export function TiltCard({
  children,
  className = '',
  maxTilt = 6,
  cursorMode,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [transform, setTransform] = useState('perspective(900px) rotateX(0deg) rotateY(0deg)');
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;
    setTransform(
      `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01, 1.01, 1.01)`
    );
    setSpot({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setSpot((prev) => ({ ...prev, active: false }));
  };

  const isActiveTilt = !reducedMotion && spot.active;

  return (
    <div
      ref={cardRef}
      data-cursor={cursorMode}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: reducedMotion ? undefined : transform,
        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
        willChange: isActiveTilt ? 'transform' : undefined,
      }}
      className={`relative overflow-hidden ${className}`}
    >
      {spot.active && !reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
          style={{
            background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, rgba(255, 90, 31, 0.22), transparent 72%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
