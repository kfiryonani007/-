import { MapPin, Phone, Mail, Printer, ArrowUp } from 'lucide-react';
import Logo from './Logo';
import { firm, navLinks, mapsLink } from '../data/firm';
import { scrollToHash } from '../hooks/useLenis';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-ink-950">
      {/* Oversized closing statement, Loft-style */}
      <div className="mx-auto max-w-[100rem] px-5 pt-20 sm:px-8 sm:pt-28">
        <p className="eyebrow">{'{ נעים להכיר. }'}</p>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            scrollToHash('#contact');
          }}
          className="group mt-5 block"
        >
          <span className="block font-display text-[clamp(2.25rem,8vw,7rem)] leading-[0.92]">
            <span className="text-outline block transition-colors duration-500 group-hover:!text-gold-400">
              בואו נתחיל
            </span>
            <span className="block text-marble-50 transition-colors duration-500 group-hover:text-gold-400">
              בשיחה.
            </span>
          </span>
        </a>
      </div>

      <div className="mx-auto max-w-[100rem] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 border-t border-white/10 pt-14 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-5">
              <Logo className="h-24 w-24 sm:h-28 sm:w-28" />
              <span className="flex flex-col leading-tight">
                <span className="font-display text-2xl text-marble-50">{firm.name}</span>
                <span className="mt-1 text-xs tracking-[0.28em] text-gold-500/80">
                  משרד עורכי דין
                </span>
              </span>
            </div>

            <p className="mt-7 max-w-sm leading-relaxed text-marble-200/60">
              ליווי משפטי בתחומי המשפט האזרחי והמסחרי, בהליכי כינוס נכסים
              ובשירותי נוטריון — מאשקלון.
            </p>
          </div>

          <nav aria-label="ניווט בתחתית העמוד">
            <h2 className="text-sm tracking-[0.2em] text-marble-200/50">ניווט</h2>
            <ul className="mt-6 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToHash(link.href);
                    }}
                    className="wipe-link text-marble-200/85"
                  >
                    <span>{link.label}</span>
                    <span aria-hidden="true">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm tracking-[0.2em] text-marble-200/50">פרטי התקשרות</h2>
            <ul className="mt-6 space-y-4">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" aria-hidden="true" strokeWidth={1.5} />
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed text-marble-200/85 transition-colors hover:text-gold-400"
                >
                  {firm.address.line1}, {firm.address.line2}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" aria-hidden="true" strokeWidth={1.5} />
                <a
                  href={firm.phone.href}
                  dir="ltr"
                  className="text-marble-200/85 transition-colors hover:text-gold-400"
                >
                  {firm.phone.display}
                </a>
              </li>
              <li className="flex gap-3">
                <Printer className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" aria-hidden="true" strokeWidth={1.5} />
                <span dir="ltr" className="text-marble-200/85">
                  {firm.fax}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" aria-hidden="true" strokeWidth={1.5} />
                <a
                  href={`mailto:${firm.email}`}
                  dir="ltr"
                  className="break-all text-marble-200/85 transition-colors hover:text-gold-400"
                >
                  {firm.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-[13px] text-marble-200/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {firm.nameFull}. כל הזכויות שמורות.
          </p>
          <p>האמור באתר אינו מהווה ייעוץ משפטי או תחליף לו.</p>
          <button
            type="button"
            onClick={() => scrollToHash('#top')}
            className="inline-flex items-center gap-2 self-start transition-colors hover:text-gold-400 sm:self-auto"
          >
            <span>לראש העמוד</span>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
