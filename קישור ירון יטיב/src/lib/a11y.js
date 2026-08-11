/**
 * Accessibility widget state — persisted to localStorage and applied as
 * classes/CSS variables on <html> so plain CSS (not React) does the work.
 * This means the settings survive a refresh and apply instantly, and a
 * tiny inline script in index.html applies them before React even mounts
 * (no flash of unstyled content).
 */

export const A11Y_STORAGE_KEY = 'a11y-prefs-v1';

export const FONT_STEPS = [1, 1.125, 1.25, 1.4];

export const defaultA11yPrefs = {
  fontStep: 0, // index into FONT_STEPS
  contrast: false,
  grayscale: false,
  underlineLinks: false,
  readableFont: false,
  reduceMotion: false,
};

export function readA11yPrefs() {
  if (typeof window === 'undefined') return defaultA11yPrefs;
  try {
    const raw = window.localStorage.getItem(A11Y_STORAGE_KEY);
    if (!raw) return defaultA11yPrefs;
    return { ...defaultA11yPrefs, ...JSON.parse(raw) };
  } catch {
    return defaultA11yPrefs;
  }
}

export function writeA11yPrefs(prefs) {
  try {
    window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Storage unavailable (private mode, quota) — settings just won't persist.
  }
}

/** Applies the given prefs to <html> as classes + a CSS variable. Safe to call repeatedly. */
export function applyA11yPrefs(prefs) {
  const root = document.documentElement;
  const scale = FONT_STEPS[prefs.fontStep] ?? 1;
  root.style.setProperty('--a11y-font-scale', String(scale));
  root.classList.toggle('a11y-contrast', !!prefs.contrast);
  root.classList.toggle('a11y-grayscale', !!prefs.grayscale);
  root.classList.toggle('a11y-underline', !!prefs.underlineLinks);
  root.classList.toggle('a11y-readable-font', !!prefs.readableFont);
  root.classList.toggle('a11y-reduce-motion', !!prefs.reduceMotion);
}

/** Whether the visitor has asked for reduced motion — OS setting OR the widget's toggle. */
export function reducedMotionRequested() {
  if (typeof window === 'undefined') return false;
  const osPref = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return osPref || document.documentElement.classList.contains('a11y-reduce-motion');
}
