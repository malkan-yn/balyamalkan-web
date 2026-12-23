import { profile } from '../../data/profile';

const quickItems = [
  { href: '#about', code: '01', label: 'Tentang & Bio' },
  { href: '#skills', code: '02', label: 'Tech Stack' },
  { href: '#certificates', code: '03', label: 'Sertifikat' },
  ...(profile.showProjects
    ? [{ href: '#projects', code: '04', label: 'Selected Works & Projects' }]
    : []),
  {
    href: '#organizations',
    code: profile.showProjects ? '05' : '04',
    label: 'GENAKSI • PMR • Basket',
  },
  {
    href: '#gallery',
    code: profile.showProjects ? '06' : '05',
    label: 'Galeri & Sindoro 3.153 MDPL',
  },
];

export function QuickIndexStrip() {
  return (
    <div className="border-y border-white/10 bg-[#0D0D0D]/80 backdrop-blur-xl py-3.5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 flex items-center gap-2.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <span className="h-2 w-2 rounded-full bg-[#FF5A1F] shrink-0 shadow-[0_0_8px_#FF5A1F]" />
        {quickItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="shrink-0 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] backdrop-blur-md px-3.5 py-1.5 font-mono text-xs text-[#A1A1A1] transition-all hover:border-[#FF5A1F]/70 hover:bg-[#FF5A1F]/10 hover:text-white"
          >
            <span className="text-[#FF5A1F] font-bold">{item.code}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
