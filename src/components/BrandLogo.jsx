import { motion } from 'framer-motion';

export default function BrandLogo({ inverted = false, compact = false }) {
  return (
    <motion.a
      href="#home"
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="group inline-flex items-center gap-3 focus:outline-none"
      aria-label="Sri Lakshmi Packers & Movers Home"
    >
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-royal-800 via-royal-700 to-royal-950 shadow-md ring-2 ring-gold-400/70 transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 48 48"
          className="h-8 w-8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Auspicious golden lotus-inspired crown arc */}
          <path
            d="M12 17C15 11.5 19.5 9 24 9C28.5 9 33 11.5 36 17"
            stroke="#FACC15"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M17.5 15.5C19.6 12.6 21.8 11.5 24 11.5C26.2 11.5 28.4 12.6 30.5 15.5"
            stroke="#FB923C"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Stylized Moving Container Truck */}
          <rect x="8" y="20" width="21" height="13" rx="2.5" fill="#FACC15" />
          <path
            d="M29 23.5H36.2C37.1 23.5 37.9 24 38.3 24.8L40.4 29C40.7 29.6 40.8 30.2 40.8 30.8V33H29V23.5Z"
            fill="#F97316"
          />
          <rect x="31.5" y="25.5" width="5.5" height="3.5" rx="1" fill="#EFF5FF" />
          <circle cx="15" cy="34.5" r="3.2" fill="#091D4A" stroke="#FACC15" strokeWidth="1.8" />
          <circle cx="34.5" cy="34.5" r="3.2" fill="#091D4A" stroke="#FACC15" strokeWidth="1.8" />
          {/* Speed motion stripes */}
          <path d="M5 24H12M6.5 28H11" stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </div>

      <div className="leading-tight">
        <div
          className={`font-display text-lg font-extrabold tracking-tight transition-colors sm:text-xl ${
            inverted ? 'text-white' : 'text-royal-900'
          }`}
        >
          Sri Lakshmi
        </div>
        {!compact && (
          <div
            className={`text-[11px] font-bold tracking-[0.16em] uppercase transition-colors ${
              inverted ? 'text-gold-300' : 'text-saffron-600'
            }`}
          >
            Packers &amp; Movers
          </div>
        )}
      </div>
    </motion.a>
  );
}
