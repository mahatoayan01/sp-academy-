import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Lock, AlertCircle, ShieldAlert } from 'lucide-react';
import BrandMark from '../components/BrandMark.jsx';
import { ownerDemoCredentials } from '../data/salonData.js';
import { useSalon } from '../context/SalonContext.jsx';

export default function OwnerLoginPage() {
  const { isOwnerAuthenticated, loginOwner } = useSalon();
  const navigate = useNavigate();
  const [email, setEmail] = useState(ownerDemoCredentials.email);
  const [password, setPassword] = useState(ownerDemoCredentials.password);
  const [error, setError] = useState('');

  if (isOwnerAuthenticated) {
    return <Navigate to="/owner/dashboard" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = loginOwner(email, password);
    if (result.ok) {
      navigate('/owner/dashboard');
    } else {
      setError(result.error);
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-porcelain-100 min-h-[75vh] flex items-center">
      <div className="max-w-md mx-auto px-4 w-full">
        <div className="bg-porcelain-50 border border-peacock-900/15 rounded-3xl p-8 sm:p-10 shadow-atelier">
          <div className="flex flex-col items-center text-center mb-6">
            <BrandMark size={56} variant="dark" />
            <p className="mt-4 text-[10px] uppercase tracking-[0.22em] text-gold-600 font-semibold">
              Demo Owner Portal
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-peacock-900 mt-1">
              Owner Login
            </h1>
            <p className="text-xs text-ink-500 mt-2 leading-relaxed">
              Preview-only dashboard powered by browser localStorage. No real backend or private
              data is connected.
            </p>
          </div>

          <div className="bg-gold-100/80 border border-gold-500/45 rounded-2xl p-4 mb-6 text-xs text-ink-700 space-y-1">
            <p className="font-semibold text-peacock-900 flex items-center gap-1.5 mb-1">
              <ShieldAlert className="w-4 h-4 text-gold-600" />
              Demo Credentials (Preview Only)
            </p>
            <p>
              Email:{' '}
              <code className="bg-white px-1.5 py-0.5 rounded border border-peacock-900/10 font-mono">
                {ownerDemoCredentials.email}
              </code>
            </p>
            <p>
              Password:{' '}
              <code className="bg-white px-1.5 py-0.5 rounded border border-peacock-900/10 font-mono">
                {ownerDemoCredentials.password}
              </code>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-peacock-900/20 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-peacock-900/20 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
              />
            </div>

            {error && (
              <div className="flex items-start gap-2 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-xl p-3">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-peacock-900 hover:bg-peacock-800 text-porcelain-50 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              <Lock className="w-4 h-4 text-gold-400" />
              Sign In to Demo Dashboard
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
