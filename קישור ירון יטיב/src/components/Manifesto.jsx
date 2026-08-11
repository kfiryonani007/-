import { useEffect, useRef } from 'react';
import { manifesto } from '../data/firm';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';
import SplitHeading from './SplitHeading';

/**
 * The "who we actually are" block — long-form copy, then a set of
 * capability statements that wipe in one after another.
 */
export default function Manifesto() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const paras = section.querySelectorAll('[data-para]');
    const caps = section.querySelectorAll('[data-cap]');

    if (prefersReducedMotion()) return;

    // Hide from JS rather than in the markup, so the copy stays readable
    // if scripting fails or a trigger never fires.
    gsap.set(paras, { autoAlpha: 0, y: 30 });
    gsap.set(caps, { autoAlpha: 0, y: 40 });

    const triggers = [];

    triggers.push(
      ScrollTrigger.create({
        trigger: section,
        start: 'top 75%',
        once: true,
        onEnter: () =>
          gsap.to(paras, {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.15,
          }),
      })
    );

    triggers.push(
      ScrollTrigger.create({
        trigger: section.querySelector('[data-caps]'),
        start: 'top 80%',
        once: true,
        onEnter: () =>
          gsap.to(caps, {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.12,
          }),
      })
    );

    // Capability cards drift laterally as the section passes — a small
    // sideways counter-motion against the vertical scroll.
    const capList = section.querySelector('[data-caps]');
    if (capList) {
      triggers.push(
        ScrollTrigger.create({
          trigger: capList,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
          onUpdate: (self) => {
            const shift = (self.progress - 0.5) * 120;
            caps.forEach((cap, i) => {
              gsap.set(cap, { x: i % 2 === 0 ? shift : -shift });
            });
          },
        })
      );
    }

    return () => triggers.forEach((t) => t.kill());
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-ink-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[100rem] px-5 sm:px-8">
        <p className="eyebrow">{'{ מי אנחנו. }'}</p>

        <SplitHeading
          outline="לא רק"
          solid="משרד עורכי דין."
          size="text-[clamp(2rem,5vw,4rem)]"
          className="mt-4"
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          {manifesto.paragraphs.map((text, i) => (
            <p
              key={i}
              data-para
              className={`leading-relaxed text-marble-100/85 ${
                i === 0
                  ? 'font-display text-[clamp(1.35rem,2.4vw,2rem)] leading-[1.5] text-marble-50'
                  : 'text-lg lg:mt-2'
              }`}
            >
              {text}
            </p>
          ))}
        </div>

        <ul data-caps className="mt-20 grid gap-px border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {manifesto.capabilities.map((cap, i) => (
            <li
              key={cap}
              data-cap
              className="border-b border-white/10 py-8 sm:border-l sm:border-white/10 sm:px-7 sm:first:pr-0"
            >
              <span className="font-sans text-xs tabular-nums text-gold-500/70">
                0{i + 1}
              </span>
              <p className="mt-4 font-display text-xl leading-snug text-marble-50">
                {cap}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
