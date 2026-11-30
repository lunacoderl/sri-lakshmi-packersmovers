import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { BUSINESS_INFO, NAV_LINKS } from '../data/siteData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-royal-900/10 bg-white/95 py-2.5 shadow-lg shadow-royal-950/5 backdrop-blur-md'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo inverted={!scrolled} />

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`group relative px-3.5 py-2 text-sm font-semibold transition-colors ${
                  scrolled
                    ? isActive
                      ? 'text-royal-700'
                      : 'text-slate-700 hover:text-royal-800'
                    : isActive
                      ? 'text-gold-300'
                      : 'text-blue-50 hover:text-gold-300'
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0.5 left-3.5 right-3.5 h-0.5 origin-left rounded-full transition-transform duration-300 ${
                    scrolled ? 'bg-saffron-500' : 'bg-gold-400'
                  } ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                />
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${BUSINESS_INFO.phone1}`}
            className={`inline-flex items-center gap-1.5 text-sm font-bold transition-colors ${
              scrolled
                ? 'text-royal-800 hover:text-saffron-600'
                : 'text-gold-300 hover:text-white'
            }`}
          >
            <Phone className="h-4 w-4" />
            <span>{BUSINESS_INFO.phone1}</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-saffron-500 to-saffron-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-saffron-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-saffron-600 hover:to-orange-600 hover:shadow-lg hover:shadow-saffron-500/35"
          >
            Get a Free Quote
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors lg:hidden ${
            scrolled
              ? 'border-slate-200 bg-white text-royal-900 hover:bg-royal-50'
              : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
          }`}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-royal-900/10 bg-white shadow-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={handleLinkClick}
                    className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-royal-50 text-royal-800'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-royal-800'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              <div className="mt-3 flex flex-col gap-2.5 border-t border-slate-100 pt-3">
                <a
                  href={`tel:${BUSINESS_INFO.phone1}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-royal-200 bg-royal-50 px-4 py-2.5 text-sm font-bold text-royal-900"
                >
                  <Phone className="h-4 w-4 text-saffron-600" />
                  <span>Call {BUSINESS_INFO.phone1}</span>
                </a>
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-saffron-500 to-saffron-600 px-4 py-3 text-sm font-bold text-white shadow-md"
                >
                  Get a Free Quote
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
