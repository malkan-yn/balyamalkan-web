export function EditorialBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0A0A0A]">
      {/* Thin architectural grid */}
      <div className="editorial-grid absolute inset-0" />

      {/* Subtle ambient orange orbs for glassmorphism depth on scroll */}
      <div
        className="absolute -top-40 -right-32 h-[500px] w-[500px] rounded-full blur-[160px]"
        style={{ background: 'rgba(255, 90, 31, 0.16)' }}
      />
      <div
        className="absolute top-[42%] left-[-12%] h-[420px] w-[420px] rounded-full blur-[170px]"
        style={{ background: 'rgba(255, 90, 31, 0.11)' }}
      />
      <div
        className="absolute -bottom-44 right-[10%] h-[460px] w-[460px] rounded-full blur-[160px]"
        style={{ background: 'rgba(255, 107, 0, 0.14)' }}
      />

      {/* Fine grain/noise texture */}
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}
