import React, { useMemo, useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import {
  CalendarCheck2,
  IndianRupee,
  Clock,
  CheckCircle2,
  LogOut,
  RotateCcw,
  Plus,
} from 'lucide-react';
import { useSalon } from '../context/SalonContext.jsx';

const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

const STATUS_BADGE = {
  Pending: 'bg-amber-100 text-amber-900 border-amber-300',
  Confirmed: 'bg-teal-100 text-peacock-900 border-teal-300',
  Completed: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  Cancelled: 'bg-rose-100 text-rose-900 border-rose-300',
};

function getTodayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

export default function OwnerDashboardPage() {
  const {
    bookings,
    isOwnerAuthenticated,
    updateBookingStatus,
    resetSampleBookings,
    logoutOwner,
  } = useSalon();
  const [statusFilter, setStatusFilter] = useState('All');

  const todayIso = getTodayIso();

  const stats = useMemo(() => {
    const todays = bookings.filter((b) => b.date === todayIso && b.status !== 'Cancelled');
    const revenue = bookings
      .filter((b) => b.status === 'Confirmed' || b.status === 'Completed')
      .reduce((acc, b) => acc + (Number(b.amount) || 0), 0);
    const pending = bookings.filter((b) => b.status === 'Pending').length;
    const completed = bookings.filter((b) => b.status === 'Completed').length;
    return { todaysCount: todays.length, revenue, pending, completed };
  }, [bookings, todayIso]);

  const filtered = useMemo(() => {
    if (statusFilter === 'All') return bookings;
    return bookings.filter((b) => b.status === statusFilter);
  }, [bookings, statusFilter]);

  if (!isOwnerAuthenticated) {
    return <Navigate to="/owner/login" replace />;
  }

  return (
    <div className="bg-porcelain-100 min-h-screen pb-16">
      {/* Header Band */}
      <section className="peacock-texture text-porcelain-50 py-10 border-b hairline-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-gold-300 font-semibold">
              Demo Owner Dashboard · Stored in Browser LocalStorage
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-medium mt-1">
              Appointments &amp; <span className="italic text-gold-300">Payment History</span>
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/book"
              className="inline-flex items-center gap-1.5 bg-gold-500 text-peacock-950 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider"
            >
              <Plus className="w-3.5 h-3.5" />
              New Booking
            </Link>
            <button
              type="button"
              onClick={resetSampleBookings}
              className="inline-flex items-center gap-1.5 border border-gold-500/40 text-porcelain-100 hover:text-gold-300 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Sample
            </button>
            <button
              type="button"
              onClick={logoutOwner}
              className="inline-flex items-center gap-1.5 border border-porcelain-100/25 text-porcelain-100/80 hover:text-white px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider"
            >
              <LogOut className="w-3.5 h-3.5" />
              Log Out
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-porcelain-50 border border-peacock-900/12 rounded-2xl p-5 shadow-card">
            <div className="flex items-center justify-between text-ink-500 mb-2">
              <span className="text-[11px] uppercase tracking-[0.14em] font-semibold">
                Today’s Appointments
              </span>
              <CalendarCheck2 className="w-4 h-4 text-gold-600" />
            </div>
            <p className="font-display text-4xl font-semibold text-peacock-900 tabular-nums">
              {stats.todaysCount}
            </p>
            <p className="text-[11px] text-ink-500 mt-1">Date: {todayIso}</p>
          </div>

          <div className="bg-porcelain-50 border border-peacock-900/12 rounded-2xl p-5 shadow-card">
            <div className="flex items-center justify-between text-ink-500 mb-2">
              <span className="text-[11px] uppercase tracking-[0.14em] font-semibold">
                Demo Revenue
              </span>
              <IndianRupee className="w-4 h-4 text-gold-600" />
            </div>
            <p className="font-display text-4xl font-semibold text-peacock-900 tabular-nums">
              ₹{stats.revenue.toLocaleString('en-IN')}
            </p>
            <p className="text-[11px] text-ink-500 mt-1">Confirmed &amp; Completed</p>
          </div>

          <div className="bg-porcelain-50 border border-peacock-900/12 rounded-2xl p-5 shadow-card">
            <div className="flex items-center justify-between text-ink-500 mb-2">
              <span className="text-[11px] uppercase tracking-[0.14em] font-semibold">
                Pending Action
              </span>
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <p className="font-display text-4xl font-semibold text-peacock-900 tabular-nums">
              {stats.pending}
            </p>
            <p className="text-[11px] text-ink-500 mt-1">Awaiting confirmation</p>
          </div>

          <div className="bg-porcelain-50 border border-peacock-900/12 rounded-2xl p-5 shadow-card">
            <div className="flex items-center justify-between text-ink-500 mb-2">
              <span className="text-[11px] uppercase tracking-[0.14em] font-semibold">
                Completed
              </span>
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            </div>
            <p className="font-display text-4xl font-semibold text-peacock-900 tabular-nums">
              {stats.completed}
            </p>
            <p className="text-[11px] text-ink-500 mt-1">Total records: {bookings.length}</p>
          </div>
        </div>

        {/* Status Filter Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {['All', ...STATUS_OPTIONS].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.14em] border transition-colors ${
                  statusFilter === status
                    ? 'bg-peacock-900 text-porcelain-50 border-peacock-900'
                    : 'bg-porcelain-50 text-ink-700 border-peacock-900/15 hover:border-gold-500'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
          <p className="text-xs text-ink-500">
            Preloaded entries are labeled <strong>Sample</strong>. New bookings added via /book
            appear here immediately.
          </p>
        </div>

        {/* Bookings Table */}
        <div className="mt-5 bg-porcelain-50 border border-peacock-900/12 rounded-2xl overflow-hidden shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm min-w-[820px]">
              <thead className="bg-peacock-900 text-gold-300 text-[11px] uppercase tracking-[0.16em]">
                <tr>
                  <th className="py-4 px-5 font-semibold">Booking ID</th>
                  <th className="py-4 px-5 font-semibold">Guest</th>
                  <th className="py-4 px-5 font-semibold">Services / Package</th>
                  <th className="py-4 px-5 font-semibold">Date &amp; Slot</th>
                  <th className="py-4 px-5 font-semibold">Payment (Demo)</th>
                  <th className="py-4 px-5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-peacock-900/10">
                {filtered.map((b) => (
                  <tr key={b.id} className="hover:bg-porcelain-100/70 transition-colors">
                    <td className="py-4 px-5 font-semibold text-peacock-900 tabular-nums align-top">
                      {b.id}
                      {b.isSample && (
                        <span className="block mt-1 w-fit text-[10px] uppercase tracking-wider bg-gold-100 text-gold-600 px-2 py-0.5 rounded font-semibold">
                          Sample
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-5 align-top">
                      <p className="font-semibold text-ink-900">{b.customerName}</p>
                      <p className="text-xs text-ink-500 tabular-nums">{b.phone}</p>
                      <p className="text-[11px] text-ink-500 mt-0.5">{b.stylist}</p>
                    </td>
                    <td className="py-4 px-5 align-top max-w-[260px]">
                      <p className="text-ink-900 leading-snug">{b.services.join(', ')}</p>
                      {b.notes && <p className="text-xs text-ink-500 mt-1 italic">{b.notes}</p>}
                    </td>
                    <td className="py-4 px-5 align-top tabular-nums">
                      <p className="font-medium text-ink-900">{b.date}</p>
                      <p className="text-xs text-ink-500">{b.timeSlot}</p>
                    </td>
                    <td className="py-4 px-5 align-top tabular-nums">
                      <p className="font-semibold text-peacock-900">
                        {b.amount > 0 ? `₹${Number(b.amount).toLocaleString('en-IN')}` : 'Quote'}
                      </p>
                      <p className="text-xs text-ink-500">{b.paymentMethod}</p>
                      <p className="text-[11px] text-gold-600 font-medium">{b.paymentStatus}</p>
                    </td>
                    <td className="py-4 px-5 align-top">
                      <span
                        className={`inline-block text-[10px] font-bold uppercase tracking-wider border px-2.5 py-1 rounded-full mb-2 ${
                          STATUS_BADGE[b.status] || 'bg-gray-100 text-gray-800 border-gray-300'
                        }`}
                      >
                        {b.status}
                      </span>
                      <select
                        aria-label={`Change status for ${b.id}`}
                        value={b.status}
                        onChange={(e) => updateBookingStatus(b.id, e.target.value)}
                        className="block w-full rounded-lg border border-peacock-900/20 bg-white px-2.5 py-1.5 text-xs font-medium text-ink-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-sm text-ink-500">
                      No bookings match the selected status filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
