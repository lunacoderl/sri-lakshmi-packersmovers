import { useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

export default function App() {
  const [selectedService, setSelectedService] = useState('');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-slate-900">
        {/* Top Scroll Progress Indicator */}
        <motion.div
          style={{ scaleX }}
          className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-saffron-500 via-gold-400 to-royal-600"
          aria-hidden="true"
        />

        <Navbar />

        <main>
          <Hero />
          <About />
          <Services onSelectService={setSelectedService} />
          <Gallery />
          <Testimonials />
          <FAQ />
          <Contact selectedService={selectedService} />
        </main>

        <Footer />
        <FloatingButtons />
      </div>
    </MotionConfig>
  );
}
