import { useEffect, useRef } from 'react';
import { marqueeWords } from '../data/firm';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';

/**
 * Copies of the word list laid end to end. Four is enough that the run that
 * wraps around is always already on screen, even on very wide displays.
 */
const RUNS = 4;

/**
 * Endless band of outlined words drifting across the page.
 *
 * It runs on its own clock at a constant speed — it is NOT tied to scroll
 * position. It only plays while the band is actually on screen, so it
 * costs nothing the rest of the time.
 */
export default function Marquee() {
  const trackRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const section = sectionRef.current;
    if (!track || !section || prefersReducedMotion()) return;

    // RTL: the track is anchored to the RIGHT edge and overflows to the
    // LEFT, so the spare copies sit to the left of the window. Moving x
    // NEGATIVE would drag everything away and leave the right side blank —
    // which is exactly the gap this used to show. Travelling POSITIVE walks
    // the off-screen copies in from the left, so the band is never empty.
    const runWidth = track.scrollWidth / RUNS;
    if (!runWidth) return;

    const tween = gsap.to(track, {
      x: `+=${runWidth}`,
      duration: 26,
      ease: 'none',
      repeat: -1,
      modifiers: {
        // Wrapping by exactly one run lands an identical copy in place.
        x: (value) => `${parseFloat(value) % runWidth}px`,
      },
    });

    // Only animate while visible.
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => (self.isActive ? tween.play() : tween.pause()),
    });

    if (!trigger.isActive) tween.pause();

    return () => {
      trigger.kill();
      tween.kill();
    };
  }, []);

  const run = (key) => (
    <div key={key} className="flex shrink-0" aria-hidden={key !== 0}>
      {marqueeWords.map((word, i) => (
        <span key={`${key}-${i}`} className="flex shrink-0 items-center">
          <span className="text-outline px-8 font-display text-[clamp(2rem,5vw,4.5rem)] leading-none">
            {word}
          </span>
          <span className="h-2 w-2 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />
        </span>
      ))}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden border-y border-white/10 bg-ink-950 py-10 sm:py-14"
      aria-label="תחומי העיסוק של המשרד"
    >
      <div ref={trackRef} className="marquee-track">
        {Array.from({ length: RUNS }, (_, i) => run(i))}
      </div>
    </section>
  );
}
