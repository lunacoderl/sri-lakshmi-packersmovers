import { useState } from 'react';
import { ImagePlus, Package, Truck, Home, Building2, ShieldCheck, Route } from 'lucide-react';

const VARIANT_CONFIG = {
  team: {
    gradient: 'from-royal-900 via-royal-800 to-royal-700',
    accentBg: 'bg-saffron-500/20 text-gold-300 border-gold-400/30',
    icon: ShieldCheck,
    tag: 'Team & Packing Photo Slot',
  },
  household: {
    gradient: 'from-royal-800 via-royal-700 to-indigo-700',
    accentBg: 'bg-gold-400/20 text-gold-200 border-gold-300/30',
    icon: Home,
    tag: 'Household Shifting Slot',
  },
  office: {
    gradient: 'from-slate-800 via-royal-900 to-royal-800',
    accentBg: 'bg-saffron-500/20 text-saffron-200 border-saffron-400/30',
    icon: Building2,
    tag: 'Office Shifting Slot',
  },
  packing: {
    gradient: 'from-amber-700 via-saffron-600 to-royal-900',
    accentBg: 'bg-white/15 text-gold-200 border-white/25',
    icon: Package,
    tag: 'Protective Packing Slot',
  },
  loading: {
    gradient: 'from-royal-950 via-royal-800 to-saffron-700',
    accentBg: 'bg-gold-400/20 text-gold-200 border-gold-300/30',
    icon: Truck,
    tag: 'Loading & Truck Slot',
  },
  transportation: {
    gradient: 'from-royal-900 via-blue-800 to-saffron-600',
    accentBg: 'bg-white/15 text-gold-200 border-white/25',
    icon: Route,
    tag: 'All-India Transit Slot',
  },
};

export default function PhotoPlaceholder({
  imageSrc,
  alt = 'Sri Lakshmi Packers & Movers photo placeholder',
  title,
  subtitle,
  code,
  variant = 'packing',
  className = '',
  showBadge = true,
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const config = VARIANT_CONFIG[variant] || VARIANT_CONFIG.packing;
  const Icon = config.icon;

  if (imageSrc && !imgFailed) {
    return (
      <img
        src={imageSrc}
        alt={alt}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${config.gradient} p-5 text-center text-white ${className}`}
      role="img"
      aria-label={alt}
    >
      {/* Subtle geometric pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.65) 1px, transparent 0)',
          backgroundSize: '18px 18px',
        }}
      />
      {/* Warm decorative corner glow */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-saffron-500/30 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-gold-400/25 blur-2xl" />

      {showBadge && (
        <div
          className={`relative z-10 mb-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide uppercase backdrop-blur-sm ${config.accentBg}`}
        >
          <ImagePlus className="h-3.5 w-3.5" />
          <span>{code ? `${code} • Photo Placeholder` : config.tag}</span>
        </div>
      )}

      <div className="relative z-10 mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 shadow-inner ring-1 ring-white/25 backdrop-blur-sm">
        <Icon className="h-7 w-7 text-gold-300" />
      </div>

      {title && (
        <p className="relative z-10 max-w-xs font-display text-base font-bold leading-snug text-white sm:text-lg">
          {title}
        </p>
      )}
      {subtitle && (
        <p className="relative z-10 mt-1 max-w-xs text-xs leading-relaxed text-blue-100/90">
          {subtitle}
        </p>
      )}
    </div>
  );
}
