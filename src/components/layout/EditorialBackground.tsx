export function EditorialBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0A0A0A]">
      {/* Thin architectural grid */}
      <div className="editorial-grid absolute inset-0" />

      {/* Orange corner ambient glows */}
      <div
        className="absolute -top-44 -right-36 h-[460px] w-[460px] rounded-full blur-[150px]"
        style={{ background: 'rgba(255, 90, 31, 0.16)' }}
      />
      <div
        className="absolute -bottom-48 -left-40 h-[440px] w-[440px] rounded-full blur-[150px]"
        style={{ background: 'rgba(255, 107, 0, 0.12)' }}
      />

      {/* Fine grain/noise texture */}
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}
