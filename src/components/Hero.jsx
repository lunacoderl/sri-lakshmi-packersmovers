import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { BUSINESS_INFO, HERO_SHOWCASE_SLIDES } from '../data/siteData';

const HEADLINE_WORDS = ['Moving', 'Made', 'Easy,', 'Safe', '&', 'Secure!'];

export default function Hero() {
  const { scrollY } = useScroll();
  const shapeY1 = useTransform(scrollY, [0, 600], [0, 70]);
  const shapeY2 = useTransform(scrollY, [0, 600], [0, -55]);

  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);

  useEffect(() => {
    if (paused || fullscreenOpen) return undefined;
    const id = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SHOWCASE_SLIDES.length);
    }, 4500);
    return () => clearInterval(id);
  }, [paused, fullscreenOpen]);

  const activeSlide = HERO_SHOWCASE_SLIDES[slideIndex];

  return (
    <section
      id="home"
      className="hero-gradient relative overflow-hidden pt-28 pb-16 text-white sm:pt-32 sm:pb-24 lg:min-h-[92vh] lg:pt-36 lg:pb-24"
    >
      {/* Animated background glow & parallax shapes */}
      <motion.div
        style={{ y: shapeY1 }}
        className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-gold-400/15 blur-3xl"
      />
      <motion.div
        style={{ y: shapeY2 }}
        className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-saffron-500/20 blur-3xl"
      />

      {/* Subtle dotted grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1.5px 1.5px, #fde047 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold-300/35 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wider text-gold-300 uppercase backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-saffron-400" />
            <span>Trusted Packers &amp; Movers • All Over India</span>
          </motion.div>

          {/* Word-by-word animated H1 */}
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {HEADLINE_WORDS.map((word, index) => {
              const isAccent = word === 'Safe' || word === 'Secure!';
              return (
                <motion.span
                  key={`${word}-${index}`}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.1 + index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`mr-3 inline-block ${
                    isAccent ? 'text-gold-300' : 'text-white'
                  }`}
                >
                  {word}
                </motion.span>
              );
            })}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-blue-100 sm:text-lg"
          >
            Move your home or business with confidence.{' '}
            <strong className="font-semibold text-white">{BUSINESS_INFO.name}</strong>{' '}
            delivers your belongings across India with multi-layer corrugated wrapping,
            careful loading, and safe &amp; secure transportation.
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.68 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-saffron-500 via-orange-500 to-gold-500 px-7 py-3.5 text-base font-extrabold text-royal-950 shadow-xl shadow-orange-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-orange-500/40"
            >
              <span>Get a Free Quote</span>
            </a>
            <a
              href={`tel:${BUSINESS_INFO.phone1}`}
              className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-gold-300/70 bg-white/10 px-6 py-3 text-base font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300 hover:bg-white/20"
            >
              <PhoneCall className="h-4 w-4 text-gold-300" />
              <span>Call {BUSINESS_INFO.phone1}</span>
            </a>
          </motion.div>

          {/* Compact Trust Indicators & Direct Coordinator Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.82 }}
            className="mt-9 grid grid-cols-1 gap-3 border-t border-white/15 pt-6 sm:grid-cols-3"
          >
            <div className="flex items-center gap-2.5 text-sm text-blue-50">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-300" />
              <span>All-India Service Coverage</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-blue-50">
              <ShieldCheck className="h-5 w-5 shrink-0 text-saffron-400" />
              <span>Safe &amp; Secure Delivery</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-blue-50">
              <MapPin className="h-5 w-5 shrink-0 text-gold-300" />
              <span>{BUSINESS_INFO.officeLocation}</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column — Real Uncropped Brand & Work Showcase Slider + Fullscreen Viewer */}
        <motion.div
          initial={{ opacity: 0, x: 55 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative lg:col-span-6"
        >
          {/* Floating Location Badge */}
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-4 left-4 z-20 hidden items-center gap-2 rounded-2xl border border-white/25 bg-white px-3.5 py-2 text-royal-950 shadow-xl sm:inline-flex"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-saffron-500 text-white">
              <MapPin className="h-4 w-4" />
            </span>
            <div className="text-xs">
              <p className="font-extrabold">Pan-India Network</p>
              <p className="text-slate-600">{BUSINESS_INFO.contactPerson}: {BUSINESS_INFO.phone2}</p>
            </div>
          </motion.div>

          <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-royal-950/70 p-4 shadow-2xl backdrop-blur-md sm:p-5">
            {/* Uncropped showcase stage: fixed height frame with object-contain so 0% of any photo or banner is cropped */}
            <div className="relative flex h-[280px] items-center justify-center overflow-hidden rounded-2xl bg-slate-950/80 p-2 sm:h-[360px]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeSlide.src}
                  src={activeSlide.src}
                  alt={activeSlide.title}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35 }}
                  onClick={() => setFullscreenOpen(true)}
                  className="max-h-full max-w-full cursor-zoom-in rounded-xl object-contain"
                />
              </AnimatePresence>

              {/* Fullscreen button */}
              <button
                type="button"
                onClick={() => setFullscreenOpen(true)}
                className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:bg-saffron-500"
                aria-label="View image full screen"
              >
                <Expand className="h-3.5 w-3.5" />
                <span>Full Screen</span>
              </button>

              {/* Prev / Next arrows */}
              <button
                type="button"
                onClick={() =>
                  setSlideIndex(
                    (prev) =>
                      (prev - 1 + HERO_SHOWCASE_SLIDES.length) %
                      HERO_SHOWCASE_SLIDES.length
                  )
                }
                aria-label="Previous showcase slide"
                className="absolute left-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-saffron-500"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setSlideIndex((prev) => (prev + 1) % HERO_SHOWCASE_SLIDES.length)
                }
                aria-label="Next showcase slide"
                className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-saffron-500"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption + Slide Dots */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              <div>
                <p className="font-display text-sm font-bold text-gold-300">
                  {activeSlide.title}
                </p>
                <p className="text-xs text-blue-100">{activeSlide.caption}</p>
              </div>
              <div className="flex items-center gap-1.5">
                {HERO_SHOWCASE_SLIDES.map((s, i) => (
                  <button
                    key={s.src}
                    type="button"
                    onClick={() => setSlideIndex(i)}
                    aria-label={`Show hero slide ${i + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      i === slideIndex ? 'w-6 bg-gold-300' : 'w-2 bg-white/35'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fullscreen Hero Image Modal */}
      <AnimatePresence>
        {fullscreenOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreenOpen(false)}
            className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/95 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activeSlide.title}
          >
            <button
              type="button"
              onClick={() => setFullscreenOpen(false)}
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-saffron-500"
              aria-label="Close full screen image"
            >
              <X className="h-6 w-6" />
            </button>
            <img
              src={activeSlide.src}
              alt={activeSlide.title}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[95vw] rounded-xl object-contain shadow-2xl"
            />
            <p className="mt-3 text-center font-display text-base font-bold text-gold-300">
              {activeSlide.title}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
