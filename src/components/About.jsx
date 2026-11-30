import { motion } from 'framer-motion';
import {
  ArrowRight,
  MapPinned,
  PackageCheck,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import PhotoPlaceholder from './PhotoPlaceholder';
import { BUSINESS_INFO, TRUST_STRIP_ITEMS } from '../data/siteData';

const ICON_MAP = {
  ShieldCheck,
  PackageCheck,
  Truck,
  MapPinned,
};

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column — Image reveal from bottom + hover scale */}
          <motion.div
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            {/* Decorative royal-blue & saffron frame backdrop */}
            <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-tr from-royal-800/15 via-gold-300/30 to-saffron-500/20 blur-sm" />
            <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl border-4 border-white shadow-2xl shadow-royal-950/15">
              <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
                <PhotoPlaceholder
                  variant="team"
                  code="ABOUT-01"
                  title="Professional Packing & Transportation"
                  subtitle="Placeholder for real photo of Sri Lakshmi Packers & Movers team wrapping household items and loading."
                />
              </div>
            </div>

            {/* Coordinator Overlay Card */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-royal-100 bg-royal-50/90 px-5 py-3.5 shadow-sm sm:mx-4 sm:-mt-8 sm:relative sm:z-10 sm:bg-white">
              <div>
                <p className="text-xs font-bold tracking-wider text-saffron-600 uppercase">
                  Direct Coordinator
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
                careful handling and secure packing
              </span>
              . Whether you are shifting a family home or moving commercial goods, our focus
              is protecting your furniture, appliances, and personal essentials from pickup
              to final placement.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-4 text-base leading-relaxed text-slate-600"
            >
              With dedicated coordination led by{' '}
              <strong className="text-royal-900">{BUSINESS_INFO.contactPerson}</strong>, we
              support{' '}
              <span className="font-semibold text-saffron-600">
                all-India safe and secure delivery
              </span>{' '}
              and straightforward communication at every step of your move.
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
                href="#services"
                className="text-sm font-bold text-saffron-600 underline decoration-saffron-300 underline-offset-4 transition-colors hover:text-saffron-700"
              >
                Explore Our Services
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
    </section>
  );
}
