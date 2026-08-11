import { useEffect, useRef } from 'react';
import { Home, Gavel, Stamp, ArrowLeft } from 'lucide-react';
import { services } from '../data/firm';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';
import { scrollToHash } from '../hooks/useLenis';
import SplitHeading from './SplitHeading';

const icons = { Home, Gavel, Stamp };

/**
 * Practice areas as full-width editorial rows: oversized numeral, title,
 * and body. Each row wipes up as it enters, and lifts on hover.
 */
export default function Services() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const rows = section.querySelectorAll('[data-row]');

    if (prefersReducedMotion()) return;

    // Hide from JS rather than in the markup, so the copy stays readable
    // if scripting fails or a trigger never fires.
    gsap.set(rows, { autoAlpha: 0, y: 60 });

    const triggers = [...rows].map((row) =>
      ScrollTrigger.create({
        trigger: row,
        start: 'top 85%',
        once: true,
        onEnter: () =>
          gsap.to(row, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out' }),
      })
    );

    return () => triggers.forEach((t) => t.kill());
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-ink-900 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[100rem] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">{'{ תחומי עיסוק. }'}</p>
            <SplitHeading
              outline="התחומים שבהם"
              solid="אנחנו מלווים."
              size="text-[clamp(2rem,5vw,4rem)]"
              className="mt-4"
            />
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToHash('#contact');
            }}
            className="group inline-flex items-center gap-2 text-sm tracking-[0.2em] text-marble-200 transition-colors hover:text-gold-400"
          >
            <span>לשיחת ייעוץ</span>
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="mt-16 border-t border-white/10">
          {services.map((service) => {
            const Icon = icons[service.icon];
            return (
              <article
                key={service.id}
                data-row
                className="group border-b border-white/10 py-10 transition-colors duration-500 hover:bg-white/[0.03] sm:py-14"
              >
                <div className="grid gap-6 lg:grid-cols-[auto_1fr_1.15fr] lg:items-start lg:gap-12">
                  <span className="text-outline-gold font-display text-5xl leading-none transition-colors duration-500 group-hover:!text-gold-500 sm:text-7xl">
                    {service.number}
                  </span>

                  <div>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm border border-white/15 text-gold-400 transition-colors duration-500 group-hover:border-gold-500 group-hover:bg-gold-500 group-hover:text-ink-950">
                      <Icon className="h-6 w-6" aria-hidden="true" strokeWidth={1.5} />
                    </span>
                    <p className="eyebrow mt-5">{service.tag}</p>
                    <SplitHeading
                      outline={service.titleOutline}
                      solid={service.titleSolid}
                      as="h3"
                      size="text-[clamp(1.6rem,3vw,2.5rem)]"
                      className="mt-3"
                    />
                  </div>

                  <p className="text-lg leading-relaxed text-marble-100/75">
                    {service.body}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
