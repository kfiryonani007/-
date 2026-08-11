import { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import Logo from './Logo';
import { firm } from '../data/firm';
import { useMagnetic } from '../hooks/useMagnetic';

/**
 * Minimal fixed bar: logo, click-to-call, and the menu trigger.
 * It stays fully transparent for as long as the cinematic hero is on
 * screen, and only picks up a background once the hero has scrolled past.
 */
export default function Header({ menuOpen, onToggleMenu }) {
  const [solid, setSolid] = useState(false);
  const callRef = useMagnetic(0.3);

  useEffect(() => {
    const compute = () => {
      const hero = document.getElementById('top');
      if (!hero) {
        setSolid(window.scrollY > 16);
        return;
      }
      const headerHeight = 96;
      setSolid(hero.getBoundingClientRect().bottom <= headerHeight);
    };
    compute();
    window.addEventListener('scroll', compute, { passive: true });
    window.addEventListener('resize', compute);
    return () => {
      window.removeEventListener('scroll', compute);
      window.removeEventListener('resize', compute);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[60] transition-all duration-500 ${
        solid
          ? 'bg-ink-950/85 shadow-[0_1px_0_0_rgba(255,255,255,0.08)] backdrop-blur-md'
          : 'bg-transparent'
      } ${menuOpen ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      <div className="mx-auto flex h-24 max-w-[100rem] items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label={`${firm.nameFull} — לראש העמוד`}>
          <Logo className="h-16 w-16 sm:h-20 sm:w-20" />
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-display text-xl tracking-tight text-marble-50">
              {firm.name}
            </span>
            <span className="text-[11px] tracking-[0.28em] text-gold-500/80">
              משרד עורכי דין
            </span>
          </span>
        </a>

        <div className="flex items-center gap-4 sm:gap-7">
          <a
            ref={callRef}
            href={firm.phone.href}
            dir="ltr"
            className="hidden items-center gap-2 text-[15px] text-marble-100 transition-colors hover:text-gold-400 sm:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{firm.phone.display}</span>
          </a>

          <button
            type="button"
            onClick={onToggleMenu}
            aria-expanded={menuOpen}
            aria-controls="menu-overlay"
            className="group flex items-center gap-3 rounded-sm border border-white/20 px-4 py-2.5 text-sm tracking-[0.2em] text-marble-50 transition-colors duration-300 hover:border-gold-400 hover:text-gold-400"
          >
            <span>תפריט</span>
            <span className="flex w-5 flex-col gap-[5px]" aria-hidden="true">
              <span className="h-px w-full bg-current transition-transform duration-300 group-hover:translate-x-[-3px]" />
              <span className="h-px w-full bg-current" />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
