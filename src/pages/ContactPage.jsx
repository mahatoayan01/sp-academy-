import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Instagram,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  GraduationCap,
} from 'lucide-react';
import { salonInfo } from '../data/salonData.js';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    topic: 'General Salon Enquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSubmitted(true);
  };

  const waHref = `https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent(
    `Hello SP Beauty Salon and Academy,\nName: ${form.name || '(Your Name)'}\nTopic: ${form.topic}\n${form.message || 'I would like more information.'}`
  )}`;

  return (
    <div>
      <section className="peacock-texture text-porcelain-50 py-16 sm:py-20 border-b hairline-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.26em] text-gold-300 font-semibold mb-3">
            Direct Support · Bodakdev, Ahmedabad
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium">
            Get in <span className="italic text-gold-300">touch</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-porcelain-100/80 max-w-2xl leading-relaxed">
            Reach out for bridal makeup consultations, service pricing quotes, group wedding bookings
            or Beauty Academy course admissions.
          </p>
        </div>
      </section>

      <section className="py-16 bg-porcelain-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          {/* Quick Contact Cards */}
          <div className="lg:col-span-5 space-y-5">
            <a
              href={`https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent(
                'Hello SP Beauty Salon and Academy, I have an enquiry.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="block bg-peacock-900 text-porcelain-50 rounded-2xl p-6 border border-gold-500/40 hover:border-gold-400 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#1C8E59] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold-300 font-semibold">
                    Fastest Response
                  </p>
                  <p className="font-display text-2xl font-semibold">WhatsApp Enquiry</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-porcelain-100/80 tabular-nums">
                Message us directly on {salonInfo.phoneDisplay} for prices, bridal dates or academy
                batch enquiries.
              </p>
            </a>

            <div className="bg-porcelain-50 border border-peacock-900/12 rounded-2xl p-6 space-y-5">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gold-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-ink-500 font-semibold">
                    Phone
                  </p>
                  <a
                    href={`tel:${salonInfo.phoneDial}`}
                    className="block text-base font-semibold text-peacock-900 mt-0.5 tabular-nums hover:text-gold-600"
                  >
                    {salonInfo.phoneDisplay}
                  </a>
                  <a
                    href={`tel:${salonInfo.secondaryPhoneDial}`}
                    className="block text-sm text-ink-700 mt-0.5 tabular-nums hover:text-peacock-900"
                  >
                    {salonInfo.secondaryPhoneDisplay} (Menu Poster)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Instagram className="w-5 h-5 text-gold-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-ink-500 font-semibold">
                    Instagram
                  </p>
                  <a
                    href={salonInfo.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-base font-semibold text-peacock-900 hover:text-gold-600 mt-0.5 inline-block"
                  >
                    {salonInfo.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-ink-500 font-semibold">
                    Hours
                  </p>
                  <p className="text-sm text-ink-700 mt-0.5">Monday – Sunday: 10:00 AM – 9:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-ink-500 font-semibold">
                    Address
                  </p>
                  <p className="text-sm text-ink-700 mt-0.5 leading-relaxed">{salonInfo.address}</p>
                </div>
              </div>
            </div>

            <div className="bg-gold-100/80 border border-gold-500/40 rounded-2xl p-6">
              <div className="flex items-center gap-2.5 text-peacock-900 mb-2">
                <GraduationCap className="w-5 h-5 text-gold-600" />
                <h3 className="font-display text-xl font-semibold">Academy Course Admissions</h3>
              </div>
              <p className="text-sm text-ink-700 leading-relaxed mb-3">
                Interested in learning theory + practical beauty skills with real-person demos? Send
                us a quick course enquiry on WhatsApp.
              </p>
              <a
                href={`https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent(
                  'Hello SP Beauty Salon and Academy, I would like to enquire about your Beauty Academy courses, duration, batch timings and fees.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] bg-peacock-900 text-porcelain-50 px-4 py-2.5 rounded-full hover:bg-peacock-800"
              >
                <MessageCircle className="w-3.5 h-3.5 text-gold-400" />
                Course Enquiry
              </a>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-porcelain-50 border border-peacock-900/12 rounded-2xl p-7 sm:p-10 shadow-card">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-peacock-900">
                Send an Enquiry
              </h2>
              <p className="text-sm text-ink-500 mt-2">
                Demo static form — prepare your message here and optionally forward it directly on
                WhatsApp. No backend server is used.
              </p>

              {submitted ? (
                <div className="mt-8 bg-peacock-50 border border-peacock-700/20 rounded-2xl p-8 text-center">
                  <CheckCircle2 className="w-10 h-10 text-peacock-900 mx-auto mb-3" />
                  <h3 className="font-display text-2xl font-semibold text-peacock-900">
                    Thank you, {form.name}
                  </h3>
                  <p className="text-sm text-ink-700 mt-2 max-w-md mx-auto">
                    Your enquiry draft is ready. Because this is a static demo website with no
                    backend server, tap below to send it directly to our salon on WhatsApp.
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#1C8E59] hover:bg-[#17784B] text-white px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.15em]"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: '',
                          phone: '',
                          topic: 'General Salon Enquiry',
                          message: '',
                        });
                      }}
                      className="px-6 py-3 rounded-full border border-peacock-900/20 text-peacock-900 text-xs font-semibold uppercase tracking-[0.15em]"
                    >
                      New Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Ananya Mehta"
                        className="w-full rounded-xl border border-peacock-900/20 bg-white px-4 py-3 text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-2">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="e.g. 98765 43210"
                        className="w-full rounded-xl border border-peacock-900/20 bg-white px-4 py-3 text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-2">
                      Enquiry Topic
                    </label>
                    <select
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="w-full rounded-xl border border-peacock-900/20 bg-white px-4 py-3 text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    >
                      <option>General Salon Enquiry</option>
                      <option>Bridal / Wedding Makeup Consultation</option>
                      <option>Beauty Academy Course Enquiry</option>
                      <option>Hair Colour / Keratin Quote</option>
                      <option>Glow Packages Availability</option>
                      <option>Group / Family Wedding Booking</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-2">
                      Message
                    </label>
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share your preferred date, event type, or any questions..."
                      className="w-full rounded-xl border border-peacock-900/20 bg-white px-4 py-3 text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 bg-peacock-900 hover:bg-peacock-800 text-porcelain-50 px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
                    >
                      <Send className="w-4 h-4 text-gold-400" />
                      Prepare Enquiry
                    </button>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 border border-peacock-900/20 hover:bg-porcelain-200 text-peacock-900 px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-700" />
                      Open WhatsApp Directly
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
