export function EditorialBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0A0A0A]">
      {/* Thin architectural grid */}
      <div className="editorial-grid absolute inset-0" />

      {/* GPU-lightweight radial gradients (no massive CSS blur() pass that crashes zoom compositing) */}
      <div
        className="absolute -top-48 -right-40 h-[620px] w-[620px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 90, 31, 0.16) 0%, rgba(255, 90, 31, 0.05) 45%, transparent 72%)',
        }}
      />
      <div
        className="absolute top-[38%] -left-44 h-[560px] w-[560px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 90, 31, 0.12) 0%, rgba(255, 90, 31, 0.03) 45%, transparent 72%)',
        }}
      />
      <div
        className="absolute -bottom-52 right-[8%] h-[580px] w-[580px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 107, 0, 0.14) 0%, rgba(255, 107, 0, 0.04) 45%, transparent 72%)',
        }}
      />
    </div>
  );
}
