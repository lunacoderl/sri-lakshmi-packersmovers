import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MessageSquareQuote, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, TESTIMONIAL_SLOTS } from '../data/siteData';

export default function Testimonials() {
  const [startIndex, setStartIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % TESTIMONIAL_SLOTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setStartIndex(
      (prev) => (prev - 1 + TESTIMONIAL_SLOTS.length) % TESTIMONIAL_SLOTS.length
    );
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % TESTIMONIAL_SLOTS.length);
  };

  // Show 3 rotating cards on desktop, 1 on mobile via CSS responsive visibility
  const orderedCards = [0, 1, 2].map(
    (offset) => TESTIMONIAL_SLOTS[(startIndex + offset) % TESTIMONIAL_SLOTS.length]
  );

  const whatsappReviewUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Sri Lakshmi Packers & Movers, I would like to share feedback or request verified customer references.'
  )}`;

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-gradient-to-b from-royal-50/70 via-white to-gold-50/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center rounded-full bg-gold-400/25 px-3.5 py-1 text-xs font-bold tracking-wider text-royal-900 uppercase ring-1 ring-gold-500/40">
              Verified Feedback Ready
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-royal-950 sm:text-4xl">
              What Our Customers Say
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              Genuine customer reviews and ratings will be published here once approved by{' '}
              <strong className="text-royal-900">{BUSINESS_INFO.contactPerson}</strong>.
              No fabricated names or ratings are displayed.
            </p>
          </motion.div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-royal-200 bg-white text-royal-900 shadow-sm transition-all hover:border-saffron-400 hover:bg-saffron-500 hover:text-white"
              aria-label="Previous testimonial card"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-royal-200 bg-white text-royal-900 shadow-sm transition-all hover:border-saffron-400 hover:bg-saffron-500 hover:text-white"
              aria-label="Next testimonial card"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* 3-Card Carousel (1 visible on mobile, 3 on lg) */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          {orderedCards.map((slot, idx) => (
            <motion.article
              key={`${slot.id}-${startIndex}`}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className={`flex flex-col justify-between rounded-3xl border border-royal-100 bg-white p-7 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-400 hover:shadow-xl ${
                idx > 0 ? 'hidden lg:flex' : 'flex'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-royal-50 px-3 py-1 text-xs font-bold text-royal-800">
                    <ShieldCheck className="h-3.5 w-3.5 text-saffron-500" />
                    {slot.category}
                  </span>
                  <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200">
                    {slot.status}
                  </span>
                </div>

                <div className="mt-5 flex h-10 w-10 items-center justify-center rounded-xl bg-saffron-50 text-saffron-600">
                  <MessageSquareQuote className="h-5 w-5" />
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-royal-950">
                  {slot.highlight}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {slot.promptText}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                <span className="font-bold text-royal-800">{slot.slotLabel}</span>
                <span className="text-slate-500">Ready for Client Review</span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Dots + Share Review CTA */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            {TESTIMONIAL_SLOTS.map((slot, i) => (
              <button
                key={slot.id}
                type="button"
                onClick={() => setStartIndex(i)}
                aria-label={`Show review slot ${i + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  i === startIndex
                    ? 'w-8 bg-saffron-500'
                    : 'w-2.5 bg-royal-200 hover:bg-royal-400'
                }`}
              />
            ))}
          </div>

          <a
            href={whatsappReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-royal-200 bg-white px-5 py-2.5 text-xs font-bold text-royal-900 shadow-sm transition-colors hover:border-saffron-400 hover:text-saffron-600 sm:text-sm"
          >
            <span>Moved With Us? Share Feedback on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
