import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';

/**
 * The site's signature heading: a hollow outlined line stacked over a
 * solid one. Both lines wipe up out of their masks when scrolled into view.
 *
 * `as` picks the tag (h1 on the hero, h2 elsewhere).
 */
export default function SplitHeading({
  outline,
  solid,
  as: Tag = 'h2',
  className = '',
  size = 'text-[clamp(2.25rem,6vw,5.5rem)]',
  // 'scroll' waits for the heading to enter view, 'load' plays once on
  // mount, 'none' skips the wipe entirely — used inside containers that
  // already handle their own show/hide (the pinned hero stages).
  reveal = 'scroll',
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || reveal === 'none') return;

    const lines = el.querySelectorAll('.line-mask > span');

    // Hidden from JS, never in the markup, so the heading survives a
    // scripting failure.
    gsap.set(lines, { yPercent: 115 });

    const play = () =>
      gsap.to(lines, {
        yPercent: 0,
        duration: 1.1,
        ease: 'power4.out',
        stagger: 0.12,
      });

    if (reveal === 'load') {
      const call = gsap.delayedCall(0.25, play);
      return () => call.kill();
    }

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: play,
    });

    return () => trigger.kill();
  }, [reveal]);

  return (
    <Tag ref={ref} className={`font-display leading-[0.92] ${size} ${className}`}>
      <span className="line-mask">
        <span className="text-outline block">{outline}</span>
      </span>
      <span className="line-mask">
        <span className="block text-marble-50">{solid}</span>
      </span>
    </Tag>
  );
}
