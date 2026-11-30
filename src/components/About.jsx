import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Expand,
  MapPinned,
  PackageCheck,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react';
import { BUSINESS_INFO, TRUST_STRIP_ITEMS } from '../data/siteData';

const ICON_MAP = {
  ShieldCheck,
  PackageCheck,
  Truck,
  MapPinned,
};

export default function About() {
  const [fullscreenSrc, setFullscreenSrc] = useState(null);

  return (
    <section id="about" className="relative overflow-hidden bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column — Uncropped real packing & office visual composition */}
          <motion.div
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-tr from-royal-800/15 via-gold-300/30 to-saffron-500/20 blur-sm" />

            {/* Main Uncropped Photo — Office Interior */}
            <div className="group relative overflow-hidden rounded-3xl border-4 border-white bg-slate-900 shadow-2xl shadow-royal-950/15">
              <button
                type="button"
                onClick={() =>
                  setFullscreenSrc('/0f90fd95-befb-4d72-96e8-fcfb2aa05630.jpg')
                }
                className="relative block w-full cursor-zoom-in focus:outline-none"
                aria-label="Expand Sri Lakshmi Packers & Movers office photo"
              >
                <img
                  src="/0f90fd95-befb-4d72-96e8-fcfb2aa05630.jpg"
                  alt="Sri Lakshmi Packers & Movers office interior at Collector Office Jn., Vizianagaram with corrugated packing rolls"
                  className="mx-auto h-auto max-h-[480px] w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-royal-950/75 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
                  <Expand className="h-3.5 w-3.5" />
                  <span>Full View</span>
                </span>
              </button>
            </div>

            {/* Secondary Branch Storefront Inset + Coordinator Card */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-center">
              <button
                type="button"
                onClick={() =>
                  setFullscreenSrc('/09cbed76-8fd4-4805-b129-52591234ce2e.jpg')
                }
                className="group relative overflow-hidden rounded-2xl border border-royal-100 bg-slate-900 p-1 shadow-md sm:col-span-5"
                aria-label="View Vizianagaram office photo full screen"
              >
                <img
                  src="/09cbed76-8fd4-4805-b129-52591234ce2e.jpg"
                  alt="Sri Lakshmi Packers & Movers Office at Collector Office Jn., Vizianagaram"
                  className="h-28 w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </button>

              <div className="flex flex-col justify-between gap-2 rounded-2xl border border-royal-100 bg-royal-50/75 px-5 py-3.5 shadow-sm sm:col-span-7">
                <div>
                  <p className="text-xs font-bold tracking-wider text-saffron-600 uppercase">
                    Direct Coordinator • {BUSINESS_INFO.officeLocation}
                  </p>
                  <p className="font-display text-base font-extrabold text-royal-950">
                    {BUSINESS_INFO.contactPerson}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`tel:${BUSINESS_INFO.phone1}`}
                    className="rounded-full bg-royal-800 px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-royal-700"
                  >
                    {BUSINESS_INFO.phone1}
                  </a>
                  <a
                    href={`tel:${BUSINESS_INFO.phone2}`}
                    className="rounded-full bg-saffron-500 px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-saffron-600"
                  >
                    {BUSINESS_INFO.phone2}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Staggered text + orange phrase highlights */}
          <div className="lg:col-span-6">
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center rounded-full bg-royal-50 px-3.5 py-1 text-xs font-bold tracking-wider text-royal-800 uppercase ring-1 ring-royal-200"
            >
              About {BUSINESS_INFO.name}
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-4 font-display text-3xl font-extrabold tracking-tight text-royal-950 sm:text-4xl"
            >
              Moving Your Belongings with Care and Trust
            </motion.h2>

            {/* Animated underline */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.16, ease: 'easeOut' }}
              className="mt-3 h-1.5 w-28 origin-left rounded-full bg-gradient-to-r from-saffron-500 via-gold-400 to-royal-700"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              At <strong className="text-royal-900">{BUSINESS_INFO.name}</strong>, every
              relocation begins with{' '}
              <span className="font-semibold text-saffron-600">
                careful handling and multi-layer protective packing
              </span>
              . From tall wardrobes, dining tables, and refrigerators to fragile kitchen
              cartons and two-wheelers, each item is wrapped in corrugated sheets, moving
              blankets, and stretch film before loading.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-4 text-base leading-relaxed text-slate-600"
            >
              Based at{' '}
              <strong className="text-royal-900">{BUSINESS_INFO.officeLocation}</strong>{' '}
              and led directly by{' '}
              <strong className="text-royal-900">{BUSINESS_INFO.contactPerson}</strong>, we
              provide{' '}
              <span className="font-semibold text-saffron-600">
                all-India safe and secure delivery
              </span>{' '}
              with clear, personal coordination from pickup to unloading.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-royal-800 px-6 py-3 text-sm font-bold text-white shadow-md shadow-royal-800/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-royal-700"
              >
                <span>Request a Moving Quote</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#gallery"
                className="text-sm font-bold text-saffron-600 underline decoration-saffron-300 underline-offset-4 transition-colors hover:text-saffron-700"
              >
                See All 26 Work Photos
              </a>
            </motion.div>
          </div>
        </div>

        {/* Horizontal Trust Strip */}
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_STRIP_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || ShieldCheck;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="flex items-center gap-4 rounded-2xl border border-royal-100 bg-gradient-to-br from-royal-50/70 to-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-saffron-300 hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-royal-800 to-royal-700 text-gold-300 shadow-sm">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-royal-950">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-600">{item.subtitle}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Viewer */}
      <AnimatePresence>
        {fullscreenSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreenSrc(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Full screen image viewer"
          >
            <button
              type="button"
              onClick={() => setFullscreenSrc(null)}
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-saffron-500"
              aria-label="Close full screen view"
            >
              <X className="h-6 w-6" />
            </button>
            <img
              src={fullscreenSrc}
              alt="Sri Lakshmi Packers & Movers full view"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] max-w-[95vw] rounded-xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
