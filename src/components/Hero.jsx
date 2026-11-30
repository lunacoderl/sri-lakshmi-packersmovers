import { motion, useScroll, useTransform } from 'framer-motion';
import {
  CheckCircle2,
  MapPin,
  Package,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

const HEADLINE_WORDS = ['Moving', 'Made', 'Easy,', 'Safe', '&', 'Secure!'];

export default function Hero() {
  const { scrollY } = useScroll();
  const shapeY1 = useTransform(scrollY, [0, 600], [0, 70]);
  const shapeY2 = useTransform(scrollY, [0, 600], [0, -55]);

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

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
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
            delivers your belongings across India with careful packing, reliable loading,
            and safe &amp; secure transportation.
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
              <PhoneCall className="h-5 w-5 shrink-0 text-gold-300" />
              <span>
                {BUSINESS_INFO.contactPerson}:{' '}
                <a href={`tel:${BUSINESS_INFO.phone2}`} className="underline decoration-gold-300/60 hover:text-gold-300">
                  {BUSINESS_INFO.phone2}
                </a>
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Column — Animated Truck Visual, Stacked Boxes & Route Pins */}
        <motion.div
          initial={{ opacity: 0, x: 65 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          {/* Floating Location Pins */}
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-3 left-4 z-20 hidden items-center gap-2 rounded-2xl border border-white/25 bg-white/95 px-3.5 py-2 text-royal-950 shadow-xl sm:inline-flex"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-saffron-500 text-white">
              <MapPin className="h-4 w-4" />
            </span>
            <div className="text-xs">
              <p className="font-extrabold">Pan-India Network</p>
              <p className="text-slate-600">Door-to-door transport</p>
            </div>
          </motion.div>

          {/* Floating Box Badge */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            className="absolute -bottom-3 right-3 z-20 hidden items-center gap-2.5 rounded-2xl border border-gold-300/60 bg-royal-950/95 px-4 py-2.5 text-white shadow-xl backdrop-blur-md sm:inline-flex"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold-400 text-royal-950">
              <Package className="h-4 w-4" />
            </span>
            <div className="text-xs">
              <p className="font-bold text-gold-300">Multi-Layer Packing</p>
              <p className="text-blue-100">Cartons, wrap &amp; cushioning</p>
            </div>
          </motion.div>

          {/* Main Hero Composition Card */}
          <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br from-white/15 to-white/5 p-5 shadow-2xl backdrop-blur-md sm:p-7">
            {/* Animated SVG Route Curve */}
            <svg
              viewBox="0 0 560 360"
              className="h-auto w-full drop-shadow-xl"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Illustration of Sri Lakshmi Packers & Movers container truck and stacked cardboard boxes"
            >
              {/* Sky/Road Backdrop */}
              <rect width="560" height="360" rx="22" fill="#0B2358" />
              <circle cx="455" cy="78" r="46" fill="#FACC15" fillOpacity="0.18" />
              <circle cx="455" cy="78" r="28" fill="#F97316" fillOpacity="0.3" />

              {/* Animated dashed delivery route */}
              <motion.path
                d="M45 96 C 145 45, 250 135, 360 80 C 425 48, 485 75, 515 105"
                stroke="#FACC15"
                strokeWidth="3"
                strokeDasharray="8 8"
                strokeLinecap="round"
                initial={{ pathLength: 0.2, opacity: 0.5 }}
                animate={{ pathLength: 1, opacity: 0.95 }}
                transition={{ duration: 2.2, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
              />
              {/* Route Nodes */}
              <circle cx="45" cy="96" r="7" fill="#F97316" stroke="#FEFCE8" strokeWidth="2.5" />
              <circle cx="360" cy="80" r="6" fill="#FACC15" stroke="#091D4A" strokeWidth="2" />
              <circle cx="515" cy="105" r="7" fill="#22C55E" stroke="#FEFCE8" strokeWidth="2.5" />

              {/* Highway Surface */}
              <rect x="0" y="274" width="560" height="86" fill="#07163B" />
              <line
                x1="20"
                y1="316"
                x2="540"
                y2="316"
                stroke="#FACC15"
                strokeOpacity="0.45"
                strokeWidth="3"
                strokeDasharray="24 18"
              />

              {/* Stacked Cardboard Boxes (Left) */}
              <g>
                <rect x="34" y="216" width="66" height="58" rx="6" fill="#D97706" stroke="#FEF3C7" strokeWidth="2" />
                <rect x="57" y="216" width="20" height="16" fill="#FDE68A" fillOpacity="0.7" />
                <rect x="44" y="166" width="52" height="50" rx="6" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="2" />
                <rect x="62" y="166" width="16" height="13" fill="#FEF3C7" fillOpacity="0.75" />
                <rect x="104" y="232" width="46" height="42" rx="5" fill="#B45309" stroke="#FDE68A" strokeWidth="2" />
              </g>

              {/* Moving Container Truck (Animated subtle bounce) */}
              <motion.g
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                {/* Truck Shadow */}
                <ellipse cx="336" cy="282" rx="164" ry="10" fill="#020617" fillOpacity="0.55" />

                {/* Container Cargo Body */}
                <rect
                  x="168"
                  y="144"
                  width="230"
                  height="118"
                  rx="12"
                  fill="url(#truckBodyGrad)"
                  stroke="#FDE047"
                  strokeWidth="2.5"
                />
                {/* Orange brand stripe */}
                <rect x="168" y="220" width="230" height="22" fill="#F97316" />
                {/* Truck Container Brand Text */}
                <text
                  x="283"
                  y="188"
                  textAnchor="middle"
                  fill="#FDE047"
                  fontSize="19"
                  fontWeight="800"
                  fontFamily="Outfit, sans-serif"
                >
                  SRI LAKSHMI
                </text>
                <text
                  x="283"
                  y="208"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="700"
                  letterSpacing="2"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  PACKERS &amp; MOVERS
                </text>
                <text
                  x="283"
                  y="235"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="10.5"
                  fontWeight="800"
                  letterSpacing="1.2"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  ALL OVER INDIA • SAFE &amp; SECURE
                </text>

                {/* Truck Cabin */}
                <path
                  d="M402 174H466C476 174 484 180 489 189L508 224C510 229 511 234 511 240V262H402V174Z"
                  fill="#EA580C"
                  stroke="#FDE047"
                  strokeWidth="2.5"
                />
                {/* Windshield */}
                <path
                  d="M422 188H463C469 188 474 192 477 197L490 220H422V188Z"
                  fill="#DBEAFE"
                />
                {/* Headlight */}
                <rect x="498" y="236" width="13" height="10" rx="3" fill="#FEF08A" />
                {/* Bumper */}
                <rect x="164" y="258" width="352" height="10" rx="5" fill="#1E293B" />

                {/* Wheels */}
                <circle cx="228" cy="274" r="22" fill="#0F172A" stroke="#94A3B8" strokeWidth="4" />
                <circle cx="228" cy="274" r="9" fill="#FACC15" />
                <circle cx="348" cy="274" r="22" fill="#0F172A" stroke="#94A3B8" strokeWidth="4" />
                <circle cx="348" cy="274" r="9" fill="#FACC15" />
                <circle cx="462" cy="274" r="22" fill="#0F172A" stroke="#94A3B8" strokeWidth="4" />
                <circle cx="462" cy="274" r="9" fill="#FACC15" />
              </motion.g>

              <defs>
                <linearGradient id="truckBodyGrad" x1="168" y1="144" x2="398" y2="262" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#1D4ED8" />
                  <stop offset="1" stopColor="#0F2C6E" />
                </linearGradient>
              </defs>
            </svg>

            {/* Caption strip below illustration indicating fleet photo slot */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/15 bg-royal-950/60 px-4 py-2.5 text-xs text-blue-100">
              <span className="inline-flex items-center gap-2 font-semibold text-gold-300">
                <Truck className="h-4 w-4" />
                <span>Hero Fleet Visual (Ready for Client Truck Photo)</span>
              </span>
              <span className="text-blue-200/90">All-India Door-to-Door Relocation</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
