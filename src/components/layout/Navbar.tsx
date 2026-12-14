import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { UIStrings } from '../../i18n/translations';
import { profile } from '../../data/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { RingsMark } from '../ui/RingsMark';

interface NavbarProps {
  strings: UIStrings['nav'];
  ready?: boolean;
}

export function Navbar({ strings, ready = true }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  const links = [
    { href: '#about', label: strings.about },
    { href: '#skills', label: strings.skills },
    { href: '#certificates', label: strings.certificates },
    ...(profile.showProjects ? [{ href: '#projects', label: strings.projects }] : []),
    { href: '#organizations', label: strings.organizations },
    { href: '#gallery', label: strings.gallery },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: -18 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -18 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-6xl pointer-events-auto"
      >
        <nav
          aria-label="Navigasi utama"
          className={`flex items-center justify-between rounded-full px-4 sm:px-5 py-2.5 transition-all duration-300 border ${
            scrolled
              ? 'bg-[#111111]/90 border-white/15 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
              : 'bg-[#0A0A0A]/70 border-white/10 backdrop-blur-md'
          }`}
        >
          <a
            href="#hero"
            className="flex items-center gap-2.5 font-mono text-xs sm:text-sm font-bold tracking-wider text-white group"
          >
            <RingsMark size={26} />
            <span className="transition-colors group-hover:text-[#FF5A1F]">
              {profile.shortName}
            </span>
            <span className="hidden lg:inline text-[#A1A1A1] font-normal">
              // {profile.domain}
            </span>
          </a>

          <ul className="hidden md:flex items-center gap-1">
            {links.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-[#A1A1A1] transition-colors hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="rounded-full bg-[#FF5A1F] px-4 sm:px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#0A0A0A] transition-all hover:bg-[#FF6B00] hover:shadow-[0_0_20px_rgba(255,90,31,0.45)]"
            >
              {strings.contactCta}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? strings.closeMenu : strings.openMenu}
              className="flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#161616] text-white"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="md:hidden mt-2 rounded-3xl border border-white/15 bg-[#111111]/95 backdrop-blur-xl p-4"
            >
              <ul className="flex flex-col gap-1">
                {links.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-2xl px-4 py-3 font-mono text-xs uppercase tracking-widest text-white transition-colors hover:bg-[#FF5A1F] hover:text-[#0A0A0A]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
