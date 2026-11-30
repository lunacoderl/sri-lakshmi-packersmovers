import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import {
  CheckCircle2,
  Globe2,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { BUSINESS_INFO, SERVICES_LIST } from '../data/siteData';

export default function Contact({ selectedService }) {
  const [submittedQuote, setSubmittedQuote] = useState(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: '',
      phone: '',
      pickupLocation: '',
      deliveryLocation: '',
      movingDate: '',
      serviceRequired: selectedService || SERVICES_LIST[0].title,
      message: '',
    },
  });

  useEffect(() => {
    if (selectedService) {
      setValue('serviceRequired', selectedService);
    }
  }, [selectedService, setValue]);

  const buildWhatsAppLink = (data) => {
    const text = [
      `Hello ${BUSINESS_INFO.name},`,
      `I would like a moving quotation:`,
      `• Name: ${data.fullName}`,
      `• Phone: ${data.phone}`,
      `• Pickup: ${data.pickupLocation}`,
      `• Delivery: ${data.deliveryLocation}`,
      `• Moving Date: ${data.movingDate}`,
      `• Service: ${data.serviceRequired}`,
      data.message ? `• Notes: ${data.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
  };

  const onSubmit = (data) => {
    setSubmittedQuote({
      ...data,
      whatsappUrl: buildWhatsAppLink(data),
    });
    reset({
      fullName: '',
      phone: '',
      pickupLocation: '',
      deliveryLocation: '',
      movingDate: '',
      serviceRequired: data.serviceRequired,
      message: '',
    });
  };

  const todayISO = new Date().toISOString().split('T')[0];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-gold-50/70 via-amber-50/35 to-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full bg-saffron-500/15 px-3.5 py-1 text-xs font-bold tracking-wider text-saffron-600 uppercase ring-1 ring-saffron-500/30">
            Free Moving Estimate
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-royal-950 sm:text-4xl">
            Get in Touch &amp; Request a Quote
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            Share your route and moving date below, or speak directly with{' '}
            <strong className="text-royal-900">{BUSINESS_INFO.contactPerson}</strong>.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Verified Contact Details & Office Photo */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-royal-950 via-royal-900 to-royal-800 p-7 text-white shadow-2xl sm:p-9 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-300/35 bg-white/10 px-3.5 py-1 text-xs font-bold text-gold-300 uppercase">
                <ShieldCheck className="h-4 w-4" />
                <span>{BUSINESS_INFO.promise}</span>
              </span>

              <h3 className="mt-5 font-display text-2xl font-extrabold text-white">
                {BUSINESS_INFO.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-blue-100">
                Reliable packing, loading, and goods transport across India. Call or
                message anytime for a quick estimate.
              </p>

              <div className="mt-6 space-y-3.5">
                <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-saffron-500 text-white">
                    <UserCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-gold-300 uppercase">
                      Contact Person
                    </p>
                    <p className="mt-0.5 font-display text-base font-bold text-white">
                      {BUSINESS_INFO.contactPerson}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-400 text-royal-950">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-gold-300 uppercase">
                      Phone Numbers
                    </p>
                    <div className="mt-1 flex flex-col gap-0.5">
                      <a
                        href={`tel:${BUSINESS_INFO.phone1}`}
                        className="font-display text-lg font-extrabold text-white transition-colors hover:text-gold-300"
                      >
                        +91 {BUSINESS_INFO.phone1}
                      </a>
                      <a
                        href={`tel:${BUSINESS_INFO.phone2}`}
                        className="font-display text-lg font-extrabold text-white transition-colors hover:text-gold-300"
                      >
                        +91 {BUSINESS_INFO.phone2}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal-600 text-gold-300">
                    <Globe2 className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-gold-300 uppercase">
                      Office &amp; Coverage
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-white">
                      {BUSINESS_INFO.coverage}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-blue-200">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-saffron-400" />
                      <span>{BUSINESS_INFO.officeLocation}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-white/15 pt-5">
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                  BUSINESS_INFO.whatsappPrefill
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-emerald-500 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-emerald-950/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-400"
              >
                <FaWhatsapp className="h-5 w-5" />
                <span>Chat on WhatsApp ({BUSINESS_INFO.phone1})</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column — Validated Quote Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-royal-100 bg-white p-6 shadow-xl shadow-royal-950/5 sm:p-9 lg:col-span-7"
          >
            {submittedQuote && (
              <div
                role="status"
                className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-950"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div className="flex-1">
                    <h4 className="font-display text-base font-bold">
                      Enquiry Ready! Send Instantly on WhatsApp or Call Us
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-emerald-800 sm:text-sm">
                      Thank you, <strong>{submittedQuote.fullName}</strong>. Your quote
                      details for <strong>{submittedQuote.serviceRequired}</strong> (
                      {submittedQuote.pickupLocation} to {submittedQuote.deliveryLocation}
                      ) are validated. Click below to send directly to{' '}
                      {BUSINESS_INFO.contactPerson} on WhatsApp for the fastest response.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      <a
                        href={submittedQuote.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-700"
                      >
                        <FaWhatsapp className="h-4 w-4" />
                        <span>Send Details on WhatsApp</span>
                      </a>
                      <a
                        href={`tel:${BUSINESS_INFO.phone1}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-royal-800 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-royal-700"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span>Call {BUSINESS_INFO.phone1}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-bold tracking-wide text-royal-950 uppercase"
                  >
                    Full Name <span className="text-saffron-600">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    {...register('fullName', {
                      required: 'Please enter your full name.',
                      minLength: {
                        value: 2,
                        message: 'Name must be at least 2 characters.',
                      },
                    })}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 transition-colors focus:border-royal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-500/20"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-bold tracking-wide text-royal-950 uppercase"
                  >
                    Phone Number <span className="text-saffron-600">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="10-digit Indian mobile number"
                    {...register('phone', {
                      required: 'Please enter your mobile number.',
                      pattern: {
                        value: /^[6-9]\d{9}$/,
                        message:
                          'Enter a valid 10-digit Indian mobile number (starts with 6–9).',
                      },
                    })}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 transition-colors focus:border-royal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-500/20"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Pickup Location */}
                <div>
                  <label
                    htmlFor="pickupLocation"
                    className="block text-xs font-bold tracking-wide text-royal-950 uppercase"
                  >
                    Pickup Location <span className="text-saffron-600">*</span>
                  </label>
                  <input
                    id="pickupLocation"
                    type="text"
                    placeholder="City / Area (e.g., Vizianagaram)"
                    {...register('pickupLocation', {
                      required: 'Please enter your pickup location.',
                    })}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 transition-colors focus:border-royal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-500/20"
                  />
                  {errors.pickupLocation && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.pickupLocation.message}
                    </p>
                  )}
                </div>

                {/* Delivery Location */}
                <div>
                  <label
                    htmlFor="deliveryLocation"
                    className="block text-xs font-bold tracking-wide text-royal-950 uppercase"
                  >
                    Delivery Location <span className="text-saffron-600">*</span>
                  </label>
                  <input
                    id="deliveryLocation"
                    type="text"
                    placeholder="Destination city across India"
                    {...register('deliveryLocation', {
                      required: 'Please enter your delivery location.',
                    })}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 transition-colors focus:border-royal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-500/20"
                  />
                  {errors.deliveryLocation && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.deliveryLocation.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Moving Date */}
                <div>
                  <label
                    htmlFor="movingDate"
                    className="block text-xs font-bold tracking-wide text-royal-950 uppercase"
                  >
                    Moving Date <span className="text-saffron-600">*</span>
                  </label>
                  <input
                    id="movingDate"
                    type="date"
                    min={todayISO}
                    {...register('movingDate', {
                      required: 'Please select a preferred moving date.',
                    })}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 transition-colors focus:border-royal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-500/20"
                  />
                  {errors.movingDate && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.movingDate.message}
                    </p>
                  )}
                </div>

                {/* Service Required */}
                <div>
                  <label
                    htmlFor="serviceRequired"
                    className="block text-xs font-bold tracking-wide text-royal-950 uppercase"
                  >
                    Service Required <span className="text-saffron-600">*</span>
                  </label>
                  <select
                    id="serviceRequired"
                    {...register('serviceRequired', {
                      required: 'Please choose a service.',
                    })}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 transition-colors focus:border-royal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-500/20"
                  >
                    {SERVICES_LIST.map((srv) => (
                      <option key={srv.id} value={srv.title}>
                        {srv.title}
                      </option>
                    ))}
                  </select>
                  {errors.serviceRequired && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.serviceRequired.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-bold tracking-wide text-royal-950 uppercase"
                >
                  Message / Item Details
                </label>
                <textarea
                  id="message"
                  rows={3}
                  placeholder="Share house size (e.g., 2 BHK), major furniture/appliances, two-wheeler, or floor details..."
                  {...register('message')}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 transition-colors focus:border-royal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-500/20"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-saffron-500 via-orange-500 to-saffron-600 px-7 py-4 font-display text-base font-extrabold text-white shadow-lg shadow-saffron-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-saffron-500/35 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>Request a Free Moving Quote</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
