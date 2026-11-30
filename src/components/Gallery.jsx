import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import PhotoPlaceholder from './PhotoPlaceholder';
import { GALLERY_FILTERS, GALLERY_ITEMS } from '../data/siteData';

const CATEGORY_VARIANT = {
  Household: 'household',
  Packing: 'packing',
  Trucks: 'loading',
  Transportation: 'transportation',
};

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-royal-50 px-3.5 py-1 text-xs font-bold tracking-wider text-royal-800 uppercase ring-1 ring-royal-200">
              Our Work Showcase
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-royal-950 sm:text-4xl">
              Packing, Loading &amp; Moving Gallery
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              Dedicated image slots prepared for your real packing, cardboard box, and
              moving truck photographs. Click any card to preview the full-screen lightbox.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            className="flex flex-wrap gap-2 rounded-2xl bg-slate-100 p-1.5"
            role="tablist"
            aria-label="Gallery category filter"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveFilter(filter);
                    setLightboxIndex(null);
                  }}
                  className={`relative rounded-xl px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    isSelected
                      ? 'text-white'
                      : 'text-slate-600 hover:text-royal-900'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="galleryFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-royal-800 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Asymmetrical Masonry-style Grid (2 cols mobile, 3 cols desktop) */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 lg:auto-rows-[230px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const spanClasses =
                item.aspect === 'tall'
                  ? 'lg:row-span-2 aspect-[3/4] lg:aspect-auto'
                  : item.aspect === 'wide'
                    ? 'col-span-2 lg:col-span-1 aspect-[16/10] lg:aspect-auto'
                    : 'aspect-[4/3] lg:aspect-auto';

              return (
                <motion.button
                  key={item.id}
                  layout
                  type="button"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.35 }}
                  onClick={() => setLightboxIndex(idx)}
                  className={`group relative overflow-hidden rounded-3xl border border-slate-200 text-left shadow-sm transition-shadow duration-300 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-royal-500/30 ${spanClasses}`}
                >
                  <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
                    <PhotoPlaceholder
                      variant={CATEGORY_VARIANT[item.category] || 'packing'}
                      code={item.placeholderCode}
                      title={item.title}
                      subtitle={item.note}
                    />
                  </div>

                  {/* Dark Overlay with Title & Expand Hint */}
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-royal-950/90 via-royal-950/30 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <span className="inline-block rounded-full bg-saffron-500 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                          {item.category}
                        </span>
                        <h3 className="mt-1.5 font-display text-base font-bold text-white sm:text-lg">
                          {item.title}
                        </h3>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm">
                        <Expand className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-royal-950/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-royal-900 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white transition-colors hover:bg-saffron-500"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[16/10] w-full">
                <PhotoPlaceholder
                  variant={CATEGORY_VARIANT[activeItem.category] || 'packing'}
                  code={activeItem.placeholderCode}
                  title={activeItem.title}
                  subtitle={activeItem.note}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 bg-royal-950 px-6 py-4 text-white">
                <div>
                  <span className="text-xs font-bold tracking-wider text-gold-300 uppercase">
                    {activeItem.category} • {lightboxIndex + 1} / {filteredItems.length}
                  </span>
                  <h3 className="font-display text-lg font-bold">{activeItem.title}</h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-saffron-500"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-saffron-500"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
