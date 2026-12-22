import React from 'react';

/**
 * Refined geometric SVG monogram inspired by SP Beauty Salon and Academy's
 * real storefront emblem (circular dark medallion, gold laurel wreath ring,
 * serif SP monogram with a delicate profile curve).
 */
export default function BrandMark({ size = 44, variant = 'dark', className = '' }) {
  const bg = variant === 'dark' ? '#072427' : '#FAF6F0';
  const stroke = variant === 'dark' ? '#D8B979' : '#0B3B3C';
  const gold = '#C6A15B';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="SP Beauty Salon and Academy emblem"
      role="img"
    >
      <circle cx="50" cy="50" r="47" fill={bg} stroke={gold} strokeWidth="2" />
      <circle cx="50" cy="50" r="40" stroke={stroke} strokeWidth="1" strokeOpacity="0.65" />

      {/* Left delicate botanical laurel arc */}
      <path
        d="M24 27 C14 40 14 60 26 74"
        stroke={gold}
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M21 36 L14 33" stroke={gold} strokeWidth="1.1" strokeLinecap="round" />
      <path d="M18 46 L11 45" stroke={gold} strokeWidth="1.1" strokeLinecap="round" />
      <path d="M18 57 L12 59" stroke={gold} strokeWidth="1.1" strokeLinecap="round" />
      <path d="M22 67 L17 72" stroke={gold} strokeWidth="1.1" strokeLinecap="round" />

      {/* Right delicate botanical laurel arc */}
      <path
        d="M76 27 C86 40 86 60 74 74"
        stroke={gold}
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M79 36 L86 33" stroke={gold} strokeWidth="1.1" strokeLinecap="round" />
      <path d="M82 46 L89 45" stroke={gold} strokeWidth="1.1" strokeLinecap="round" />
      <path d="M82 57 L88 59" stroke={gold} strokeWidth="1.1" strokeLinecap="round" />
      <path d="M78 67 L83 72" stroke={gold} strokeWidth="1.1" strokeLinecap="round" />

      {/* Serif SP monogram */}
      <text
        x="50"
        y="61"
        textAnchor="middle"
        fill={variant === 'dark' ? '#E5CFA0' : '#0B3B3C'}
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="38"
        fontWeight="600"
        letterSpacing="-1.5"
      >
        SP
      </text>
      <line x1="34" y1="69" x2="66" y2="69" stroke={gold} strokeWidth="0.9" strokeOpacity="0.8" />
    </svg>
  );
}
