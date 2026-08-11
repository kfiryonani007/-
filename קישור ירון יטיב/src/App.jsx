import { useState } from 'react';
import Header from './components/Header';
import MenuOverlay from './components/MenuOverlay';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Marquee from './components/Marquee';
import Services from './components/Services';
import Process from './components/Process';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorGlow from './components/CursorGlow';
import GrainOverlay from './components/GrainOverlay';
import AccessibilityWidget from './components/AccessibilityWidget';
import { useLenis } from './hooks/useLenis';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  useLenis();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:right-4 focus:z-[80] focus:rounded-sm focus:bg-gold-500 focus:px-5 focus:py-3 focus:text-ink-950"
      >
        דילוג לתוכן הראשי
      </a>

      <GrainOverlay />
      <CursorGlow />

      <Header menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((v) => !v)} />
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
      <AccessibilityWidget hidden={menuOpen} />

      <main id="main">
        <Hero />
        <Manifesto />
        <Marquee />
        <Services />
        <Process />
        <About />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
