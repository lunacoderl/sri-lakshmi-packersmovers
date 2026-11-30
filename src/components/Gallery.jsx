import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Images, X } from 'lucide-react';
import { GALLERY_FILTERS, GALLERY_ITEMS } from '../data/siteData';

const INITIAL_ALL_LIMIT = 9;

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const visibleItems =
    activeFilter === 'All' && !showAllPhotos
      ? filteredItems.slice(0, INITIAL_ALL_LIMIT)
      : filteredItems;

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
          className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-royal-50 px-3.5 py-1 text-xs font-bold tracking-wider text-royal-800 uppercase ring-1 ring-royal-200">
              Real Packing &amp; Fleet Work ({GALLERY_ITEMS.length} Photos)
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-royal-950 sm:text-4xl">
              Packing, Loading &amp; Moving Gallery
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              Every photograph is shown uncropped in its original framing. Click any
              photo to open full-screen view.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            className="flex flex-wrap gap-1.5 rounded-2xl bg-slate-100 p-1.5"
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
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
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

        {/* True Natural-Aspect Masonry Grid (0% Cropping) */}
        <div className="mt-10 columns-2 gap-4 space-y-4 sm:gap-6 sm:space-y-6 lg:columns-3">
          {visibleItems.map((item) => {
            const fullIndex = filteredItems.findIndex((f) => f.id === item.id);
            return (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35 }}
                onClick={() => setLightboxIndex(fullIndex)}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 text-left shadow-sm transition-shadow duration-300 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-royal-500/30 sm:rounded-3xl"
              >
                <img
                  src={item.imageSrc}
                  alt={item.title}
                  loading="lazy"
                  className="block h-auto w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />

                {/* Hover Overlay with Title & Expand Icon */}
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-royal-950/90 via-royal-950/25 to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:p-5">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <span className="inline-block rounded-full bg-saffron-500 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                        {item.category}
                      </span>
                      <h3 className="mt-1.5 font-display text-xs font-bold text-white sm:text-base">
                        {item.title}
                      </h3>
                    </div>
                    <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm sm:flex">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Show All / Collapse Toggle for 'All' tab */}
        {activeFilter === 'All' && filteredItems.length > INITIAL_ALL_LIMIT && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAllPhotos((prev) => !prev)}
              className="inline-flex items-center gap-2.5 rounded-full border-2 border-royal-800 bg-white px-7 py-3 text-sm font-extrabold text-royal-900 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-royal-800 hover:text-white"
            >
              <Images className="h-4 w-4" />
              <span>
                {showAllPhotos
                  ? `Show Fewer Photos`
                  : `View All ${filteredItems.length} Real Work Photos`}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* True Fullscreen Uncropped Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[70] flex flex-col items-center justify-between bg-black/95 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex w-full max-w-6xl items-center justify-between gap-4 text-white"
            >
              <div>
                <span className="text-xs font-bold tracking-wider text-gold-300 uppercase">
                  {activeItem.category} • {lightboxIndex + 1} / {filteredItems.length}
                </span>
                <h3 className="font-display text-base font-bold sm:text-lg">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-saffron-500"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Full-Screen Uncropped Image */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative my-3 flex flex-1 items-center justify-center"
            >
              <motion.img
                key={activeItem.id}
                src={activeItem.imageSrc}
                alt={activeItem.title}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="max-h-[78vh] max-w-[94vw] rounded-xl object-contain shadow-2xl"
              />
            </div>

            {/* Bottom Caption + Prev / Next */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-3 text-white"
            >
              <p className="text-xs text-blue-100 sm:text-sm">{activeItem.note}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredItems.length) %
                        filteredItems.length
                    )
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-saffron-500"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-saffron-500"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
