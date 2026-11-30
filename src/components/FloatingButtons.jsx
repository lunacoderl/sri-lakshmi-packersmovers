import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { BUSINESS_INFO } from '../data/siteData';

export default function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false);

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
      {/* Button 1: Call Now */}
      <div className="group relative flex items-center">
        <span className="pointer-events-none mr-3 hidden rounded-lg bg-royal-950 px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 sm:block">
          Call {BUSINESS_INFO.phone1}
        </span>
        <motion.a
          href={`tel:${BUSINESS_INFO.phone1}`}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          aria-label={`Call ${BUSINESS_INFO.phone1}`}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-900/30 ring-2 ring-white transition-shadow hover:bg-emerald-500 hover:shadow-emerald-500/50 sm:h-13 sm:w-13"
        >
          <Phone className="h-5 w-5" />
        </motion.a>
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
