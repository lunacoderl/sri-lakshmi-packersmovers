import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpDown,
  Boxes,
  Building2,
  Expand,
  Home,
  Route,
  Truck,
  X,
} from 'lucide-react';
import { SERVICES_LIST } from '../data/siteData';

const SERVICE_ICONS = {
  Home,
  Building2,
  Boxes,
  ArrowUpDown,
  Truck,
  Route,
};

export default function Services({ onSelectService }) {
  const [previewItem, setPreviewItem] = useState(null);

  const handleQuoteClick = (serviceTitle) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-gradient-to-b from-gold-50 via-amber-50/45 to-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full bg-saffron-500/15 px-3.5 py-1 text-xs font-bold tracking-wider text-saffron-600 uppercase ring-1 ring-saffron-500/30">
            Our Moving Solutions
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-royal-950 sm:text-4xl">
            Complete Packing &amp; Relocation Services
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Real photos from our packing, loading, and all-India transport operations —
            displayed in full without cropping.
          </p>
        </motion.div>

        {/* Responsive 3-column Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon] || Boxes;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group relative flex flex-col rounded-3xl bg-gradient-to-br from-royal-200/70 via-gold-300/60 to-saffron-400/70 p-[2px] shadow-md transition-all duration-300 hover:-translate-y-2 hover:from-royal-700 hover:via-saffron-500 hover:to-gold-400 hover:shadow-2xl hover:shadow-royal-900/15"
              >
                <div className="flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-2px)] bg-white">
                  {/* Uncropped Image Stage (object-contain so portrait/landscape photos never clip) */}
                  <div className="relative flex h-64 items-center justify-center overflow-hidden bg-slate-950/95 p-2.5">
                    <img
                      src={service.imageSrc}
                      alt={service.imageAlt}
                      loading="lazy"
                      onClick={() => setPreviewItem(service)}
                      className="max-h-full max-w-full cursor-zoom-in rounded-xl object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                    />

                    {/* Fullscreen Zoom Pill */}
                    <button
                      type="button"
                      onClick={() => setPreviewItem(service)}
                      className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-saffron-500"
                      aria-label={`View ${service.title} photo full screen`}
                    >
                      <Expand className="h-3.5 w-3.5" />
                    </button>

                    {/* Floating Icon Badge */}
                    <div
                      className={`absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${service.accent} text-white shadow-lg ring-2 ring-white`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-[11px] font-bold tracking-wider text-saffron-600 uppercase">
                      {service.badge}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-royal-950">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => handleQuoteClick(service.title)}
                        className="inline-flex items-center gap-2 text-sm font-bold text-royal-800 transition-colors hover:text-saffron-600"
                      >
                        <span>Get Quote</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Service Photo Modal */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewItem(null)}
            className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/95 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={previewItem.title}
          >
            <button
              type="button"
              onClick={() => setPreviewItem(null)}
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-saffron-500"
              aria-label="Close full screen preview"
            >
              <X className="h-6 w-6" />
            </button>
            <img
              src={previewItem.imageSrc}
              alt={previewItem.imageAlt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[95vw] rounded-xl object-contain"
            />
            <p className="mt-3 text-center font-display text-base font-bold text-gold-300">
              {previewItem.title}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
