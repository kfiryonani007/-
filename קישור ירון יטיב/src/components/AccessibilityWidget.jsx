import { useEffect, useRef, useState } from 'react';
import {
  Accessibility,
  X,
  Plus,
  Minus,
  Contrast,
  SunMedium,
  Underline,
  Type,
  PauseCircle,
  RotateCcw,
} from 'lucide-react';
import { firm } from '../data/firm';
import {
  FONT_STEPS,
  defaultA11yPrefs,
  readA11yPrefs,
  writeA11yPrefs,
  applyA11yPrefs,
} from '../lib/a11y';

/**
 * Accessibility toolbar — a floating trigger that opens a panel of real,
 * working controls (not a decorative badge). Font size, contrast,
 * grayscale, link underlining and a readable-font override apply live;
 * "עצירת אנימציות" reloads the page because the site's scroll animations
 * (GSAP ScrollTrigger, Lenis) are wired up once at mount and can't be
 * safely torn down mid-session.
 *
 * Aimed at Israeli accessibility practice (תקן 5568 / WCAG 2.0 AA): a
 * persistent, keyboard-operable toolbar with these specific controls is
 * the standard shape of an accessibility statement's "how to use" section.
 * This widget provides genuine functionality; it is not itself a
 * certification, which requires a real audit — see the note in the panel.
 */
export default function AccessibilityWidget({ hidden = false }) {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState(defaultA11yPrefs);
  const panelRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    setPrefs(readA11yPrefs());
  }, []);

  const update = (patch) => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      writeA11yPrefs(next);
      applyA11yPrefs(next);
      return next;
    });
  };

  const toggleMotion = () => {
    const next = { ...prefs, reduceMotion: !prefs.reduceMotion };
    writeA11yPrefs(next);
    // Animations are set up once at mount by several components, so the
    // only reliable way to actually stop (or restore) them is a reload.
    window.location.reload();
  };

  const reset = () => {
    writeA11yPrefs(defaultA11yPrefs);
    applyA11yPrefs(defaultA11yPrefs);
    setPrefs(defaultA11yPrefs);
  };

  // Escape to close + focus trap while open.
  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector('button, [href]')?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab') return;
      const focusables = panelRef.current?.querySelectorAll('button, [href]');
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
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const fontLabel =
    prefs.fontStep === 0 ? 'רגיל' : `${Math.round(FONT_STEPS[prefs.fontStep] * 100)}%`;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="a11y-panel"
        aria-label="תפריט נגישות"
        className={`fixed bottom-5 left-5 z-[55] flex h-14 w-14 items-center justify-center rounded-full bg-gold-500 text-ink-950 shadow-[0_4px_20px_rgba(0,0,0,0.4)] transition-all duration-300 hover:bg-gold-400 ${
          hidden ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <Accessibility className="h-7 w-7" aria-hidden="true" strokeWidth={2} />
      </button>

      {open && (
        <div
          ref={panelRef}
          id="a11y-panel"
          role="dialog"
          aria-modal="false"
          aria-label="הגדרות נגישות"
          className="fixed bottom-24 left-5 z-[55] w-[calc(100vw-2.5rem)] max-w-sm rounded-sm border border-white/15 bg-ink-900 p-5 shadow-2xl sm:w-96"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl text-marble-50">נגישות</h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="סגירת תפריט נגישות"
              className="rounded-sm p-1 text-marble-200 transition-colors hover:text-gold-400"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 space-y-3">
            {/* Font size */}
            <div className="flex items-center justify-between rounded-sm border border-white/10 px-4 py-3">
              <span className="flex items-center gap-2 text-sm text-marble-100">
                <Type className="h-4 w-4 text-gold-400" aria-hidden="true" />
                גודל טקסט
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => update({ fontStep: Math.max(0, prefs.fontStep - 1) })}
                  disabled={prefs.fontStep === 0}
                  aria-label="הקטנת טקסט"
                  className="flex h-8 w-8 items-center justify-center rounded-sm border border-white/15 text-marble-100 transition-colors hover:border-gold-400 hover:text-gold-400 disabled:opacity-30"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="w-11 text-center text-sm tabular-nums text-marble-200/80">
                  {fontLabel}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    update({ fontStep: Math.min(FONT_STEPS.length - 1, prefs.fontStep + 1) })
                  }
                  disabled={prefs.fontStep === FONT_STEPS.length - 1}
                  aria-label="הגדלת טקסט"
                  className="flex h-8 w-8 items-center justify-center rounded-sm border border-white/15 text-marble-100 transition-colors hover:border-gold-400 hover:text-gold-400 disabled:opacity-30"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <ToggleRow
              icon={Contrast}
              label="ניגודיות גבוהה"
              active={prefs.contrast}
              onClick={() => update({ contrast: !prefs.contrast })}
            />
            <ToggleRow
              icon={SunMedium}
              label="גווני אפור"
              active={prefs.grayscale}
              onClick={() => update({ grayscale: !prefs.grayscale })}
            />
            <ToggleRow
              icon={Underline}
              label="הדגשת קישורים"
              active={prefs.underlineLinks}
              onClick={() => update({ underlineLinks: !prefs.underlineLinks })}
            />
            <ToggleRow
              icon={Type}
              label="פונט קריא"
              active={prefs.readableFont}
              onClick={() => update({ readableFont: !prefs.readableFont })}
            />
            <ToggleRow
              icon={PauseCircle}
              label="עצירת אנימציות"
              active={prefs.reduceMotion}
              onClick={toggleMotion}
            />

            <button
              type="button"
              onClick={reset}
              className="flex w-full items-center justify-center gap-2 rounded-sm border border-white/10 py-2.5 text-sm text-marble-200/80 transition-colors hover:border-gold-400 hover:text-gold-400"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              איפוס הגדרות
            </button>
          </div>

          <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-marble-200/60">
            אנו פועלים להנגיש את האתר בהתאם להנחיות WCAG 2.0 ברמה AA ותקן
            ישראלי 5568. נתקלתם בבעיית נגישות?{' '}
            <a href={`mailto:${firm.email}`} className="text-gold-400 hover:underline">
              כתבו לנו
            </a>{' '}
            או התקשרו{' '}
            <a href={firm.phone.href} dir="ltr" className="text-gold-400 hover:underline">
              {firm.phone.display}
            </a>
            .
          </p>
        </div>
      )}
    </>
  );
}

function ToggleRow({ icon: Icon, label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      role="switch"
      aria-checked={active}
      className={`flex w-full items-center justify-between rounded-sm border px-4 py-3 text-sm transition-colors ${
        active
          ? 'border-gold-500 bg-gold-500/10 text-gold-300'
          : 'border-white/10 text-marble-100 hover:border-white/25'
      }`}
    >
      <span className="flex items-center gap-2">
        <Icon className="h-4 w-4" aria-hidden="true" />
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`flex h-5 w-9 items-center rounded-full p-0.5 transition-colors ${
          active ? 'bg-gold-500' : 'bg-white/15'
        }`}
      >
        <span
          className={`h-4 w-4 rounded-full bg-ink-950 transition-transform ${
            active ? '-translate-x-4' : 'translate-x-0'
          }`}
        />
      </span>
    </button>
  );
}
