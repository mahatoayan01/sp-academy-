import React, { useState, useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  Instagram,
  Menu,
  X,
  CalendarDays,
  MapPin,
  Clock,
  Lock,
  CheckCircle2,
  Info,
} from 'lucide-react';
import BrandMark from './BrandMark.jsx';
import { salonInfo, openingHours } from '../data/salonData.js';
import { useSalon } from '../context/SalonContext.jsx';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/location', label: 'Location' },
  { to: '/contact', label: 'Contact' },
];

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { selectedServices, toast } = useSalon();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isOwnerArea = location.pathname.startsWith('/owner');
  const waHref = `https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent(
    'Hello SP Beauty Salon and Academy, I would like to enquire about an appointment.'
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-porcelain-100 text-ink-900 overflow-x-clip">
      {/* Slim Top Info Bar */}
      <div className="bg-peacock-950 text-porcelain-100/90 text-[11px] tracking-[0.14em] uppercase border-b hairline-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <span className="truncate font-medium text-gold-300">
              {salonInfo.exclusivityBadge}
            </span>
            <span className="hidden md:inline text-porcelain-100/40">•</span>
            <span className="hidden md:flex items-center gap-1.5 text-porcelain-100/80">
              <Clock className="w-3 h-3 text-gold-400" />
              Open Daily: 10 AM – 9 PM
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href={`tel:${salonInfo.phoneDial}`}
              className="hover:text-gold-300 transition-colors flex items-center gap-1.5 tabular-nums"
            >
              <Phone className="w-3 h-3 text-gold-400" />
              <span className="hidden sm:inline">{salonInfo.phoneDisplay}</span>
              <span className="sm:hidden">Call</span>
            </a>
            <Link
              to="/owner/login"
              className="hidden sm:flex items-center gap-1 text-porcelain-100/70 hover:text-gold-300 transition-colors"
            >
              <Lock className="w-3 h-3" />
              Owner
            </Link>
          </div>
        </div>
      </div>

      {/* Main Architectural Navigation Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-porcelain-100/95 backdrop-blur-md shadow-card border-peacock-900/10'
            : 'bg-porcelain-100 border-peacock-900/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <BrandMark size={44} variant="dark" className="transition-transform duration-300 group-hover:scale-105" />
            <div className="leading-tight">
              <span className="block font-display text-xl sm:text-2xl font-semibold tracking-wide text-peacock-900">
                SP Beauty
              </span>
              <span className="block text-[10px] tracking-[0.22em] uppercase text-gold-600 font-semibold">
                Salon &amp; Academy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative text-xs font-semibold uppercase tracking-[0.18em] py-1.5 transition-colors ${
                    isActive
                      ? 'text-peacock-900 after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-gold-500'
                      : 'text-ink-700 hover:text-peacock-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 bg-peacock-900 hover:bg-peacock-800 text-porcelain-50 text-xs font-semibold uppercase tracking-[0.16em] px-5 py-3 rounded-full border border-gold-500/40 shadow-card transition-all hover:shadow-gold"
            >
              <CalendarDays className="w-3.5 h-3.5 text-gold-400" />
              Book Now
              {selectedServices.length > 0 && (
                <span className="ml-0.5 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-gold-500 text-peacock-950 text-[10px] font-bold tabular-nums">
                  {selectedServices.length}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-peacock-900/15 text-peacock-900 hover:bg-porcelain-200 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-porcelain-50 border-t border-peacock-900/10 px-4 pt-3 pb-6 shadow-atelier">
            <nav className="flex flex-col divide-y divide-peacock-900/10">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `py-3.5 text-xs font-semibold uppercase tracking-[0.18em] ${
                      isActive ? 'text-peacock-900' : 'text-ink-700'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/owner/login"
                className="py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink-500 flex items-center gap-2"
              >
                <Lock className="w-3.5 h-3.5" />
                Owner Login (Demo)
              </Link>
            </nav>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-peacock-900/20 text-peacock-900 text-xs font-semibold uppercase tracking-wider"
              >
                <MessageCircle className="w-4 h-4 text-emerald-700" />
                WhatsApp
              </a>
              <Link
                to="/book"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-peacock-900 text-porcelain-50 text-xs font-semibold uppercase tracking-wider"
              >
                <CalendarDays className="w-4 h-4 text-gold-400" />
                Book Now
                {selectedServices.length > 0 && (
                  <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-gold-500 text-peacock-950 text-[10px] font-bold tabular-nums">
                    {selectedServices.length}
                  </span>
                )}
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className={`flex-1 ${!isOwnerArea ? 'pb-20 md:pb-0' : ''}`}>
        <Outlet />
      </main>

      {/* Architectural Dark Peacock Footer */}
      <footer className="peacock-texture text-porcelain-100 border-t hairline-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-5">
                <BrandMark size={48} variant="dark" />
                <div>
                  <h3 className="font-display text-2xl font-semibold text-gold-300 leading-none">
                    SP Beauty
                  </h3>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-porcelain-100/70 mt-1">
                    Salon &amp; Academy
                  </p>
                </div>
              </div>
              <p className="text-sm text-porcelain-100/75 leading-relaxed mb-4">
                {salonInfo.exclusivityBadge}. “{salonInfo.tagline}” — bridal makeup, hair care, skin
                treatments, nails and hands-on beauty training in Bodakdev, Ahmedabad.
              </p>
              <a
                href={salonInfo.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-gold-300 hover:text-gold-100 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                {salonInfo.instagramHandle}
              </a>
            </div>

            {/* Explore */}
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] text-gold-400 font-semibold mb-4">
                Explore
              </h4>
              <ul className="space-y-2.5 text-sm text-porcelain-100/80">
                <li>
                  <Link to="/" className="hover:text-gold-300 transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-gold-300 transition-colors">
                    Services &amp; Packages
                  </Link>
                </li>
                <li>
                  <Link to="/#academy" className="hover:text-gold-300 transition-colors">
                    Beauty Academy
                  </Link>
                </li>
                <li>
                  <Link to="/book" className="hover:text-gold-300 transition-colors">
                    Book Appointment
                  </Link>
                </li>
                <li>
                  <Link to="/location" className="hover:text-gold-300 transition-colors">
                    Location &amp; Map
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-gold-300 transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] text-gold-400 font-semibold mb-4">
                Opening Hours
              </h4>
              <ul className="space-y-1.5 text-sm text-porcelain-100/80">
                {openingHours.map((row) => (
                  <li key={row.day} className="flex justify-between gap-4 border-b border-gold-500/10 pb-1">
                    <span>{row.day.slice(0, 3)}</span>
                    <span className="tabular-nums text-porcelain-100/90">{row.hours}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[11px] text-porcelain-100/55">
                Holiday hours (e.g. festivals) may vary. Call ahead to confirm.
              </p>
            </div>

            {/* Visit */}
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] text-gold-400 font-semibold mb-4">
                Visit &amp; Connect
              </h4>
              <p className="flex items-start gap-2.5 text-sm text-porcelain-100/80 leading-relaxed mb-4">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                <span>{salonInfo.address}</span>
              </p>
              <div className="space-y-2 text-sm">
                <a
                  href={`tel:${salonInfo.phoneDial}`}
                  className="flex items-center gap-2.5 text-porcelain-100/90 hover:text-gold-300 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                  {salonInfo.phoneDisplay}
                </a>
                <a
                  href={`tel:${salonInfo.secondaryPhoneDial}`}
                  className="flex items-center gap-2.5 text-porcelain-100/75 hover:text-gold-300 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-gold-400/70 shrink-0" />
                  {salonInfo.secondaryPhoneDisplay}
                </a>
              </div>
              <div className="mt-5">
                <Link
                  to="/owner/login"
                  className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-porcelain-100/60 hover:text-gold-300 border border-gold-500/25 px-3.5 py-2 rounded-full transition-colors"
                >
                  <Lock className="w-3 h-3" />
                  Owner Dashboard (Demo)
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-gold-500/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-porcelain-100/55">
            <p>© {new Date().getFullYear()} {salonInfo.name}. Demo website built for preview.</p>
            <p>Women-owned · Exclusively for ladies · Bodakdev, Ahmedabad</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp & Call Cluster (positioned cleanly ABOVE mobile Book Now bar) */}
      {!isOwnerArea && (
        <div className="fixed right-4 bottom-24 md:bottom-6 z-40 flex flex-col gap-2.5">
          <a
            href={`tel:${salonInfo.phoneDial}`}
            aria-label="Call SP Beauty Salon and Academy"
            className="w-12 h-12 rounded-full bg-peacock-900 text-gold-300 border border-gold-500/50 shadow-atelier flex items-center justify-center hover:bg-peacock-800 hover:scale-105 transition-all"
          >
            <Phone className="w-5 h-5" />
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            className="w-12 h-12 rounded-full bg-[#1C8E59] text-white border border-white/30 shadow-atelier flex items-center justify-center hover:bg-[#17784B] hover:scale-105 transition-all"
          >
            <MessageCircle className="w-5 h-5" />
          </a>
        </div>
      )}

      {/* Sticky Mobile "Book Now" Bar — non-overlapping with floating buttons */}
      {!isOwnerArea && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-porcelain-50/95 backdrop-blur-md border-t border-peacock-900/15 px-4 py-3 shadow-[0_-8px_24px_rgba(11,59,60,0.08)]">
          <div className="flex items-center gap-3">
            <Link
              to="/services"
              className="flex-1 text-center py-3 rounded-full border border-peacock-900/20 text-peacock-900 text-xs font-semibold uppercase tracking-[0.14em]"
            >
              Services
            </Link>
            <Link
              to="/book"
              className="flex-[1.5] inline-flex items-center justify-center gap-2 py-3 rounded-full bg-peacock-900 text-porcelain-50 border border-gold-500/40 text-xs font-semibold uppercase tracking-[0.14em]"
            >
              <CalendarDays className="w-4 h-4 text-gold-400" />
              Book Now
              {selectedServices.length > 0 && (
                <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-gold-500 text-peacock-950 text-[10px] font-bold">
                  {selectedServices.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed left-1/2 -translate-x-1/2 top-24 z-50 flex items-center gap-2.5 bg-peacock-950 text-porcelain-50 border border-gold-500/50 px-5 py-3 rounded-full shadow-atelier text-xs sm:text-sm max-w-[92vw]"
        >
          {toast.tone === 'info' ? (
            <Info className="w-4 h-4 text-gold-400 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
          )}
          <span className="truncate">{toast.message}</span>
        </div>
      )}
    </div>
  );
}
