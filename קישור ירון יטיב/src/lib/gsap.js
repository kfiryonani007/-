import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { reducedMotionRequested } from './a11y';

gsap.registerPlugin(ScrollTrigger);

// True if the OS-level setting asks for reduced motion, OR the site's own
// accessibility widget's "עצירת אנימציות" toggle is on.
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && reducedMotionRequested();

export { gsap, ScrollTrigger };
