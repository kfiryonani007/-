import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

/**
 * A soft gold light that trails the pointer across the whole page.
 * Desktop / mouse only — skipped for touch input and reduced motion.
 */
export default function CursorGlow() {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const el = ref.current;
    if (!el) return;

    const setX = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'power3.out' });
    const setY = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'power3.out' });

    let revealed = false;
    const onMove = (e) => {
      if (!revealed) {
        gsap.to(el, { opacity: 1, duration: 0.4 });
        revealed = true;
      }
      setX(e.clientX);
      setY(e.clientY);
    };
    const onLeave = () => gsap.to(el, { opacity: 0, duration: 0.4 });

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return <div ref={ref} className="cursor-glow" style={{ opacity: 0 }} aria-hidden="true" />;
}
