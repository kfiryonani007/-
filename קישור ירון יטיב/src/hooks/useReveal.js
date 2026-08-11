import { useEffect, useRef } from 'react';

/**
 * Adds `is-visible` to the element (and any `.reveal` descendants) the first
 * time it scrolls into view. Staggers children slightly for a calm cascade.
 */
export function useReveal({ stagger = 90 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = [el, ...el.querySelectorAll('.reveal')].filter((node) =>
      node.classList.contains('reveal')
    );

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      targets.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = targets.indexOf(entry.target);
          entry.target.style.transitionDelay = `${Math.max(index, 0) * stagger}ms`;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    targets.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [stagger]);

  return ref;
}
