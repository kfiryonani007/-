import { useEffect, useRef } from 'react';
import { X, Phone, Mail, MapPin } from 'lucide-react';
import Logo from './Logo';
import { firm, navLinks, mapsLink } from '../data/firm';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { scrollToHash } from '../hooks/useLenis';

/**
 * Full-screen navigation overlay. Items stagger in on open; closing runs
 * the reverse. Focus is trapped to the panel while it is open.
 */
export default function MenuOverlay({ open, onClose }) {
  const panelRef = useRef(null);
  const itemsRef = useRef([]);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    if (prefersReducedMotion()) {
      gsap.set(panel, { autoAlpha: open ? 1 : 0 });
      gsap.set(itemsRef.current, { autoAlpha: open ? 1 : 0, y: 0 });
      return;
    }

    if (open) {
      gsap.killTweensOf([panel, ...itemsRef.current]);
      gsap.set(panel, { autoAlpha: 1, clipPath: 'inset(0 0 100% 0)' });
      gsap.to(panel, {
        clipPath: 'inset(0 0 0% 0)',
        duration: 0.7,
        ease: 'power3.inOut',
      });
      gsap.fromTo(
        itemsRef.current,
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.06,
          delay: 0.25,
        }
      );
    } else {
      gsap.killTweensOf([panel, ...itemsRef.current]);
      gsap.to(panel, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.5,
        ease: 'power3.inOut',
        onComplete: () => gsap.set(panel, { autoAlpha: 0 }),
      });
    }
  }, [open]);

  // Lock scrolling and wire up Escape / focus handling while open.
  useEffect(() => {
    if (!open) return;

    window.__lenis?.stop();
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;

      const focusables = panelRef.current?.querySelectorAll(
        'a[href], button:not([disabled])'
      );
      if (!focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      window.__lenis?.start();
    };
  }, [open, onClose]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    onClose();
    // Let the closing animation start before the scroll takes over.
    setTimeout(() => scrollToHash(href), 220);
  };

  const setItemRef = (i) => (el) => {
    itemsRef.current[i] = el;
  };

  return (
    <div
      ref={panelRef}
      id="menu-overlay"
      className="fixed inset-0 z-[70] bg-ink-950 invisible opacity-0"
      role="dialog"
      aria-modal="true"
      aria-label="תפריט ניווט"
    >
      <div className="flex h-full flex-col">
        <div className="flex h-24 shrink-0 items-center justify-between px-5 sm:px-8">
          <Logo className="h-16 w-16 sm:h-20 sm:w-20" />
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="group flex items-center gap-2 text-sm tracking-[0.2em] text-marble-200 transition-colors hover:text-gold-400"
          >
            <span>סגירה</span>
            <X className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90" aria-hidden="true" />
          </button>
        </div>

        <div className="grid flex-1 content-center gap-12 overflow-y-auto px-5 py-10 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-20">
          <nav aria-label="ניווט ראשי">
            <ul>
              {navLinks.map((link, i) => (
                <li key={link.href} ref={setItemRef(i)} className="border-b border-white/10">
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="group flex items-baseline gap-5 py-4 sm:py-5"
                  >
                    <span className="font-sans text-xs text-gold-500/70 tabular-nums">
                      0{i + 1}
                    </span>
                    <span className="wipe-link font-display text-3xl leading-none text-marble-50 sm:text-5xl">
                      <span>{link.label}</span>
                      <span aria-hidden="true">{link.label}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div ref={setItemRef(navLinks.length)} className="space-y-8">
            <div>
              <p className="eyebrow">{'{ התקשרו אלינו. }'}</p>
              <a
                href={firm.phone.href}
                dir="ltr"
                className="mt-2 block font-display text-3xl text-marble-50 transition-colors hover:text-gold-400 sm:text-4xl"
              >
                {firm.phone.display}
              </a>
            </div>

            <ul className="space-y-4 text-marble-200/80">
              <li className="flex gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-500" aria-hidden="true" strokeWidth={1.5} />
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed transition-colors hover:text-gold-400"
                >
                  {firm.address.line1}
                  <br />
                  {firm.address.line2}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-gold-500" aria-hidden="true" strokeWidth={1.5} />
                <a
                  href={`mailto:${firm.email}`}
                  dir="ltr"
                  className="break-all transition-colors hover:text-gold-400"
                >
                  {firm.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-gold-500" aria-hidden="true" strokeWidth={1.5} />
                <span dir="ltr">פקס {firm.fax}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
