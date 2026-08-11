import { useEffect, useRef } from 'react';
import { Quote } from 'lucide-react';
import { testimonials } from '../data/firm';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';

/**
 * Client testimonials.
 *
 * Renders nothing while `testimonials` is empty — see the note in
 * src/data/firm.js. Add real, consented quotes there and this section
 * appears automatically, already styled and animated.
 */
export default function Testimonials() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = section.querySelectorAll('[data-card]');
    if (!cards.length) return;

    if (prefersReducedMotion()) return;

    // Hide from JS rather than in the markup, so quotes stay readable
    // if scripting fails or a trigger never fires.
    gsap.set(cards, { autoAlpha: 0, y: 50 });

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 78%',
      once: true,
      onEnter: () =>
        gsap.to(cards, {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          stagger: 0.12,
        }),
    });

    return () => trigger.kill();
  }, []);

  if (!testimonials.length) return null;

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-ink-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[100rem] px-5 sm:px-8">
        <p className="eyebrow">{'{ לקוחות מספרים. }'}</p>
        <h2 className="mt-4 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.05]">
          מה אומרים עלינו.
        </h2>

        <div className="mt-16 grid gap-px border-t border-white/10 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.id}
              data-card
              className="border-b border-white/10 p-8 sm:border-l sm:border-white/10"
            >
              <Quote className="h-7 w-7 text-gold-500/60" aria-hidden="true" strokeWidth={1.5} />
              <blockquote className="mt-6 font-display text-xl leading-snug text-marble-50">
                {item.quote}
              </blockquote>
              <figcaption className="mt-6 text-sm text-marble-200/70">
                <span className="block font-semibold text-marble-100">{item.name}</span>
                {item.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
