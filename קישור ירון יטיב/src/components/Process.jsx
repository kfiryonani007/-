import { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { processSteps, firm } from '../data/firm';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';
import SplitHeading from './SplitHeading';

/**
 * The four stages of a matter, told as a sequence of FULL-SCREEN panels.
 *
 * The section pins and the whole track — heading panel included — slides
 * sideways as one piece, so the entire view travels together rather than
 * text drifting away from a stationary heading. Once the last panel lands,
 * the pin releases and normal vertical scrolling resumes.
 *
 * RTL note: the track starts flush right and later panels sit off-screen to
 * the LEFT, so progress translates x in the POSITIVE direction.
 *
 * Reduced motion gets a plain vertical list instead — see StackedProcess.
 */
export default function Process() {
  const reduced = useState(prefersReducedMotion())[0];
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const railRef = useRef(null);

  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    // Panels are sized from the element's own width rather than 100vw, so a
    // vertical scrollbar can't make each panel a few pixels too wide.
    //
    // They're also kept NARROWER than the viewport on purpose: the next
    // panel is always already edging into view as the current one leaves,
    // so the screen is never momentarily blank between panels.
    const setPanelWidth = () => {
      const w = section.clientWidth;
      const ratio = w >= 1024 ? 0.78 : 0.86;
      section.style.setProperty('--panel-w', `${Math.round(w * ratio)}px`);
    };
    setPanelWidth();

    const ctx = gsap.context(() => {
      const getDistance = () => Math.max(track.scrollWidth - section.clientWidth, 0);

      const tween = gsap.to(track, { x: getDistance, ease: 'none' });

      ScrollTrigger.create({
        animation: tween,
        trigger: section,
        start: 'top top',
        // One viewport of scrolling per viewport of travel — no rubber-banding.
        end: () => `+=${getDistance()}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefreshInit: setPanelWidth,
        onUpdate: (self) => {
          if (railRef.current) {
            railRef.current.style.transform = `scaleX(${self.progress})`;
          }
        },
      });
    }, section);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [reduced]);

  if (reduced) return <StackedProcess />;

  const panelClass =
    'flex h-[82vh] shrink-0 flex-col justify-center rounded-sm border border-white/10 bg-white/[0.02] px-7 sm:px-12 w-[var(--panel-w,86vw)]';

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/10 bg-ink-950"
    >
      <div ref={trackRef} className="flex h-screen items-center gap-5 px-5 sm:gap-7 sm:px-8">
        {/* Panel 0 — the heading travels with everything else */}
        <div className={panelClass}>
          <div className="w-full">
            <p className="eyebrow">{'{ התהליך. }'}</p>
            <SplitHeading
              outline="איך תיק"
              solid="מתנהל אצלנו."
              size="text-[clamp(2.5rem,7vw,6rem)]"
              className="mt-4"
            />
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-marble-100/75">
              ארבעה שלבים, בלי הפתעות ובלי ז׳רגון מיותר. אתם יודעים בכל רגע
              נתון היכן הדברים עומדים ומה השלב הבא.
            </p>
            <p className="mt-10 inline-flex items-center gap-3 text-xs tracking-[0.25em] text-gold-400">
              המשיכו לגלול
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </p>
          </div>
        </div>

        {/* Panels 1–4 — one stage each */}
        {processSteps.map((step) => (
          <article key={step.id} className={panelClass}>
            <div className="grid w-full gap-6 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14">
              <span className="text-outline-gold font-display text-[clamp(3.5rem,10vw,9rem)] leading-none">
                {step.number}
              </span>

              <div>
                <p className="eyebrow">{step.tag}</p>
                <SplitHeading
                  outline={step.titleOutline}
                  solid={step.titleSolid}
                  as="h3"
                  size="text-[clamp(2rem,5.5vw,4.5rem)]"
                  className="mt-3"
                  reveal="none"
                />
                <p className="mt-7 text-lg leading-relaxed text-marble-100/75 sm:text-xl">
                  {step.body}
                </p>
              </div>
            </div>
          </article>
        ))}

        {/* Closing panel */}
        <div className={`${panelClass} !border-gold-500/40 !bg-gold-500/[0.06]`}>
          <div className="w-full">
            <p className="eyebrow">{'{ מכאן ממשיכים. }'}</p>
            <SplitHeading
              outline="יש לכם שאלה?"
              solid="בואו נדבר."
              size="text-[clamp(2.5rem,7vw,6rem)]"
              className="mt-4"
              reveal="none"
            />
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-marble-100/75">
              שיחה ראשונה היא הדרך המהירה ביותר להבין איפה אתם עומדים ומה
              האפשרויות שלכם.
            </p>
            <a
              href={firm.phone.href}
              dir="ltr"
              className="mt-10 inline-flex w-fit items-center gap-3 rounded-sm bg-gold-500 px-8 py-4 font-display text-2xl text-ink-950 transition-colors duration-300 hover:bg-gold-400 sm:text-3xl"
            >
              {firm.phone.display}
            </a>
          </div>
        </div>
      </div>

      {/* Lateral progress rail, fixed to the bottom of the pinned view */}
      <div className="pointer-events-none absolute inset-x-0 bottom-8 px-5 sm:px-8">
        <div className="mx-auto max-w-[100rem]">
          <div className="h-px w-full bg-white/15">
            <div
              ref={railRef}
              className="h-full w-full origin-right bg-gold-500"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/** prefers-reduced-motion fallback: the same content, stacked vertically. */
function StackedProcess() {
  return (
    <section
      id="process"
      className="relative border-t border-white/10 bg-ink-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[100rem] px-5 sm:px-8">
        <p className="eyebrow">{'{ התהליך. }'}</p>
        <SplitHeading
          outline="איך תיק"
          solid="מתנהל אצלנו."
          size="text-[clamp(2rem,4.5vw,3.75rem)]"
          className="mt-4"
          reveal="none"
        />
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-marble-100/75">
          ארבעה שלבים, בלי הפתעות ובלי ז׳רגון מיותר.
        </p>

        <ol className="mt-16 border-t border-white/10">
          {processSteps.map((step) => (
            <li key={step.id} className="border-b border-white/10 py-10">
              <div className="grid gap-6 lg:grid-cols-[auto_1fr] lg:gap-16">
                <span className="text-outline-gold font-display text-6xl leading-none">
                  {step.number}
                </span>
                <div className="max-w-2xl">
                  <p className="eyebrow">{step.tag}</p>
                  <h3 className="mt-3 font-display text-3xl text-marble-50">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-marble-100/75">
                    {step.body}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
