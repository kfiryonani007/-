import { useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

/**
 * A service card with a light 3D tilt toward the cursor. Desktop / mouse only.
 */
export default function ServiceCard({ icon: Icon, title, body, index, cardRef }) {
  const innerRef = useRef(null);

  const handleMove = (e) => {
    if (prefersReducedMotion() || window.matchMedia('(pointer: coarse)').matches) return;
    const el = innerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(el, {
      rotateY: relX * 10,
      rotateX: relY * -10,
      duration: 0.4,
      ease: 'power2.out',
      transformPerspective: 800,
    });
  };

  const handleLeave = () => {
    gsap.to(innerRef.current, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power3.out' });
  };

  return (
    <article
      ref={cardRef}
      data-index={index}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="opacity-0"
      style={{ perspective: '800px' }}
    >
      <div
        ref={innerRef}
        className="group flex h-full flex-col rounded-sm border border-ink-100 bg-marble-50 p-8 transition-[border-color,box-shadow] duration-300 hover:border-gold-300 hover:shadow-[0_18px_40px_-24px_rgba(25,22,20,0.35)]"
      >
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-sm bg-gold-50 text-gold-600 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-white">
          <Icon className="h-7 w-7" aria-hidden="true" strokeWidth={1.5} />
        </span>

        <h3 className="mt-6 font-display text-xl leading-snug font-bold">{title}</h3>

        <p className="mt-4 text-[17px] leading-relaxed text-ink-600">{body}</p>
      </div>
    </article>
  );
}
