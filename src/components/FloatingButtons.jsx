import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Phone, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { BUSINESS_INFO } from '../data/siteData';

export default function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [callMenuOpen, setCallMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 340);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    BUSINESS_INFO.whatsappPrefill
  )}`;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {/* Dual-Number Call Popover */}
      <AnimatePresence>
        {callMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.94 }}
            className="mb-1 w-56 rounded-2xl border border-royal-100 bg-white p-3 shadow-2xl"
          >
            <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-1.5">
              <span className="text-xs font-bold text-royal-900">
                Call {BUSINESS_INFO.contactPerson}
              </span>
              <button
                type="button"
                onClick={() => setCallMenuOpen(false)}
                className="text-slate-400 hover:text-slate-700"
                aria-label="Close call options"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="space-y-1.5">
              <a
                href={`tel:${BUSINESS_INFO.phone1}`}
                className="flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-900 transition-colors hover:bg-emerald-100"
              >
                <span>Primary</span>
                <span>{BUSINESS_INFO.phone1}</span>
              </a>
              <a
                href={`tel:${BUSINESS_INFO.phone2}`}
                className="flex items-center justify-between rounded-xl bg-royal-50 px-3 py-2 text-xs font-bold text-royal-900 transition-colors hover:bg-royal-100"
              >
                <span>Alternate</span>
                <span>{BUSINESS_INFO.phone2}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Button 1: Call Now */}
      <div className="group relative flex items-center">
        <span className="pointer-events-none mr-3 hidden rounded-lg bg-royal-950 px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 sm:block">
          Call Now
        </span>
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setCallMenuOpen((prev) => !prev)}
          aria-label="Call Sri Lakshmi Packers & Movers"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-900/30 ring-2 ring-white transition-shadow hover:bg-emerald-500 hover:shadow-emerald-500/50 sm:h-13 sm:w-13"
        >
          <Phone className="h-5 w-5" />
        </motion.button>
      </div>

      {/* Button 2: WhatsApp */}
      <div className="group relative flex items-center">
        <span className="pointer-events-none mr-3 hidden rounded-lg bg-royal-950 px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 sm:block">
          WhatsApp Quote
        </span>
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-950/30 ring-2 ring-white transition-shadow hover:bg-[#20bd5a] hover:shadow-emerald-400/50 sm:h-13 sm:w-13"
        >
          <FaWhatsapp className="h-6 w-6" />
        </motion.a>
      </div>

      {/* Button 3: Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 12 }}
            className="group relative flex items-center"
          >
            <span className="pointer-events-none mr-3 hidden rounded-lg bg-royal-950 px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 sm:block">
              Scroll to Top
            </span>
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-royal-800 text-gold-300 shadow-lg shadow-royal-950/35 ring-2 ring-white transition-colors hover:bg-royal-700 sm:h-13 sm:w-13"
            >
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
