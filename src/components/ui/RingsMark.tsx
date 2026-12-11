interface RingsMarkProps {
  size?: number;
  className?: string;
}

/** Motif logo dua cincin saling tumpang tindih berwarna oranye & putih */
export function RingsMark({ size = 28, className = '' }: RingsMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="14" cy="14" r="9.5" stroke="#FF5A1F" strokeWidth="3.2" />
      <circle cx="26" cy="14" r="9.5" stroke="#FFFFFF" strokeWidth="3.2" />
      <circle cx="26" cy="14" r="9.5" stroke="#FF5A1F" strokeOpacity="0.45" strokeWidth="1.5" />
    </svg>
  );
}

/** Bintang 4 sudut pemanis editorial */
export function StarSpark({
  size = 18,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      style={{ color: '#FF5A1F' }}
    >
      <path d="M12 0L14.9 9.1L24 12L14.9 14.9L12 24L9.1 14.9L0 12L9.1 9.1L12 0Z" />
    </svg>
  );
}
