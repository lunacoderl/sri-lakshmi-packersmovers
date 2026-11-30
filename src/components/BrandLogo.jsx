import { motion } from 'framer-motion';
import { BUSINESS_INFO } from '../data/siteData';

export default function BrandLogo({ inverted = false }) {
  return (
    <motion.a
      href="#home"
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="group inline-flex items-center gap-3 focus:outline-none"
      aria-label="Sri Lakshmi Packers & Movers Home"
    >
      {/* Crisp white pill frame so the full logo.png renders with 0% cropping and full contrast */}
      <div
        className={`flex items-center justify-center rounded-xl bg-white px-2.5 py-1 shadow-md transition-transform duration-300 group-hover:scale-[1.03] ${
          inverted ? 'ring-2 ring-gold-400/75' : 'ring-1 ring-royal-900/15'
        }`}
      >
        <img
          src={BUSINESS_INFO.logoSrc}
          alt="Sri Lakshmi Packers & Movers Logo"
          className="h-9 w-auto max-w-[165px] object-contain sm:h-10 sm:max-w-[195px]"
        />
      </div>
    </motion.a>
  );
}
