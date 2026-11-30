import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, Phone, ShieldCheck, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import BrandLogo from './BrandLogo';
import { BUSINESS_INFO, NAV_LINKS, SERVICES_LIST } from '../data/siteData';

export default function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    BUSINESS_INFO.whatsappPrefill
  )}`;

  return (
    <footer className="relative bg-royal-950 text-blue-100">
      {/* Top gradient accent divider */}
      <div className="h-1.5 w-full bg-gradient-to-r from-royal-700 via-saffron-500 to-gold-400" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 — Company Info */}
          <div>
            <BrandLogo inverted />
            <p className="mt-4 text-sm leading-relaxed text-blue-200/90">
              Safe and secure packing, careful loading, and reliable goods transportation{' '}
              <span className="font-semibold text-gold-300">all over India</span>.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-gold-300">
              <ShieldCheck className="h-4 w-4 text-saffron-400" />
              <span>{BUSINESS_INFO.promise}</span>
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="font-display text-sm font-extrabold tracking-wider text-gold-300 uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-blue-100/85 transition-colors hover:text-saffron-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Our Services */}
          <div>
            <h3 className="font-display text-sm font-extrabold tracking-wider text-gold-300 uppercase">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES_LIST.map((srv) => (
                <li key={srv.id}>
                  <a
                    href="#services"
                    className="text-blue-100/85 transition-colors hover:text-saffron-400"
                  >
                    {srv.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact Details */}
          <div>
            <h3 className="font-display text-sm font-extrabold tracking-wider text-gold-300 uppercase">
              Contact Details
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <p className="font-bold text-white">
                Contact: {BUSINESS_INFO.contactPerson}
              </p>
              <a
                href={`tel:${BUSINESS_INFO.phone1}`}
                className="flex items-center gap-2 text-blue-100 transition-colors hover:text-gold-300"
              >
                <Phone className="h-4 w-4 text-saffron-400" />
                <span>+91 {BUSINESS_INFO.phone1}</span>
              </a>
              <a
                href={`tel:${BUSINESS_INFO.phone2}`}
                className="flex items-center gap-2 text-blue-100 transition-colors hover:text-gold-300"
              >
                <Phone className="h-4 w-4 text-saffron-400" />
                <span>+91 {BUSINESS_INFO.phone2}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600/20 px-3.5 py-2 text-xs font-bold text-emerald-300 ring-1 ring-emerald-500/40 transition-colors hover:bg-emerald-600 hover:text-white"
              >
                <FaWhatsapp className="h-4 w-4" />
                <span>WhatsApp Quote Support</span>
              </a>
              <p className="flex items-start gap-2 pt-1 text-xs text-blue-200/80">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-saffron-400" />
                <span>
                  {BUSINESS_INFO.officeLocation} • {BUSINESS_INFO.coverage}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-blue-200/80 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="underline decoration-blue-400/50 underline-offset-4 transition-colors hover:text-gold-300"
            >
              Privacy Policy
            </button>
            <span>All-India Safe &amp; Secure Moving</span>
          </div>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      <AnimatePresence>
        {privacyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPrivacyOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Privacy Policy"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-white p-6 text-slate-800 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
                aria-label="Close privacy policy"
              >
                <X className="h-4 w-4" />
              </button>
              <h4 className="font-display text-xl font-extrabold text-royal-950">
                Privacy Policy
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Information entered in the quotation enquiry form (name, phone number,
                pickup and delivery locations, moving date, and notes) is used solely to
                prepare your moving estimate and coordinate relocation services with{' '}
                <strong>{BUSINESS_INFO.name}</strong> ({BUSINESS_INFO.officeLocation}).
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                For questions regarding your enquiry details, contact{' '}
                {BUSINESS_INFO.contactPerson} at {BUSINESS_INFO.phone1} or{' '}
                {BUSINESS_INFO.phone2}.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
