import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  ArrowRight,
  CalendarDays,
  MessageCircle,
  Sparkles,
  GraduationCap,
  CheckCircle2,
  Instagram,
  Clock,
  MapPin,
  ChevronDown,
  ShieldCheck,
  Award,
  HeartHandshake,
  Phone,
} from 'lucide-react';
import {
  salonInfo,
  mediaAssets,
  services,
  packages,
  academyCourses,
  teamMembers,
  realReviews,
  reviewTopicChips,
  galleryItems,
  instagramPosts,
  faqs,
  openingHours,
} from '../data/salonData.js';
import { useSalon } from '../context/SalonContext.jsx';

export default function HomePage() {
  const { addServiceToBooking } = useSalon();
  const [openFaq, setOpenFaq] = useState(0);
  const [activeShowcaseTab, setActiveShowcaseTab] = useState('popular');

  const popularServices = services.filter((s) => s.popular).slice(0, 6);
  const bridalServices = services.filter((s) => s.category === 'bridal' || s.category === 'makeup');
  const shownServices = activeShowcaseTab === 'bridal' ? bridalServices : popularServices;

  const waGeneralHref = `https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent(
    'Hello SP Beauty Salon and Academy, I would like to enquire about an appointment.'
  )}`;

  const courseWaHref = (courseTitle) =>
    `https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent(
      `Hello SP Beauty Salon and Academy, I would like to enquire about "${courseTitle}" — batch dates, duration, syllabus and fees.`
    )}`;

  return (
    <div className="bg-porcelain-100">
      {/* =================================================================
          1. ARCHITECTURAL SPLIT HERO (Peacock Teal × Porcelain × Gold)
          Directly inspired by Direction A + SP Beauty's real signage
         ================================================================= */}
      <section className="peacock-texture text-porcelain-50 relative overflow-hidden border-b hairline-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 animate-reveal">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-gold-500/45 bg-peacock-950/60 text-gold-300 text-[11px] uppercase tracking-[0.22em] font-semibold mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                {salonInfo.exclusivityBadge} · Bodakdev, Ahmedabad
              </div>

              <h1 className="font-display text-5xl sm:text-6xl xl:text-[68px] font-medium leading-[1.03] tracking-tight">
                Stay <span className="italic text-gold-300">Beautiful</span>
                <br />
                Always.
              </h1>

              <p className="mt-5 text-sm sm:text-base text-porcelain-100/80 leading-relaxed max-w-xl">
                A women-owned ladies’ salon and hands-on beauty academy crafted around calm hygiene,
                skin-tone-matched bridal makeup, glossy hair care, soothing facials and indulgent
                mani-pedi rituals.
              </p>

              {/* Signature 4-pill service bar echoing SP Beauty's real storefront sign */}
              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  { label: 'Hair', to: '/services?category=hair' },
                  { label: 'Skin', to: '/services?category=skin' },
                  { label: 'MakeUp', to: '/services?category=makeup' },
                  { label: 'Nails', to: '/services?category=nails' },
                  { label: 'Bridal', to: '/services?category=bridal' },
                ].map((pill) => (
                  <Link
                    key={pill.label}
                    to={pill.to}
                    className="px-4 py-1.5 rounded-sm bg-porcelain-100 text-peacock-900 text-xs font-semibold tracking-[0.12em] uppercase hover:bg-gold-300 transition-colors"
                  >
                    {pill.label}
                  </Link>
                ))}
              </div>

              {/* Dual Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-peacock-950 font-bold text-xs uppercase tracking-[0.18em] px-7 py-4 rounded-full shadow-gold transition-all"
                >
                  <CalendarDays className="w-4 h-4" />
                  Book Appointment
                </Link>
                <a
                  href="#academy"
                  className="inline-flex items-center gap-2 border border-gold-400/55 hover:border-gold-300 text-porcelain-50 hover:text-gold-300 text-xs font-semibold uppercase tracking-[0.18em] px-6 py-4 rounded-full transition-colors"
                >
                  <GraduationCap className="w-4 h-4 text-gold-400" />
                  Explore Academy
                </a>
              </div>

              {/* Verified Google Rating Pill */}
              <div className="mt-9 pt-6 border-t border-gold-500/25 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center text-gold-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-400" />
                    ))}
                  </div>
                  <span className="font-semibold tabular-nums text-porcelain-50">
                    {salonInfo.rating} / 5
                  </span>
                  <span className="text-porcelain-100/65 tabular-nums">
                    ({salonInfo.reviewCount} Google reviews)
                  </span>
                </div>
                <span className="text-porcelain-100/70 flex items-center gap-1.5 text-xs uppercase tracking-[0.14em]">
                  <Clock className="w-3.5 h-3.5 text-gold-400" />
                  Daily 10 AM – 9 PM
                </span>
              </div>
            </div>

            {/* Right Architectural Visual Composition (REAL Maps Interior + Arched Bridal Inset) */}
            <div className="lg:col-span-6 relative animate-reveal-delay-1">
              <div className="relative rounded-3xl overflow-hidden border border-gold-500/45 shadow-atelier">
                <img
                  src={mediaAssets.interior.src}
                  alt={mediaAssets.interior.alt}
                  className="w-full h-[360px] sm:h-[440px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-peacock-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-end gap-3">
                  <div className="bg-peacock-950/90 backdrop-blur-md border border-gold-500/45 rounded-xl px-4 py-2.5 text-right">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-gold-300 font-semibold">
                      Real Salon Interior
                    </p>
                    <p className="text-xs text-porcelain-100/90">
                      Off Judges Bungalow Rd, Bodakdev
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Arched Bridal Sample Card */}
              <div className="hidden sm:block absolute -left-8 -bottom-7 w-40 arch-frame overflow-hidden border-2 border-gold-400 shadow-atelier bg-porcelain-100">
                <img
                  src={mediaAssets.bridal.src}
                  alt={mediaAssets.bridal.alt}
                  loading="lazy"
                  className="w-full h-44 object-cover"
                />
                <div className="bg-porcelain-100 text-peacock-900 text-center py-1.5 px-2">
                  <p className="text-[9px] font-bold uppercase tracking-[0.14em]">
                    Bridal Atelier
                  </p>
                  <p className="text-[8px] text-ink-500">Sample image</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Continuous Subtle Trust Marquee */}
        <div className="bg-peacock-950 border-t border-gold-500/25 py-3 overflow-hidden">
          <div className="marquee-track text-[11px] uppercase tracking-[0.22em] text-gold-300/90 font-medium">
            {[
              'Exclusively for Ladies',
              'Women-Owned Salon',
              'Bridal & Wedding Makeup',
              'Hair Colour & Keratin',
              'HydraFacial & Skin Care',
              'Ice Cream, Crystal & Chocolate Mani-Pedi',
              'Hands-On Beauty Academy',
              '4.9 ★ on Google Maps',
              'Exclusively for Ladies',
              'Women-Owned Salon',
              'Bridal & Wedding Makeup',
              'Hair Colour & Keratin',
              'HydraFacial & Skin Care',
              'Ice Cream, Crystal & Chocolate Mani-Pedi',
              'Hands-On Beauty Academy',
              '4.9 ★ on Google Maps',
            ].map((item, idx) => (
              <span key={idx} className="mx-6 inline-flex items-center gap-3 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          2. TRUST PILLARS STRIP (Porcelain Architectural Grid)
         ================================================================= */}
      <section className="py-12 bg-porcelain-50 border-b hairline-teal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: 'Ladies-Only Comfort',
              desc: 'Private, welcoming women-owned space in Bodakdev.',
            },
            {
              icon: HeartHandshake,
              title: 'Polite & Skilled Team',
              desc: 'Mentioned in 18+ reviews for warm, attentive care.',
            },
            {
              icon: Award,
              title: 'Theory + Practical Academy',
              desc: 'Live demos on real persons and personal guidance.',
            },
            {
              icon: Star,
              title: '4.9 ★ Google Rated',
              desc: '231 five-star reviews out of 244 verified ratings.',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-gold-100 border border-gold-500/40 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-peacock-900" />
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold text-peacock-900 leading-tight">
                  {title}
                </h2>
                <p className="text-xs text-ink-500 mt-1 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================================
          3. ABOUT SP BEAUTY SALON & ACADEMY
         ================================================================= */}
      <section id="about" className="py-20 bg-porcelain-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden border border-peacock-900/15 shadow-atelier">
                <img
                  src={mediaAssets.exterior.src}
                  alt={mediaAssets.exterior.alt}
                  loading="lazy"
                  className="w-full h-[340px] object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-ink-500 px-1">
                <span>Real Storefront · Google Maps</span>
                <span className="text-gold-600 font-semibold">Only for Ladies</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold-600 font-semibold mb-3">
              About Our Salon
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-peacock-900 leading-[1.08]">
              Thoughtful beauty care &amp; <span className="italic">real-world mentoring</span>
            </h2>
            <p className="mt-5 text-sm sm:text-base text-ink-700 leading-relaxed">
              Situated off Judges Bungalow Road near Nirma Vidyavihar School,{' '}
              <strong>SP Beauty Salon and Academy</strong> pairs an inviting peacock-teal and gold
              ladies’ salon with a dedicated beauty training academy. Whether you are preparing for
              your haldi, engagement or shaadi, refreshing your hair colour and spa routine, or
              building confidence through hands-on beauty courses, our focus stays simple: attentive
              service that suits <em>you</em>.
            </p>

            <div className="mt-7 grid sm:grid-cols-2 gap-3">
              {salonInfo.attributes.slice(0, 6).map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-ink-700 border-b hairline-teal pb-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 bg-peacock-900 hover:bg-peacock-800 text-porcelain-50 text-xs font-semibold uppercase tracking-[0.16em] px-6 py-3.5 rounded-full transition-colors"
              >
                Explore Services
                <ArrowRight className="w-4 h-4 text-gold-400" />
              </Link>
              <Link
                to="/location"
                className="inline-flex items-center gap-2 border border-peacock-900/20 hover:bg-porcelain-200 text-peacock-900 text-xs font-semibold uppercase tracking-[0.16em] px-6 py-3.5 rounded-full transition-colors"
              >
                <MapPin className="w-4 h-4 text-gold-600" />
                Visit Bodakdev
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          4. POPULAR & BRIDAL SERVICES (Interactive Tab Switcher)
         ================================================================= */}
      <section className="py-20 bg-porcelain-50 border-y hairline-teal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-gold-600 font-semibold mb-2">
                Salon Menu Preview
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-peacock-900">
                Signature <span className="italic">Services</span>
              </h2>
            </div>

            <div className="flex items-center gap-2 bg-porcelain-200/80 p-1.5 rounded-full border hairline-teal self-start md:self-auto">
              {[
                { id: 'popular', label: 'Most Popular' },
                { id: 'bridal', label: 'Bridal & Makeup' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveShowcaseTab(tab.id)}
                  className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                    activeShowcaseTab === tab.id
                      ? 'bg-peacock-900 text-porcelain-50 shadow-card'
                      : 'text-ink-700 hover:text-peacock-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {shownServices.map((svc) => (
              <div
                key={svc.id}
                className="group bg-porcelain-100 rounded-2xl overflow-hidden border border-peacock-900/12 hover:border-gold-500 transition-all hover:shadow-atelier flex flex-col"
              >
                <div className="relative h-52 overflow-hidden bg-porcelain-200">
                  <img
                    src={svc.image.src}
                    alt={svc.image.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {svc.image.isSample && (
                    <span className="absolute bottom-2.5 right-3 text-[10px] uppercase tracking-wider bg-porcelain-50/90 text-ink-700 px-2 py-0.5 rounded">
                      Sample image
                    </span>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-gold-600 font-semibold">
                    <span>{svc.category}</span>
                    <span className="text-ink-500">{svc.duration}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-peacock-900 mt-1.5">
                    {svc.name}
                  </h3>
                  <p className="text-sm text-ink-500 mt-2 leading-relaxed flex-1">
                    {svc.description}
                  </p>
                  <div className="mt-5 pt-4 border-t hairline-teal flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-peacock-900">
                      {svc.priceLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => addServiceToBooking(svc.id)}
                      className="text-xs font-semibold uppercase tracking-[0.14em] text-peacock-900 hover:text-gold-600 underline underline-offset-4"
                    >
                      + Add to booking
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 border border-peacock-900 text-peacock-900 hover:bg-peacock-900 hover:text-porcelain-50 px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              View Full Menu &amp; Filters
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =================================================================
          5. PACKAGES & OFFERS (Dark Peacock Jewel-Box Band)
         ================================================================= */}
      <section className="peacock-texture text-porcelain-50 py-20 border-b hairline-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.26em] text-gold-300 font-semibold mb-2">
              Festive Glow Combos (From Google Maps Menu Poster)
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium">
              Value <span className="italic text-gold-300">Packages</span>
            </h2>
            <p className="mt-3 text-sm text-porcelain-100/75">
              Posted on our Google Maps Menu tab — confirm active festive availability when booking
              your slot.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-2xl p-6 flex flex-col border ${
                  pkg.featured
                    ? 'bg-porcelain-100 text-ink-900 border-gold-400 shadow-atelier'
                    : 'bg-peacock-950/60 border-gold-500/35 text-porcelain-50'
                }`}
              >
                <span
                  className={`text-[10px] uppercase tracking-[0.2em] font-semibold ${
                    pkg.featured ? 'text-gold-600' : 'text-gold-300'
                  }`}
                >
                  {pkg.tag}
                </span>
                <h3 className="font-display text-2xl font-semibold mt-1.5">{pkg.name}</h3>
                <div className="mt-3 flex items-baseline gap-2.5 tabular-nums">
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
                <ul className="mt-5 space-y-2 flex-1">
                  {pkg.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          pkg.featured ? 'text-peacock-900' : 'text-gold-400'
                        }`}
                      />
                      <span className={pkg.featured ? 'text-ink-700' : 'text-porcelain-100/85'}>
                        {h}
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
                  Select Package
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          6. BEAUTY ACADEMY SECTION (WhatsApp Course Enquiry)
         ================================================================= */}
      <section id="academy" className="py-20 bg-porcelain-100 border-b hairline-teal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.24em] text-gold-600 font-semibold mb-2 flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                SP Beauty Academy
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-peacock-900 leading-[1.08]">
                Learn hands-on beauty skills with <span className="italic">personal guidance</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-ink-700 leading-relaxed max-w-2xl">
                Student reviews highlight theory paired with real-person practical demonstrations
                and a supportive mentor who encourages questions. Exact batch names, durations and
                fees below are editable placeholders — tap <strong>Course Enquiry</strong> to get
                current details on WhatsApp.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-peacock-900/15 shadow-atelier">
                <img
                  src={mediaAssets.academy.src}
                  alt={mediaAssets.academy.alt}
                  loading="lazy"
                  className="w-full h-64 object-cover"
                />
                <span className="absolute bottom-3 right-3 text-[10px] uppercase tracking-wider bg-porcelain-50/90 text-ink-700 px-2.5 py-1 rounded">
                  Sample image · Neutral setup
                </span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {academyCourses.map((course) => (
              <div
                key={course.id}
                className="bg-porcelain-50 border border-peacock-900/12 rounded-2xl p-7 flex flex-col hover:border-gold-500 transition-all shadow-card"
              >
                <span className="text-[10px] uppercase tracking-[0.18em] bg-gold-100 text-gold-600 px-2.5 py-1 rounded-full w-fit font-semibold">
                  Editable Placeholder
                </span>
                <h3 className="font-display text-2xl font-semibold text-peacock-900 mt-3 leading-snug">
                  {course.title}
                </h3>
                <p className="text-xs text-ink-500 mt-2">
                  <strong className="text-ink-700">For:</strong> {course.audience}
                </p>
                <div className="mt-3 text-xs space-y-1 text-ink-700 border-y hairline-teal py-3">
                  <p>
                    <strong>Duration:</strong> {course.duration}
                  </p>
                  <p>
                    <strong>Fees:</strong> {course.fee}
                  </p>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-ink-700 flex-1">
                  {course.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-peacock-900 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={courseWaHref(course.title)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#1C8E59] hover:bg-[#17784B] text-white py-3 rounded-full text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Course Enquiry
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          7. WORK GALLERY & INSTAGRAM PREVIEW
         ================================================================= */}
      <section className="py-20 bg-porcelain-50 border-b hairline-teal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-gold-600 font-semibold mb-2">
                Lookbook &amp; Salon Space
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-peacock-900">
                Inside our <span className="italic">gallery</span>
              </h2>
            </div>
            <p className="text-xs text-ink-500 max-w-xs">
              Real Google Maps salon photos are labeled directly; sample service images are marked
              for preview until replaced with studio shoots.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item) => (
              <figure
                key={item.id}
                className="group relative rounded-2xl overflow-hidden border border-peacock-900/12 bg-porcelain-200 aspect-[4/3]"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-peacock-950/85 via-peacock-950/40 to-transparent p-4 pt-10 flex items-end justify-between gap-2">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-gold-300 font-semibold block">
                      {item.category}
                    </span>
                    <span className="font-display text-xl text-porcelain-50 leading-tight">
                      {item.title}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 text-[9px] uppercase tracking-wider px-2 py-0.5 rounded font-semibold ${
                      item.isSample
                        ? 'bg-porcelain-100/90 text-ink-700'
                        : 'bg-gold-500 text-peacock-950'
                    }`}
                  >
                    {item.isSample ? 'Sample' : 'Real Photo'}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Instagram Strip */}
          <div className="mt-16 pt-12 border-t hairline-teal">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-peacock-900 text-gold-300 flex items-center justify-center">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-peacock-900">
                    Follow {salonInfo.instagramHandle}
                  </h3>
                  <p className="text-xs text-ink-500">
                    Reels &amp; bridal updates — preview cards labeled below.
                  </p>
                </div>
              </div>
              <a
                href={salonInfo.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-peacock-900/20 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] text-peacock-900 hover:bg-porcelain-200 self-start sm:self-auto"
              >
                Open Instagram
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {instagramPosts.map((post) => (
                <a
                  key={post.id}
                  href={salonInfo.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative rounded-xl overflow-hidden border hairline-teal aspect-square bg-porcelain-200"
                >
                  <img
                    src={post.image.src}
                    alt={post.caption}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-peacock-950/60 opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end text-porcelain-50">
                    <p className="text-xs leading-snug">{post.caption}</p>
                  </div>
                  <span className="absolute top-2.5 left-2.5 text-[9px] uppercase tracking-wider bg-peacock-950/80 text-gold-300 px-2 py-0.5 rounded font-semibold">
                    {post.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          8. MEET THE TEAM (Neutral Initials — Never Stock Fake Staff!)
         ================================================================= */}
      <section className="py-20 bg-porcelain-100 border-b hairline-teal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold-600 font-semibold mb-2">
              Meet the Team
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-peacock-900">
              Led with warmth &amp; <span className="italic">craft</span>
            </h2>
            <p className="mt-3 text-sm text-ink-500">
              Real names verified from Google Maps reviews appear alongside editable team slots —
              no stock portraits are used to impersonate real staff.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-porcelain-50 border border-peacock-900/12 rounded-2xl p-6 text-center flex flex-col items-center"
              >
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center font-display text-2xl font-semibold border-2 mb-4 ${
                    member.verified
                      ? 'bg-peacock-900 text-gold-300 border-gold-500'
                      : 'bg-porcelain-200 text-ink-500 border-dashed border-ink-500/40'
                  }`}
                >
                  {member.initials}
                </div>
                <h3 className="font-display text-2xl font-semibold text-peacock-900 leading-tight">
                  {member.name}
                </h3>
                <p className="text-[11px] uppercase tracking-[0.14em] text-gold-600 font-semibold mt-1">
                  {member.role}
                </p>
                <p className="text-xs text-ink-500 leading-relaxed mt-3">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          9. VERIFIED GOOGLE MAPS REVIEWS (Peacock Band)
         ================================================================= */}
      <section className="peacock-texture text-porcelain-50 py-20 border-b hairline-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-gold-300 font-semibold mb-2">
                Real Google Maps Reviews · Verbatim
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium">
                Loved by <span className="italic text-gold-300">244 reviewers</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {reviewTopicChips.slice(0, 6).map((chip) => (
                <span
                  key={chip.label}
                  className="text-[11px] border border-gold-500/40 bg-peacock-950/60 text-gold-100 px-3 py-1 rounded-full tabular-nums"
                >
                  {chip.label} · {chip.count}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {realReviews.map((rev) => (
              <article
                key={rev.id}
                className="bg-peacock-950/65 border border-gold-500/30 rounded-2xl p-6 flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex text-gold-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-gold-400" />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase tracking-wider text-gold-300/90">
                    {rev.tag}
                  </span>
                </div>
                <p className="text-sm text-porcelain-100/85 leading-relaxed flex-1">
                  “{rev.text}”
                </p>
                <div className="mt-5 pt-3 border-t border-gold-500/20 flex items-center justify-between text-xs">
                  <span className="font-semibold text-gold-100">{rev.author}</span>
                  <span className="text-porcelain-100/55">{rev.date}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href={salonInfo.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-gold-400/60 text-gold-300 hover:bg-gold-500 hover:text-peacock-950 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              Read all {salonInfo.reviewCount} reviews on Google Maps
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================
          10. OPENING HOURS & FAQ
         ================================================================= */}
      <section className="py-20 bg-porcelain-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12">
          {/* FAQ Column */}
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold-600 font-semibold mb-2">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-4xl font-medium text-peacock-900 mb-7">
              Good to <span className="italic">know</span>
            </h2>
            <div className="divide-y divide-peacock-900/12 border-y border-peacock-900/12">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left"
                    >
                      <span className="font-display text-xl sm:text-2xl font-semibold text-peacock-900">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-gold-600 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-sm text-ink-700 leading-relaxed pr-6">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Hours & Quick CTA */}
          <div className="lg:col-span-5">
            <div className="bg-porcelain-50 border border-peacock-900/15 rounded-3xl p-7 shadow-card">
              <div className="flex items-center gap-2.5 mb-4">
                <Clock className="w-5 h-5 text-gold-600" />
                <h3 className="font-display text-3xl font-semibold text-peacock-900">
                  Opening Hours
                </h3>
              </div>
              <ul className="space-y-2 text-sm mb-6">
                {openingHours.map((row) => (
                  <li
                    key={row.day}
                    className="flex justify-between border-b hairline-teal pb-1.5 text-ink-700"
                  >
                    <span>{row.day}</span>
                    <span className="tabular-nums font-medium text-peacock-900">{row.hours}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-ink-500 mb-6 flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                <span>{salonInfo.shortAddress}</span>
              </p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${salonInfo.phoneDial}`}
                  className="inline-flex items-center justify-center gap-2 border border-peacock-900/20 text-peacock-900 py-3 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-porcelain-200"
                >
                  <Phone className="w-4 h-4 text-gold-600" />
                  Call Now
                </a>
                <a
                  href={waGeneralHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#1C8E59] hover:bg-[#17784B] text-white py-3 rounded-full text-xs font-semibold uppercase tracking-wider"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
