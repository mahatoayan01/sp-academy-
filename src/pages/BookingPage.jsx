import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CalendarDays,
  Clock,
  User,
  Trash2,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  MessageCircle,
  CreditCard,
  ArrowLeft,
} from 'lucide-react';
import {
  services as allServices,
  packages,
  stylistsForBooking,
  timeSlots,
  salonInfo,
} from '../data/salonData.js';
import { useSalon } from '../context/SalonContext.jsx';

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseSlotHour(slotStr) {
  const [time, meridiem] = slotStr.split(' ');
  const [hStr, mStr] = time.split(':');
  let hour = Number(hStr);
  const minute = Number(mStr);
  if (meridiem === 'PM' && hour !== 12) hour += 12;
  if (meridiem === 'AM' && hour === 12) hour = 0;
  return hour * 60 + minute;
}

export default function BookingPage() {
  const [searchParams] = useSearchParams();
  const packageParam = searchParams.get('package');
  const {
    selectedServices,
    addServiceToBooking,
    removeServiceFromBooking,
    addBooking,
  } = useSalon();

  const [selectedPackageId, setSelectedPackageId] = useState(
    packages.some((p) => p.id === packageParam) ? packageParam : ''
  );
  const [date, setDate] = useState(getTodayIso());
  const [timeSlot, setTimeSlot] = useState('');
  const [stylist, setStylist] = useState(stylistsForBooking[0].label);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Pay at Salon');
  const [error, setError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    if (packageParam && packages.some((p) => p.id === packageParam)) {
      setSelectedPackageId(packageParam);
    }
  }, [packageParam]);

  const todayIso = getTodayIso();
  const selectedPackage = packages.find((p) => p.id === selectedPackageId) || null;

  // Compute disabled slots for today (past times) while enforcing 10 AM - 9 PM opening hours
  const availableSlots = useMemo(() => {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    return timeSlots.map((slot) => {
      const slotMinutes = parseSlotHour(slot);
      const outsideHours = slotMinutes < 10 * 60 || slotMinutes > 20 * 60 + 30;
      const isPastToday = date === todayIso && slotMinutes <= currentMinutes + 15;
      return {
        label: slot,
        disabled: outsideHours || isPastToday,
      };
    });
  }, [date, todayIso]);

  useEffect(() => {
    if (timeSlot) {
      const stillValid = availableSlots.find((s) => s.label === timeSlot && !s.disabled);
      if (!stillValid) setTimeSlot('');
    }
  }, [date, availableSlots, timeSlot]);

  const estimatedTotal = useMemo(() => {
    const serviceSum = selectedServices.reduce((acc, item) => acc + (item.price || 0), 0);
    return serviceSum + (selectedPackage ? selectedPackage.price : 0);
  }, [selectedServices, selectedPackage]);

  const hasQuoteOnlyServices = selectedServices.some((item) => item.price == null);

  const handleConfirm = (e) => {
    e.preventDefault();
    setError('');

    if (selectedServices.length === 0 && !selectedPackage) {
      setError('Please select at least one service or a Glow Package to book.');
      return;
    }
    if (!date || date < todayIso) {
      setError('Please choose today or a future date.');
      return;
    }
    if (!timeSlot) {
      setError('Please select an available time slot between 10:00 AM and 8:00 PM.');
      return;
    }
    if (!customerName.trim() || !phone.trim()) {
      setError('Please enter your name and phone number.');
      return;
    }

    const bookedItems = [
      ...(selectedPackage ? [`${selectedPackage.name} (Package)`] : []),
      ...selectedServices.map((s) => s.name),
    ];

    const record = addBooking({
      customerName: customerName.trim(),
      phone: phone.trim(),
      services: bookedItems,
      stylist,
      date,
      timeSlot,
      amount: estimatedTotal,
      paymentMethod,
      paymentStatus:
        paymentMethod === 'Pay at Salon' ? 'Pay at Salon' : 'Demo Paid (no charge)',
      status: 'Pending',
      notes: notes.trim(),
    });

    setConfirmedBooking(record);
    setSelectedPackageId('');
  };

  if (confirmedBooking) {
    const waConfirmHref = `https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent(
      `Hello SP Beauty Salon and Academy, I just placed a booking request (${confirmedBooking.id}).\nName: ${confirmedBooking.customerName}\nDate: ${confirmedBooking.date}\nTime: ${confirmedBooking.timeSlot}\nStylist: ${confirmedBooking.stylist}\nServices: ${confirmedBooking.services.join(', ')}`
    )}`;

    return (
      <section className="py-20 bg-porcelain-100 min-h-[75vh] flex items-center">
        <div className="max-w-2xl mx-auto px-4 w-full">
          <div className="bg-porcelain-50 border border-gold-500/60 rounded-3xl p-8 sm:p-10 shadow-atelier text-center">
            <div className="w-16 h-16 rounded-full bg-peacock-900 text-gold-300 flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold-600 font-semibold">
              Booking Saved Locally (Demo Preview)
            </p>
            <h1 className="font-display text-4xl font-semibold text-peacock-900 mt-2">
              Request Confirmed — {confirmedBooking.id}
            </h1>
            <p className="text-sm text-ink-500 mt-2">
              Thank you, <strong className="text-ink-900">{confirmedBooking.customerName}</strong>.
              Your appointment is saved in this browser and now appears in the{' '}
              <Link to="/owner/dashboard" className="underline text-peacock-900 font-medium">
                Owner Dashboard
              </Link>
              .
            </p>

            <div className="mt-7 bg-porcelain-100 border hairline-teal rounded-2xl p-5 text-left text-sm space-y-2.5">
              <div className="flex justify-between gap-4">
                <span className="text-ink-500">Date &amp; Time</span>
                <span className="font-semibold text-peacock-900 tabular-nums">
                  {confirmedBooking.date} · {confirmedBooking.timeSlot}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-ink-500">Stylist</span>
                <span className="font-medium text-ink-900">{confirmedBooking.stylist}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-ink-500">Selected</span>
                <span className="font-medium text-ink-900 text-right">
                  {confirmedBooking.services.join(', ')}
                </span>
              </div>
              <div className="flex justify-between gap-4 pt-2 border-t hairline-teal">
                <span className="text-ink-500">Payment</span>
                <span className="font-semibold text-peacock-900">
                  {confirmedBooking.paymentMethod} ({confirmedBooking.paymentStatus})
                </span>
              </div>
              {confirmedBooking.amount > 0 && (
                <div className="flex justify-between gap-4">
                  <span className="text-ink-500">Estimated Package Total</span>
                  <span className="font-semibold text-peacock-900 tabular-nums">
                    ₹{confirmedBooking.amount.toLocaleString('en-IN')}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
              <a
                href={waConfirmHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#1C8E59] hover:bg-[#17784B] text-white px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.15em]"
              >
                <MessageCircle className="w-4 h-4" />
                Share via WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setConfirmedBooking(null)}
                className="inline-flex items-center justify-center gap-2 border border-peacock-900/20 text-peacock-900 px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.15em] hover:bg-porcelain-200"
              >
                Book Another Slot
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div>
      <section className="peacock-texture text-porcelain-50 py-14 sm:py-16 border-b hairline-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-gold-300 hover:text-gold-100 mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Services
          </Link>
          <h1 className="font-display text-4xl sm:text-5xl font-medium">
            Book your <span className="italic text-gold-300">appointment</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-porcelain-100/80 max-w-2xl">
            Exclusively for ladies · Open daily 10:00 AM – 9:00 PM. Past dates and times outside
            opening hours are blocked automatically.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-porcelain-100">
        <form
          onSubmit={handleConfirm}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start"
        >
          {/* Left Form Columns */}
          <div className="lg:col-span-7 space-y-7">
            {/* Step 1: Select Package / Services */}
            <div className="bg-porcelain-50 border border-peacock-900/12 rounded-2xl p-6 sm:p-8 shadow-card">
              <p className="text-[11px] uppercase tracking-[0.22em] text-gold-600 font-semibold">
                Step 01
              </p>
              <h2 className="font-display text-3xl font-semibold text-peacock-900 mt-1 mb-5">
                Choose Glow Package or Services
              </h2>

              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-2">
                Optional: Select a Festive Glow Package
              </label>
              <select
                value={selectedPackageId}
                onChange={(e) => setSelectedPackageId(e.target.value)}
                className="w-full rounded-xl border border-peacock-900/20 bg-white px-4 py-3 text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-gold-500 mb-5"
              >
                <option value="">No package selected</option>
                {packages.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.name} — ₹{pkg.price.toLocaleString('en-IN')} (reg. ₹
                    {pkg.regularPrice.toLocaleString('en-IN')})
                  </option>
                ))}
              </select>

              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-2">
                Quick-Add Individual Service
              </label>
              <select
                defaultValue=""
                onChange={(e) => {
                  if (e.target.value) {
                    addServiceToBooking(e.target.value);
                    e.target.value = '';
                  }
                }}
                className="w-full rounded-xl border border-peacock-900/20 bg-white px-4 py-3 text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
              >
                <option value="" disabled>
                  + Add a hair, skin, bridal, nail or waxing service...
                </option>
                {allServices.map((svc) => (
                  <option key={svc.id} value={svc.id}>
                    {svc.name} ({svc.duration}) — {svc.priceLabel}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 2: Date, Time Slot & Stylist */}
            <div className="bg-porcelain-50 border border-peacock-900/12 rounded-2xl p-6 sm:p-8 shadow-card">
              <p className="text-[11px] uppercase tracking-[0.22em] text-gold-600 font-semibold">
                Step 02
              </p>
              <h2 className="font-display text-3xl font-semibold text-peacock-900 mt-1 mb-5">
                Date, Time Slot &amp; Stylist
              </h2>

              <div className="grid sm:grid-cols-2 gap-5 mb-6">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-2">
                    <CalendarDays className="w-3.5 h-3.5 text-gold-600" />
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    min={todayIso}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="w-full rounded-xl border border-peacock-900/20 bg-white px-4 py-3 text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-gold-500 tabular-nums"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-2">
                    <User className="w-3.5 h-3.5 text-gold-600" />
                    Preferred Stylist
                  </label>
                  <select
                    value={stylist}
                    onChange={(e) => setStylist(e.target.value)}
                    className="w-full rounded-xl border border-peacock-900/20 bg-white px-4 py-3 text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  >
                    {stylistsForBooking.map((st) => (
                      <option key={st.id} value={st.label}>
                        {st.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-3">
                  <Clock className="w-3.5 h-3.5 text-gold-600" />
                  Select Time Slot (10:00 AM – 8:00 PM last start) *
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
                  {availableSlots.map((slot) => {
                    const active = timeSlot === slot.label;
                    return (
                      <button
                        key={slot.label}
                        type="button"
                        disabled={slot.disabled}
                        onClick={() => setTimeSlot(slot.label)}
                        className={`py-2.5 px-2 rounded-xl text-xs font-semibold tabular-nums border transition-all ${
                          slot.disabled
                            ? 'bg-porcelain-200/70 text-ink-500/50 border-transparent cursor-not-allowed line-through'
                            : active
                              ? 'bg-peacock-900 text-porcelain-50 border-peacock-900 shadow-card'
                              : 'bg-white text-ink-700 border-peacock-900/15 hover:border-gold-500 hover:text-peacock-900'
                        }`}
                      >
                        {slot.label}
                      </button>
                    );
                  })}
                </div>
                {availableSlots.every((s) => s.disabled) && (
                  <p className="mt-3 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5">
                    No remaining slots today. Please pick tomorrow or a later date.
                  </p>
                )}
              </div>
            </div>

            {/* Step 3: Guest Details & Demo Payment */}
            <div className="bg-porcelain-50 border border-peacock-900/12 rounded-2xl p-6 sm:p-8 shadow-card">
              <p className="text-[11px] uppercase tracking-[0.22em] text-gold-600 font-semibold">
                Step 03
              </p>
              <h2 className="font-display text-3xl font-semibold text-peacock-900 mt-1 mb-5">
                Your Details &amp; Payment Choice
              </h2>

              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Kavita Desai"
                    className="w-full rounded-xl border border-peacock-900/20 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-2">
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 98765 43210"
                    className="w-full rounded-xl border border-peacock-900/20 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-2">
                  Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Bridal event date, preferred hair shade, allergies, etc."
                  className="w-full rounded-xl border border-peacock-900/20 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>

              <div className="bg-gold-100/70 border border-gold-500/45 rounded-2xl p-4 mb-5 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-peacock-900 shrink-0 mt-0.5" />
                <div className="text-xs text-ink-700 leading-relaxed">
                  <strong className="text-peacock-900">Demo payment - no money is charged.</strong>{' '}
                  This preview site never collects real card numbers or bank credentials.
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                {['Pay at Salon', 'Demo UPI / Google Pay', 'Demo Card Payment'].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`p-3.5 rounded-xl border text-xs font-semibold text-left flex items-center gap-2 transition-all ${
                      paymentMethod === method
                        ? 'bg-peacock-900 text-porcelain-50 border-peacock-900'
                        : 'bg-white text-ink-700 border-peacock-900/15 hover:border-gold-500'
                    }`}
                  >
                    <CreditCard
                      className={`w-4 h-4 shrink-0 ${
                        paymentMethod === method ? 'text-gold-400' : 'text-gold-600'
                      }`}
                    />
                    <span>{method}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Summary Sidebar */}
          <aside className="lg:col-span-5 lg:sticky lg:top-[100px]">
            <div className="bg-peacock-900 text-porcelain-50 border border-gold-500/45 rounded-3xl p-7 shadow-atelier">
              <p className="text-[11px] uppercase tracking-[0.22em] text-gold-300 font-semibold">
                Booking Summary
              </p>
              <h2 className="font-display text-3xl font-semibold mt-1 mb-5">Your Appointment</h2>

              <div className="space-y-3 min-h-[100px]">
                {selectedPackage && (
                  <div className="flex items-start justify-between gap-3 bg-peacock-950/60 border border-gold-500/25 rounded-xl p-3.5">
                    <div>
                      <p className="text-sm font-semibold text-gold-300">{selectedPackage.name}</p>
                      <p className="text-[11px] text-porcelain-100/65">Glow Package</p>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="text-sm font-semibold tabular-nums">
                        ₹{selectedPackage.price.toLocaleString('en-IN')}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedPackageId('')}
                        aria-label="Remove package"
                        className="text-porcelain-100/50 hover:text-gold-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {selectedServices.map((svc) => (
                  <div
                    key={svc.id}
                    className="flex items-start justify-between gap-3 bg-peacock-950/40 border border-gold-500/15 rounded-xl p-3.5"
                  >
                    <div>
                      <p className="text-sm font-medium text-porcelain-50">{svc.name}</p>
                      <p className="text-[11px] text-porcelain-100/60">{svc.duration}</p>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="text-xs text-gold-300">{svc.priceLabel}</span>
                      <button
                        type="button"
                        onClick={() => removeServiceFromBooking(svc.id)}
                        aria-label={`Remove ${svc.name}`}
                        className="text-porcelain-100/50 hover:text-gold-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}

                {!selectedPackage && selectedServices.length === 0 && (
                  <div className="border border-dashed border-gold-500/35 rounded-xl p-6 text-center text-sm text-porcelain-100/65">
                    No services selected yet. Choose a package or add a service on the left.
                  </div>
                )}
              </div>

              <div className="mt-6 pt-5 border-t border-gold-500/25 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-porcelain-100/70">Date</span>
                  <span className="tabular-nums font-medium">{date || '—'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-porcelain-100/70">Time</span>
                  <span className="tabular-nums font-medium">{timeSlot || 'Select a slot'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-porcelain-100/70">Stylist</span>
                  <span className="font-medium text-right max-w-[180px] truncate">{stylist}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gold-500/20 text-base">
                  <span className="text-gold-300 font-semibold">Estimated Total</span>
                  <span className="font-display text-2xl font-semibold text-gold-300 tabular-nums">
                    {estimatedTotal > 0
                      ? `₹${estimatedTotal.toLocaleString('en-IN')}`
                      : hasQuoteOnlyServices
                        ? 'Quote on request'
                        : '₹0'}
                  </span>
                </div>
                {hasQuoteOnlyServices && (
                  <p className="text-[11px] text-porcelain-100/60">
                    Individual services marked “Price on request” will be confirmed by the salon.
                  </p>
                )}
              </div>

              {error && (
                <div className="mt-4 flex items-start gap-2 bg-rose-950/60 border border-rose-400/50 text-rose-100 text-xs rounded-xl p-3">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="mt-6 w-full bg-gold-500 hover:bg-gold-400 text-peacock-950 font-bold text-xs uppercase tracking-[0.18em] py-4 rounded-full shadow-gold transition-all"
              >
                Confirm Booking (Demo)
              </button>
              <p className="mt-3 text-center text-[11px] text-porcelain-100/60">
                Demo payment - no money is charged.
              </p>
            </div>
          </aside>
        </form>
      </section>
    </div>
  );
}
