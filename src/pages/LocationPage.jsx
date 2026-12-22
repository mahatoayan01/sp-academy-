import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Navigation, Clock, Phone, Car, CheckCircle2, ExternalLink } from 'lucide-react';
import { salonInfo, openingHours, mediaAssets } from '../data/salonData.js';

export default function LocationPage() {
  return (
    <div>
      {/* Header */}
      <section className="peacock-texture text-porcelain-50 py-16 sm:py-20 border-b hairline-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.26em] text-gold-300 font-semibold mb-3">
            Bodakdev, Ahmedabad · Free Street Parking
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium">
            Find our <span className="italic text-gold-300">salon &amp; academy</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-porcelain-100/80 max-w-2xl leading-relaxed">
            Conveniently located at Prernadeep Bunglows near Nirma Vidyavihar School, off Judges
            Bunglow Road. Walk-ins and pre-booked appointments are both welcome.
          </p>
        </div>
      </section>

      {/* Map + Details Split */}
      <section className="py-16 bg-porcelain-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          {/* Embedded Map */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="rounded-2xl overflow-hidden border border-peacock-900/15 shadow-atelier bg-porcelain-200 aspect-[16/11]">
              <iframe
                title="SP Beauty Salon and Academy location map"
                src={salonInfo.embedMapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Real Storefront Photo Reference */}
            <div className="bg-porcelain-50 border border-peacock-900/12 rounded-2xl overflow-hidden grid sm:grid-cols-5">
              <div className="sm:col-span-2 h-44 sm:h-auto">
                <img
                  src={mediaAssets.exterior.src}
                  alt={mediaAssets.exterior.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-3 p-6 flex flex-col justify-center">
                <span className="text-[10px] uppercase tracking-[0.2em] text-gold-600 font-semibold">
                  Real Google Maps Exterior Photo
                </span>
                <h2 className="font-display text-2xl font-semibold text-peacock-900 mt-1">
                  Look for our peacock-teal fascia sign
                </h2>
                <p className="text-sm text-ink-500 mt-2 leading-relaxed">
                  Spot the glowing “SP Beauty Salon &amp; Academy — Only for ladies” storefront sign
                  with our illuminated Hair, Skin, MakeUp and Nails emblem near Nirma Vidyavihar
                  School.
                </p>
              </div>
            </div>
          </div>

          {/* Info Panel */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-porcelain-50 border border-peacock-900/12 rounded-2xl p-7 shadow-card">
              <h2 className="font-display text-3xl font-semibold text-peacock-900 mb-5">
                Visit Details
              </h2>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-peacock-900">Full Address</p>
                    <p className="text-ink-500 leading-relaxed mt-0.5">{salonInfo.address}</p>
                    <p className="text-xs text-gold-600 font-medium mt-1">
                      Plus Code: {salonInfo.plusCode}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-peacock-900">Phone Numbers</p>
                    <p className="text-ink-700 mt-0.5 tabular-nums">
                      <a href={`tel:${salonInfo.phoneDial}`} className="hover:text-peacock-900">
                        {salonInfo.phoneDisplay}
                      </a>{' '}
                      <span className="text-ink-500">· Primary (Google Maps)</span>
                    </p>
                    <p className="text-ink-700 mt-0.5 tabular-nums">
                      <a
                        href={`tel:${salonInfo.secondaryPhoneDial}`}
                        className="hover:text-peacock-900"
                      >
                        {salonInfo.secondaryPhoneDisplay}
                      </a>{' '}
                      <span className="text-ink-500">· Alternate (Menu Poster)</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Car className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-peacock-900">Parking &amp; Access</p>
                    <p className="text-ink-500 mt-0.5">
                      Free street parking is available nearby. Restroom and free Wi-Fi are provided
                      inside the salon.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <a
                  href={salonInfo.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-peacock-900 hover:bg-peacock-800 text-porcelain-50 py-3.5 px-5 rounded-full text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
                >
                  <Navigation className="w-4 h-4 text-gold-400" />
                  Get Directions
                </a>
                <a
                  href={salonInfo.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-peacock-900/20 hover:bg-porcelain-200 text-peacock-900 py-3.5 px-5 rounded-full text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open Listing
                </a>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div className="bg-peacock-900 text-porcelain-50 border border-gold-500/40 rounded-2xl p-7">
              <div className="flex items-center gap-2.5 mb-4">
                <Clock className="w-5 h-5 text-gold-400" />
                <h3 className="font-display text-2xl font-semibold text-gold-300">Opening Hours</h3>
              </div>
              <ul className="space-y-2 text-sm">
                {openingHours.map((row) => (
                  <li
                    key={row.day}
                    className="flex items-center justify-between border-b border-gold-500/15 pb-1.5"
                  >
                    <span className="text-porcelain-100/85">{row.day}</span>
                    <span className="tabular-nums text-gold-100 font-medium">{row.hours}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-porcelain-100/65">
                Note: On major public holidays or festivals, hours may differ. Call ahead to confirm
                before visiting.
              </p>
            </div>

            {/* Amenities */}
            <div className="bg-porcelain-50 border border-peacock-900/12 rounded-2xl p-6">
              <h3 className="text-xs uppercase tracking-[0.2em] text-gold-600 font-semibold mb-3">
                Salon Highlights (from Google Maps)
              </h3>
              <div className="flex flex-wrap gap-2">
                {salonInfo.attributes.map((attr) => (
                  <span
                    key={attr}
                    className="inline-flex items-center gap-1.5 text-xs bg-porcelain-200/80 text-ink-700 px-3 py-1.5 rounded-full"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-peacock-900" />
                    {attr}
                  </span>
                ))}
              </div>
              <Link
                to="/book"
                className="mt-5 block w-full text-center py-3 rounded-full border border-peacock-900 text-peacock-900 text-xs font-semibold uppercase tracking-[0.15em] hover:bg-peacock-900 hover:text-porcelain-50 transition-colors"
              >
                Schedule an Appointment
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
