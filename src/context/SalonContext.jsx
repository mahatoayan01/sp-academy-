import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { initialBookings, ownerDemoCredentials, services as allServices } from '../data/salonData.js';

const STORAGE_KEYS = {
  bookings: 'sp_beauty_bookings_v1',
  cart: 'sp_beauty_cart_v1',
  ownerAuth: 'sp_beauty_owner_auth_v1',
};

const SalonContext = createContext(null);

function loadJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function SalonProvider({ children }) {
  const [bookings, setBookings] = useState(() => loadJson(STORAGE_KEYS.bookings, initialBookings));
  const [selectedServiceIds, setSelectedServiceIds] = useState(() => loadJson(STORAGE_KEYS.cart, []));
  const [isOwnerAuthenticated, setIsOwnerAuthenticated] = useState(() =>
    loadJson(STORAGE_KEYS.ownerAuth, false)
  );
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));
    } catch {
      // ignore quota errors
    }
  }, [bookings]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(selectedServiceIds));
    } catch {
      // ignore quota errors
    }
  }, [selectedServiceIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.ownerAuth, JSON.stringify(isOwnerAuthenticated));
    } catch {
      // ignore quota errors
    }
  }, [isOwnerAuthenticated]);

  const showToast = (message, tone = 'success') => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ message, tone, id: Date.now() });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3000);
  };

  const addServiceToBooking = (serviceId) => {
    const svc = allServices.find((item) => item.id === serviceId);
    if (!svc) return;
    setSelectedServiceIds((prev) => {
      if (prev.includes(serviceId)) {
        showToast(`${svc.name} is already in your booking list.`, 'info');
        return prev;
      }
      showToast(`Added ${svc.name} to your booking.`, 'success');
      return [...prev, serviceId];
    });
  };

  const removeServiceFromBooking = (serviceId) => {
    setSelectedServiceIds((prev) => prev.filter((id) => id !== serviceId));
  };

  const clearBookingCart = () => setSelectedServiceIds([]);

  const addBooking = (bookingInput) => {
    const id = `SP-${Math.floor(100000 + Math.random() * 900000)}`;
    const newRecord = {
      ...bookingInput,
      id,
      status: bookingInput.status || 'Pending',
      createdAt: new Date().toISOString(),
      isSample: false,
    };
    setBookings((prev) => [newRecord, ...prev]);
    clearBookingCart();
    return newRecord;
  };

  const updateBookingStatus = (bookingId, status) => {
    setBookings((prev) =>
      prev.map((item) => (item.id === bookingId ? { ...item, status } : item))
    );
    showToast(`Booking ${bookingId} marked as ${status}.`, 'success');
  };

  const resetSampleBookings = () => {
    setBookings(initialBookings);
    showToast('Restored initial sample bookings.', 'info');
  };

  const loginOwner = (email, password) => {
    const match =
      email.trim().toLowerCase() === ownerDemoCredentials.email.toLowerCase() &&
      password === ownerDemoCredentials.password;
    if (match) {
      setIsOwnerAuthenticated(true);
      return { ok: true };
    }
    return {
      ok: false,
      error: 'Invalid demo credentials. Use the demo email and password shown below.',
    };
  };

  const logoutOwner = () => {
    setIsOwnerAuthenticated(false);
  };

  const selectedServices = selectedServiceIds
    .map((id) => allServices.find((item) => item.id === id))
    .filter(Boolean);

  return (
    <SalonContext.Provider
      value={{
        bookings,
        selectedServiceIds,
        selectedServices,
        isOwnerAuthenticated,
        toast,
        addServiceToBooking,
        removeServiceFromBooking,
        clearBookingCart,
        addBooking,
        updateBookingStatus,
        resetSampleBookings,
        loginOwner,
        logoutOwner,
        showToast,
      }}
    >
      {children}
    </SalonContext.Provider>
  );
}

export function useSalon() {
  const ctx = useContext(SalonContext);
  if (!ctx) throw new Error('useSalon must be used inside SalonProvider');
  return ctx;
}
