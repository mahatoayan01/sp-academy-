import React, { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Clock,
  Plus,
  Check,
  Sparkles,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import {
  serviceCategories,
  services,
  packages,
  salonInfo,
  mediaAssets,
} from '../data/salonData.js';
import { useSalon } from '../context/SalonContext.jsx';

export default function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCat = searchParams.get('category') || 'all';
  const activeCategory = serviceCategories.some((c) => c.id === paramCat) ? paramCat : 'all';
  const { selectedServiceIds, addServiceToBooking, removeServiceFromBooking } = useSalon();

  const handleCategoryChange = (catId) => {
    if (catId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catId });
    }
  };

  const filteredServices = useMemo(() => {
    if (activeCategory === 'all') return services;
    return services.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const waQuoteHref = `https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent(
    'Hello SP Beauty Salon and Academy, could you please share current prices and availability for your services?'
  )}`;

  return (
    <div>
      {/* Architectural Peacock Hero Header */}
      <section className="peacock-texture text-porcelain-50 py-16 sm:py-20 border-b hairline-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[11px] uppercase tracking-[0.26em] text-gold-300 font-semibold mb-3">
              {salonInfo.exclusivityBadge} · Hair · Skin · MakeUp · Nails
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.06]">
              Crafted services &amp; <span className="italic text-gold-300">glow packages</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-porcelain-100/80 leading-relaxed max-w-2xl">
              Explore our ladies-only salon menu in Bodakdev, Ahmedabad. Individual service quotes
              are shared transparently on request — add your preferred services below to request an
              appointment slot.
            </p>
          </div>
        </div>
      </section>

      {/* Sticky Category Filter Ribbon */}
      <section className="sticky top-[76px] z-20 bg-porcelain-100/95 backdrop-blur-md border-b border-peacock-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4 overflow-x-auto">
          <div className="flex items-center gap-2 shrink-0">
            {serviceCategories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-all whitespace-nowrap border ${
                    active
                      ? 'bg-peacock-900 text-porcelain-50 border-peacock-900 shadow-card'
                      : 'bg-porcelain-50 text-ink-700 border-peacock-900/15 hover:border-gold-500 hover:text-peacock-900'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
          <Link
            to="/book"
            className="hidden lg:inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-peacock-900 hover:text-gold-600 shrink-0"
          >
            Selected ({selectedServiceIds.length})
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Services Architectural Grid */}
      <section className="py-16 bg-porcelain-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-5 border-b hairline-teal">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-peacock-900">
                {serviceCategories.find((c) => c.id === activeCategory)?.label}
              </h2>
              <p className="text-sm text-ink-500 mt-1 tabular-nums">
                Showing {filteredServices.length}{' '}
                {filteredServices.length === 1 ? 'service' : 'services'}
              </p>
            </div>
            <a
              href={waQuoteHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-peacock-900 border border-peacock-900/20 px-4 py-2.5 rounded-full hover:bg-porcelain-200 transition-colors self-start sm:self-auto"
            >
              <MessageCircle className="w-4 h-4 text-emerald-700" />
              Ask exact price on WhatsApp
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredServices.map((svc) => {
              const isAdded = selectedServiceIds.includes(svc.id);
              return (
                <article
                  key={svc.id}
                  className="group bg-porcelain-50 border border-peacock-900/12 rounded-2xl overflow-hidden flex flex-col hover:border-gold-500/70 hover:shadow-atelier transition-all duration-300"
                >
                  <div className="relative h-52 overflow-hidden bg-porcelain-200">
                    <img
                      src={svc.image.src}
                      alt={svc.image.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-peacock-950/60 to-transparent" />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-peacock-950/80 backdrop-blur-sm text-gold-300 text-[10px] font-semibold uppercase tracking-[0.16em]">
                        {serviceCategories.find((c) => c.id === svc.category)?.label}
                      </span>
                      {svc.popular && (
                        <span className="px-2.5 py-1 rounded-full bg-gold-500 text-peacock-950 text-[10px] font-bold uppercase tracking-[0.12em]">
                          Popular
                        </span>
                      )}
                    </div>
                    {svc.image.isSample && (
                      <span className="absolute bottom-2.5 right-3 text-[10px] uppercase tracking-[0.12em] bg-porcelain-50/90 text-ink-700 px-2 py-0.5 rounded">
                        Sample image
                      </span>
                    )}
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display text-2xl font-semibold text-peacock-900 leading-snug">
                      {svc.name}
                    </h3>
                    <p className="mt-2 text-sm text-ink-500 leading-relaxed flex-1">
                      {svc.description}
                    </p>

                    <div className="mt-5 pt-4 border-t hairline-teal flex items-center justify-between gap-4 text-xs">
                      <span className="inline-flex items-center gap-1.5 text-ink-700 font-medium">
                        <Clock className="w-3.5 h-3.5 text-gold-600" />
                        {svc.duration}
                      </span>
                      <span className="font-semibold text-peacock-900 tabular-nums">
                        {svc.price != null ? `₹${svc.price.toLocaleString('en-IN')}` : svc.priceLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        isAdded ? removeServiceFromBooking(svc.id) : addServiceToBooking(svc.id)
                      }
                      className={`mt-4 w-full inline-flex items-center justify-center gap-2 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.15em] transition-all border ${
                        isAdded
                          ? 'bg-gold-100 text-peacock-900 border-gold-500 hover:bg-gold-300/60'
                          : 'bg-peacock-900 text-porcelain-50 border-peacock-900 hover:bg-peacock-800'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4 text-peacock-900" />
                          Added — Remove
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 text-gold-400" />
                          Add to Booking
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Real Festive Glow Packages (from Google Maps Menu Poster) */}
      <section id="packages" className="peacock-texture text-porcelain-50 py-20 border-t hairline-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
            <div className="lg:col-span-8">
              <p className="text-[11px] uppercase tracking-[0.26em] text-gold-300 font-semibold mb-3 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                Verified from Google Maps Menu Poster
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium">
                Signature <span className="italic text-gold-300">Glow Packages</span>
              </h2>
              <p className="mt-3 text-sm text-porcelain-100/75 max-w-2xl leading-relaxed">
                These four value combos appeared on our salon’s Festive Glow Packages menu poster.
                Please confirm current seasonal availability when booking your slot.
              </p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <div className="rounded-xl overflow-hidden border border-gold-500/40 w-full max-w-[260px]">
                <img
                  src={mediaAssets.packages.src}
                  alt={mediaAssets.packages.alt}
                  loading="lazy"
                  className="w-full h-32 object-cover"
                />
                <div className="bg-peacock-950/90 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-gold-300">
                  Sample image · Confirm active offers
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-2xl p-6 flex flex-col border transition-all ${
                  pkg.featured
                    ? 'bg-porcelain-100 text-ink-900 border-gold-500 shadow-atelier'
                    : 'bg-peacock-950/60 text-porcelain-50 border-gold-500/35 hover:border-gold-400'
                }`}
              >
                <span
                  className={`text-[10px] uppercase tracking-[0.2em] font-semibold ${
                    pkg.featured ? 'text-gold-600' : 'text-gold-300'
                  }`}
                >
                  {pkg.tag}
                </span>
                <h3 className="font-display text-2xl font-semibold mt-2">{pkg.name}</h3>
                <div className="mt-4 flex items-baseline gap-2.5 tabular-nums">
                  <span className="font-display text-4xl font-semibold">
                    ₹{pkg.price.toLocaleString('en-IN')}
                  </span>
                  <span
                    className={`text-sm line-through ${
                      pkg.featured ? 'text-ink-500' : 'text-porcelain-100/50'
                    }`}
                  >
                    ₹{pkg.regularPrice.toLocaleString('en-IN')}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 flex-1">
                  {pkg.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-snug">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          pkg.featured ? 'text-peacock-900' : 'text-gold-400'
                        }`}
                      />
                      <span className={pkg.featured ? 'text-ink-700' : 'text-porcelain-100/85'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/book?package=${encodeURIComponent(pkg.id)}`}
                  className={`mt-6 w-full text-center py-3 rounded-full text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
                    pkg.featured
                      ? 'bg-peacock-900 text-porcelain-50 hover:bg-peacock-800'
                      : 'bg-gold-500 text-peacock-950 hover:bg-gold-400'
                  }`}
                >
                  Book This Package
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Sticky Summary Bar when items selected */}
      {selectedServiceIds.length > 0 && (
        <div className="sticky bottom-16 md:bottom-4 z-20 max-w-2xl mx-auto px-4 pb-2">
          <div className="bg-peacock-950 text-porcelain-50 border border-gold-500/60 rounded-full px-5 py-3 shadow-atelier flex items-center justify-between gap-4">
            <span className="text-xs sm:text-sm font-medium">
              <strong className="text-gold-300 tabular-nums">{selectedServiceIds.length}</strong>{' '}
              {selectedServiceIds.length === 1 ? 'service' : 'services'} selected for booking
            </span>
            <Link
              to="/book"
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-peacock-950 text-xs font-bold uppercase tracking-[0.14em] px-4 py-2 rounded-full shrink-0"
            >
              Proceed
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
