import { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Printer, Mail, Check, ArrowLeft } from 'lucide-react';
import { firm, mapsLink, mapsEmbed } from '../data/firm';
import { useMagnetic } from '../hooks/useMagnetic';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';
import SplitHeading from './SplitHeading';

const emptyForm = { name: '', phone: '', email: '', message: '' };

export default function Contact() {
  const sectionRef = useRef(null);
  const submitRef = useMagnetic(0.25);
  const [form, setForm] = useState(emptyForm);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const items = section.querySelectorAll('[data-fade]');

    if (prefersReducedMotion()) return;

    // Hide from JS rather than in the markup, so the form and contact
    // details stay usable if scripting fails or a trigger never fires.
    gsap.set(items, { autoAlpha: 0, y: 34 });

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 78%',
      once: true,
      onEnter: () =>
        gsap.to(items, {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          stagger: 0.1,
        }),
    });

    return () => trigger.kill();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // No backend wired up yet — connect this to a form service or an API route.
    console.log('פנייה חדשה מהאתר:', form);
    setSent(true);
    setForm(emptyForm);
  };

  const inputClass =
    'w-full rounded-sm border border-white/15 bg-white/[0.03] px-4 py-3.5 text-marble-50 placeholder:text-marble-200/30 transition-colors focus:border-gold-500 focus:outline-none';

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-ink-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[100rem] px-5 sm:px-8">
        <p data-fade className="eyebrow">
          {'{ צור קשר. }'}
        </p>

        <SplitHeading
          outline="נשמח לעמוד"
          solid="לרשותכם."
          size="text-[clamp(2rem,5vw,4rem)]"
          className="mt-4"
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Details + map */}
          <div data-fade>
            <ul className="grid gap-px border-t border-white/10 sm:grid-cols-2">
              <li className="border-b border-white/10 py-7 sm:border-l sm:border-white/10 sm:pl-7">
                <MapPin className="h-5 w-5 text-gold-500" aria-hidden="true" strokeWidth={1.5} />
                <h3 className="mt-4 text-sm tracking-[0.15em] text-marble-200/60">כתובת</h3>
                <p className="mt-2 leading-relaxed text-marble-100">
                  {firm.address.line1}
                  <br />
                  {firm.address.line2}
                </p>
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm text-gold-400 transition-colors hover:text-gold-300"
                >
                  צפייה במפה
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>

              <li className="border-b border-white/10 py-7 sm:pr-7">
                <Phone className="h-5 w-5 text-gold-500" aria-hidden="true" strokeWidth={1.5} />
                <h3 className="mt-4 text-sm tracking-[0.15em] text-marble-200/60">טלפון</h3>
                <a
                  href={firm.phone.href}
                  dir="ltr"
                  className="mt-2 block font-display text-2xl text-marble-50 transition-colors hover:text-gold-400"
                >
                  {firm.phone.display}
                </a>
              </li>

              <li className="border-b border-white/10 py-7 sm:border-l sm:border-white/10 sm:pl-7">
                <Printer className="h-5 w-5 text-gold-500" aria-hidden="true" strokeWidth={1.5} />
                <h3 className="mt-4 text-sm tracking-[0.15em] text-marble-200/60">פקס</h3>
                <p dir="ltr" className="mt-2 text-marble-100">
                  {firm.fax}
                </p>
              </li>

              <li className="border-b border-white/10 py-7 sm:pr-7">
                <Mail className="h-5 w-5 text-gold-500" aria-hidden="true" strokeWidth={1.5} />
                <h3 className="mt-4 text-sm tracking-[0.15em] text-marble-200/60">
                  דואר אלקטרוני
                </h3>
                <a
                  href={`mailto:${firm.email}`}
                  dir="ltr"
                  className="mt-2 block break-all text-marble-100 transition-colors hover:text-gold-400"
                >
                  {firm.email}
                </a>
              </li>

              {/*
                שעות פעילות — TBD.
                No opening hours were supplied, so nothing is published here.
                To add them, uncomment this block, import `Clock` from
                lucide-react, and fill in the real hours:

              <li className="border-b border-white/10 py-7 sm:pl-7">
                <Clock className="h-5 w-5 text-gold-500" aria-hidden="true" strokeWidth={1.5} />
                <h3 className="mt-4 text-sm tracking-[0.15em] text-marble-200/60">שעות פעילות</h3>
                <p className="mt-2 text-marble-100">ימים א׳–ה׳, __:__–__:__</p>
              </li>
              */}
            </ul>

            <div className="mt-10 overflow-hidden rounded-sm border border-white/10">
              <iframe
                src={mapsEmbed}
                title={`מפה: ${firm.address.line1}, ${firm.address.line2}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0 grayscale invert-[0.92]"
              />
            </div>
          </div>

          {/* Form */}
          <div data-fade>
            <div className="rounded-sm border border-white/10 bg-white/[0.02] p-7 sm:p-10">
              {sent ? (
                <div
                  role="status"
                  className="flex min-h-[24rem] flex-col items-center justify-center text-center"
                >
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-gold-500 text-ink-950">
                    <Check className="h-8 w-8" aria-hidden="true" />
                  </span>
                  <h3 className="mt-7 font-display text-3xl">תודה על פנייתכם</h3>
                  <p className="mt-4 max-w-sm leading-relaxed text-marble-100/75">
                    הפנייה התקבלה. נחזור אליכם בהקדם. לפנייה דחופה ניתן להתקשר
                    למשרד בטלפון{' '}
                    <a
                      href={firm.phone.href}
                      dir="ltr"
                      className="text-gold-400 hover:underline"
                    >
                      {firm.phone.display}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-8 text-sm text-marble-200/60 underline-offset-4 transition-colors hover:text-gold-400 hover:underline"
                  >
                    שליחת פנייה נוספת
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 className="font-display text-3xl">השאירו פרטים</h3>
                  <p className="mt-3 leading-relaxed text-marble-200/60">
                    מלאו את הטופס ונחזור אליכם. אין במסירת הפרטים כדי ליצור יחסי
                    עורך דין–לקוח.
                  </p>

                  <div className="mt-8 space-y-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm tracking-[0.1em] text-marble-200/70"
                      >
                        שם מלא
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="ישראל ישראלי"
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-2 block text-sm tracking-[0.1em] text-marble-200/70"
                        >
                          טלפון
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          dir="ltr"
                          value={form.phone}
                          onChange={handleChange}
                          className={`${inputClass} text-right`}
                          placeholder="050-0000000"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-sm tracking-[0.1em] text-marble-200/70"
                        >
                          דואר אלקטרוני
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          dir="ltr"
                          value={form.email}
                          onChange={handleChange}
                          className={`${inputClass} text-right`}
                          placeholder="name@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-sm tracking-[0.1em] text-marble-200/70"
                      >
                        פרטי הפנייה
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        value={form.message}
                        onChange={handleChange}
                        className={`${inputClass} resize-y`}
                        placeholder="בכמה מילים — במה נוכל לסייע?"
                      />
                    </div>
                  </div>

                  <button
                    ref={submitRef}
                    type="submit"
                    className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-gold-500 px-6 py-4 text-base font-semibold text-ink-950 transition-colors duration-300 hover:bg-gold-400"
                  >
                    <span>שליחה</span>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
