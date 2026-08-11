import { useEffect, useRef } from 'react';
import { MapPin } from 'lucide-react';
import Logo from './Logo';
import { firm, mapsLink } from '../data/firm';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';
import SplitHeading from './SplitHeading';

export default function About() {
  const sectionRef = useRef(null);
  const plateRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const items = section.querySelectorAll('[data-fade]');

    if (prefersReducedMotion()) return;

    // Hide from JS rather than in the markup, so the copy stays readable
    // if scripting fails or a trigger never fires.
    gsap.set(items, { autoAlpha: 0, y: 34 });

    const triggers = [
      ScrollTrigger.create({
        trigger: section,
        start: 'top 78%',
        once: true,
        onEnter: () =>
          gsap.to(items, {
            autoAlpha: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            stagger: 0.12,
          }),
      }),
    ];

    if (plateRef.current) {
      triggers.push(
        ScrollTrigger.create({
          trigger: plateRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            gsap.set(plateRef.current, { y: (self.progress - 0.5) * -50 });
          },
        })
      );
    }

    return () => triggers.forEach((t) => t.kill());
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-ink-900 py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-[100rem] gap-14 px-5 sm:px-8 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-24">
        <div>
          <p data-fade className="eyebrow">
            {'{ אודות המשרד. }'}
          </p>

          <SplitHeading
            outline="משרד עורכי דין"
            solid="באשקלון."
            size="text-[clamp(2rem,4.5vw,3.75rem)]"
            className="mt-4"
          />

          <div data-fade className="mt-8 space-y-6 text-lg leading-relaxed text-marble-100/80">
            <p>
              משרד עורכי הדין {firm.name} פועל מאשקלון ומתמחה בליווי משפטי
              בעסקאות נדל״ן, לצד ייצוג בהליכי כינוס נכסים ומכירות ממוסדות
              וכונסים, ושירותי נוטריון.
            </p>
            <p>
              <strong className="font-semibold text-marble-50">{firm.partner}</strong>{' '}
              מתמחה בליווי משפטי בעסקאות נדל״ן זה למעלה מעשר שנים, ומביא לכל
              עסקה ניסיון מעשי וידע מעמיק בתחום המקרקעין. הלקוחות מלווים באופן
              אישי — מהפגישה הראשונה ועד סיום הטיפול.
            </p>
            <p>
              המשרד ממוקם ברחוב היצול 14 באשקלון, ומשרת לקוחות באשקלון
              ובאזור הדרום.
            </p>
          </div>

          <a
            data-fade
            href={mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-2 text-base text-gold-400 transition-colors hover:text-gold-300"
          >
            <MapPin className="h-5 w-5" aria-hidden="true" />
            <span>
              {firm.address.line1}, {firm.address.line2}
            </span>
          </a>
        </div>

        <div data-fade className="flex justify-center lg:justify-end">
          <div ref={plateRef} className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-8 rounded-sm border border-white/10"
            />
            <Logo className="relative h-64 w-64 sm:h-80 sm:w-80" />
          </div>
        </div>
      </div>
    </section>
  );
}
