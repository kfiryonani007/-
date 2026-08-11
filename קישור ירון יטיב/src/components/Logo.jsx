import { useState } from 'react';
import { firm } from '../data/firm';

/**
 * Firm logo. The gold monogram and Hebrew wordmark are both recolored to
 * read directly on dark backgrounds (the wordmark was originally near-black
 * in the source artwork, so it's been remapped to white) — the whole site
 * is dark, so the logo never needs a light plate behind it.
 *
 * Falls back to a typographic monogram if the image file is missing, so
 * the layout never breaks during setup.
 */
export default function Logo({ className = '' }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`font-display leading-none tracking-tight text-gold-500 ${className}`}
        aria-label={`הלוגו של ${firm.nameFull}`}
      >
        Y/B
      </span>
    );
  }

  return (
    <img
      src={`${import.meta.env.BASE_URL}assets/logo.png`}
      alt={`הלוגו של ${firm.nameFull}`}
      onError={() => setFailed(true)}
      className={`${className} object-contain`}
      width="1392"
      height="1446"
    />
  );
}
