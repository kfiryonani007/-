import { useEffect, useRef, useState } from 'react';
import { Phone, ArrowLeft, ChevronDown } from 'lucide-react';
import { firm, services, heroHeadline, edgeLinks } from '../data/firm';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';
import { useMagnetic } from '../hooks/useMagnetic';
import GoldenGrid from './GoldenGrid';
import SplitHeading from './SplitHeading';
import { scrollToHash } from '../hooks/useLenis';

// Narrative beats revealed while the courtroom footage scrubs forward.
// Progress ranges are fractions of the pinned scroll range (0 -> 1).
const stages = [
  { id: 'intro', from: 0, to: 0.14 },
  { id: 'service-0', from: 0.16, to: 0.4 },
  { id: 'service-1', from: 0.42, to: 0.66 },
  { id: 'service-2', from: 0.68, to: 0.86 },
  { id: 'contact', from: 0.88, to: 1 },
];

export default function Hero() {
  const reduced = useState(prefersReducedMotion())[0];
  const wrapperRef = useRef(null);
  const videoRef = useRef(null);
  const progressFillRef = useRef(null);
  const scrollCueRef = useRef(null);
  const timeLabelRef = useRef(null);
  const stageElsRef = useRef({});
  const activeStageRef = useRef('intro');
  const durationRef = useRef(0);
  const introRef = useRef(null);
  const callBtnRef = useMagnetic(0.25);
  const contactBtnRef = useMagnetic(0.3);

  const setStageRef = (id) => (el) => {
    if (el) stageElsRef.current[id] = el;
  };

  // Opening title sequence: lines wipe up from their masks on load.
  useEffect(() => {
    if (reduced) return;
    const intro = introRef.current;
    if (!intro) return;

    const lines = intro.querySelectorAll('.line-mask > span');
    const rest = intro.querySelectorAll('[data-intro-fade]');

    // Hide from JS rather than in the markup, so the headline and CTAs
    // stay visible if scripting fails.
    gsap.set(lines, { yPercent: 115 });
    gsap.set(rest, { autoAlpha: 0, y: 20 });

    const tl = gsap.timeline({ delay: 0.25 });
    tl.to(lines, {
      yPercent: 0,
      duration: 1.1,
      ease: 'power4.out',
      stagger: 0.12,
    }).to(
      rest,
      { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1 },
      '-=0.55'
    );

    return () => tl.kill();
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;

    const wrapper = wrapperRef.current;
    const video = videoRef.current;
    if (!wrapper || !video) return;

    const showStage = (id) => {
      if (activeStageRef.current === id) return;
      const prevEl = stageElsRef.current[activeStageRef.current];
      const nextEl = stageElsRef.current[id];
      activeStageRef.current = id;

      if (prevEl) {
        gsap.to(prevEl, { autoAlpha: 0, y: -18, duration: 0.35, ease: 'power2.in' });
      }
      if (nextEl) {
        gsap.fromTo(
          nextEl,
          { autoAlpha: 0, y: 28 },
          { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power3.out', delay: 0.08 }
        );
      }
    };

    const onMeta = () => {
      durationRef.current = video.duration || 0;
    };
    video.addEventListener('loadedmetadata', onMeta);
    if (video.readyState >= 1) onMeta();

    const format = (seconds) => {
      const s = Math.max(0, Math.floor(seconds));
      return `0:${String(s).padStart(2, '0')}`;
    };

    const trigger = ScrollTrigger.create({
      trigger: wrapper,
      start: 'top top',
      end: () => `+=${Math.max(wrapper.offsetHeight - window.innerHeight, 1)}`,
      scrub: 0.4,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const p = self.progress;
        const duration = durationRef.current;

        if (duration) {
          const t = p * duration;
          video.currentTime = t;
          if (timeLabelRef.current) {
            timeLabelRef.current.textContent = `${format(t)} / ${format(duration)}`;
          }
        }

        if (progressFillRef.current) {
          progressFillRef.current.style.transform = `scaleX(${p})`;
        }
        if (scrollCueRef.current) {
          scrollCueRef.current.style.opacity = p < 0.04 ? String(1 - p / 0.04) : '0';
        }

        const stage =
          stages.find((s) => p >= s.from && p < s.to) ??
          (p >= 1 ? stages[stages.length - 1] : null);
        if (stage) showStage(stage.id);
      },
    });

    return () => {
      trigger.kill();
      video.removeEventListener('loadedmetadata', onMeta);
    };
  }, [reduced]);

  if (reduced) return <StaticHero />;

  return (
    <section id="top" ref={wrapperRef} className="relative h-[340vh] sm:h-[400vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-ink-950">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={`${import.meta.env.BASE_URL}assets/hero.mp4`}
          poster={`${import.meta.env.BASE_URL}assets/hero-poster.jpg`}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />

        {/* Scrim. This footage is bright (mid-tone ~105/255 behind the
            copy), and the headline is a thin 1.5px outline, so it needs a
            heavier wash than dark footage would. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/55 to-ink-950/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-ink-950/80 via-transparent to-transparent"
        />
        {/* Side scrim on the reading edge — RTL copy starts at the right. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-ink-950/45 via-ink-950/15 to-transparent"
        />

        <GoldenGrid className="text-white/10" />

        {/* Vertical edge links — Loft-style. The vertical writing mode sits
            on each link, not the list: inside a vertical writing mode a
            flex column would run horizontally and overflow the rail. */}
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-16 items-center justify-center lg:flex">
          <ul className="pointer-events-auto flex flex-col items-center gap-10">
            {edgeLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToHash(link.href);
                  }}
                  className="block rotate-180 text-xs tracking-[0.28em] text-marble-200/70 transition-colors duration-300 hover:text-gold-400 [writing-mode:vertical-rl]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto flex h-full max-w-[100rem] items-center px-5 sm:px-8 lg:pl-24">
          <div className="relative w-full">
            {/* Stage: opening title */}
            <div ref={setStageRef('intro')} className="w-full">
              <div ref={introRef}>
                <p data-intro-fade className="eyebrow">
                  {`{ ${firm.city}. }`}
                </p>

                <h1 className="mt-5 font-display text-[clamp(2.75rem,8vw,7rem)] leading-[0.92]">
                  <span className="line-mask">
                    <span className="text-outline block">{heroHeadline.outline}</span>
                  </span>
                  <span className="line-mask">
                    <span className="block text-marble-50">{heroHeadline.solid}</span>
                  </span>
                </h1>

                <p
                  data-intro-fade
                  className="mt-8 max-w-xl text-lg leading-relaxed text-marble-100/85"
                >
                  {firm.partner} מתמחה בליווי משפטי בעסקאות נדל״ן זה למעלה
                  מעשר שנים — לצד ייצוג בהליכי כינוס נכסים ושירותי נוטריון.
                </p>

                <div data-intro-fade className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <a
                    ref={callBtnRef}
                    href={firm.phone.href}
                    className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-gold-500 px-7 py-4 text-base font-semibold text-ink-950 transition-colors duration-300 hover:bg-gold-400"
                  >
                    <Phone className="h-5 w-5" aria-hidden="true" />
                    <span>התקשרו עכשיו</span>
                    <span dir="ltr">{firm.phone.display}</span>
                  </a>

                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToHash('#contact');
                    }}
                    className="group inline-flex items-center justify-center gap-2 rounded-sm border border-white/25 px-7 py-4 text-base font-semibold text-marble-50 transition-colors duration-300 hover:border-gold-400 hover:text-gold-400"
                  >
                    <span>דברו איתנו</span>
                    <ArrowLeft
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* Stages: practice areas, revealed while the footage scrubs */}
            {services.map((service, i) => (
              <div
                key={service.id}
                ref={setStageRef(`service-${i}`)}
                className="invisible absolute inset-0 flex items-center opacity-0"
              >
                <div className="max-w-2xl">
                  <p className="eyebrow">{service.tag}</p>
                  <SplitHeading
                    outline={service.titleOutline}
                    solid={service.titleSolid}
                    size="text-[clamp(2rem,5.5vw,4.5rem)]"
                    className="mt-4"
                    reveal="none"
                  />
                  <p className="mt-6 max-w-lg text-lg leading-relaxed text-marble-100/80">
                    {service.body.split('. ').slice(0, 2).join('. ')}.
                  </p>
                  <span className="text-outline-gold mt-8 block font-display text-6xl">
                    {service.number}
                  </span>
                </div>
              </div>
            ))}

            {/* Stage: contact — timed to land on the closing handshake frame */}
            <div
              ref={setStageRef('contact')}
              className="invisible absolute inset-0 flex items-center opacity-0"
            >
              <div className="max-w-2xl">
                <p className="eyebrow">{'{ נעים להכיר. }'}</p>
                <SplitHeading
                  outline="בואו נתחיל"
                  solid="בשיחה."
                  size="text-[clamp(2rem,5.5vw,4.5rem)]"
                  className="mt-4"
                  reveal="none"
                />
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-marble-100/80">
                  {firm.address.line1}, {firm.address.line2}
                </p>
                <a
                  ref={contactBtnRef}
                  href={firm.phone.href}
                  dir="ltr"
                  className="mt-8 inline-flex items-center gap-3 font-display text-3xl text-gold-400 transition-colors hover:text-gold-300 sm:text-4xl"
                >
                  {firm.phone.display}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Video timeline readout + progress bar (Loft-style chrome) */}
        <div className="absolute inset-x-0 bottom-0 px-5 pb-6 sm:px-8">
          <div className="mx-auto flex max-w-[100rem] items-center gap-4">
            <span
              ref={timeLabelRef}
              dir="ltr"
              className="shrink-0 font-sans text-xs tabular-nums text-marble-200/70"
            >
              0:00 / 0:10
            </span>
            <div className="h-px flex-1 bg-white/20">
              <div
                ref={progressFillRef}
                className="h-full origin-right bg-gold-400"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </div>
        </div>

        <div
          ref={scrollCueRef}
          className="pointer-events-none absolute inset-x-0 bottom-16 flex flex-col items-center gap-2 text-marble-100/70 transition-opacity"
        >
          <span className="text-[11px] tracking-[0.3em]">גללו לחקור</span>
          <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

// prefers-reduced-motion fallback: a calm, static hero with no scroll-driven motion.
function StaticHero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink-950">
      <img
        src={`${import.meta.env.BASE_URL}assets/hero-poster.jpg`}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/55 to-ink-950/40"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-l from-ink-950/45 via-ink-950/15 to-transparent"
      />
      <GoldenGrid className="text-white/10" />

      <div className="relative mx-auto max-w-[100rem] px-5 py-32 sm:px-8 sm:py-40">
        <p className="eyebrow">{`{ ${firm.city}. }`}</p>
        <h1 className="mt-5 font-display text-[clamp(2.75rem,8vw,7rem)] leading-[0.92]">
          <span className="text-outline block">{heroHeadline.outline}</span>
          <span className="block text-marble-50">{heroHeadline.solid}</span>
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-marble-100/85">
          {firm.partner} מתמחה בליווי משפטי בעסקאות נדל״ן זה למעלה מעשר שנים —
          לצד ייצוג בהליכי כינוס נכסים ושירותי נוטריון.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href={firm.phone.href}
            className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-gold-500 px-7 py-4 text-base font-semibold text-ink-950"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            <span>התקשרו עכשיו</span>
            <span dir="ltr">{firm.phone.display}</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/25 px-7 py-4 text-base font-semibold text-marble-50"
          >
            דברו איתנו
          </a>
        </div>
      </div>
    </section>
  );
}
