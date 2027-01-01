import React from 'react';
import { ASSETS, EVENT_INFO } from '../config/invitationConfig';

interface OrnamentFrameProps {
  children: React.ReactNode;
  pageKey: string;
  showHeaderLogo?: boolean;
  isOpening?: boolean;
  className?: string;
}

/**
 * Refined emerald-and-gold Islamic geometric corner medallion for bottom corners,
 * harmonizing with the attached top corner lantern PNGs so lanterns stay naturally upright.
 */
function BottomCornerMedallion({ side }: { side: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className={`pointer-events-none select-none w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 absolute bottom-2 z-10 anim-corner-svg ${
        side === 'left' ? 'left-2' : 'right-2 -scale-x-100'
      }`}
    >
      <defs>
        <linearGradient id={`goldGrad-${side}`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8F6B24" />
          <stop offset="50%" stopColor="#C8A44E" />
          <stop offset="100%" stopColor="#E6CD8D" />
        </linearGradient>
      </defs>
      {/* Outer emerald stepped scallop */}
      <path
        d="M2,118 L2,30 C16,30 22,40 24,52 C32,54 38,60 40,70 C52,70 60,78 62,88 C74,90 82,98 84,118 Z"
        fill="#0C3B28"
        fillOpacity="0.96"
        stroke={`url(#goldGrad-${side})`}
        strokeWidth="1.6"
      />
      {/* Inner geometric gold lattice lines */}
      <path
        d="M10,112 L10,46 Q24,54 28,74 Q48,78 58,96 Q68,100 72,112 Z"
        fill="none"
        stroke="#D4AF5A"
        strokeWidth="1"
        strokeOpacity="0.85"
      />
      {/* 8-point Islamic star */}
      <g transform="translate(26,94)">
        <polygon
          points="0,-11 3,-3 11,0 3,3 0,11 -3,3 -11,0 -3,-3"
          fill="#C5A04E"
          fillOpacity="0.9"
        />
        <circle cx="0" cy="0" r="3" fill="#0C3B28" />
      </g>
      {/* Trailing filigree vine lines */}
      <path
        d="M2,16 L2,118 L108,118"
        fill="none"
        stroke={`url(#goldGrad-${side})`}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M8,32 L8,112 L94,112"
        fill="none"
        stroke="#0C3B28"
        strokeWidth="1"
        strokeOpacity="0.5"
      />
      {/* Delicate gold bead finials */}
      <circle cx="2" cy="14" r="2.2" fill="#C5A04E" />
      <circle cx="110" cy="118" r="2.2" fill="#C5A04E" />
      <circle cx="48" cy="100" r="1.8" fill="#E2C98A" />
      <circle cx="18" cy="64" r="1.8" fill="#E2C98A" />
    </svg>
  );
}

/**
 * Centered Islamic ornamental divider with 8-pointed star and antique gold hairlines.
 */
export function GoldDivider({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 w-full max-w-[260px] mx-auto ${className}`}
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C5A04E]/75 to-[#9C7830]" />
      <svg viewBox="0 0 28 28" className="w-5 h-5 shrink-0 text-[#9C7830]">
        <path
          d="M14 2 L16.9 11.1 L26 14 L16.9 16.9 L14 26 L11.1 16.9 L2 14 L11.1 11.1 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <rect
          x="10.2"
          y="10.2"
          width="7.6"
          height="7.6"
          transform="rotate(45 14 14)"
          fill="#0C3B28"
          stroke="#C5A04E"
          strokeWidth="1"
        />
        <circle cx="14" cy="14" r="1.6" fill="#E2C98A" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C5A04E]/75 to-[#9C7830]" />
    </div>
  );
}

/**
 * Subtle top crest flourish for section titles.
 */
export function CrestFlourish() {
  return (
    <svg
      viewBox="0 0 180 22"
      aria-hidden="true"
      className="w-36 sm:w-44 h-5 mx-auto text-[#9C7830]"
    >
      <path
        d="M4,11 C24,11 32,3 50,11 C62,16 74,11 82,11"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.7"
      />
      <path
        d="M176,11 C156,11 148,3 130,11 C118,16 106,11 98,11"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.7"
      />
      <polygon
        points="90,3 95,11 90,19 85,11"
        fill="#0C3B28"
        stroke="#C5A04E"
        strokeWidth="1.1"
      />
      <circle cx="90" cy="11" r="1.8" fill="#E2C98A" />
      <circle cx="77" cy="11" r="1.6" fill="#C5A04E" />
      <circle cx="103" cy="11" r="1.6" fill="#C5A04E" />
    </svg>
  );
}

/**
 * Permanent official logo emblem of Pondok Pesantren Assalimiyyah.
 */
export function OfficialLogo({
  size = 'md',
  className = '',
}: {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const dimensions =
    size === 'lg'
      ? 'w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 p-2.5'
      : size === 'sm'
      ? 'w-14 h-14 sm:w-16 sm:h-16 p-1.5'
      : 'w-20 h-20 sm:w-24 sm:h-24 p-2';

  return (
    <div
      className={`relative mx-auto rounded-full bg-white flex items-center justify-center ring-1 ring-[#C5A04E]/75 shadow-[0_8px_24px_-8px_rgba(12,59,40,0.22)] ${dimensions} ${className}`}
    >
      <div className="absolute inset-[3px] rounded-full border border-[#0C3B28]/15 pointer-events-none" />
      <img
        src={ASSETS.logo}
        alt="Logo Resmi Pondok Pesantren Assalimiyyah"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain logo-multiply select-none"
      />
    </div>
  );
}

/**
 * Shared white-center invitation sheet framed with the attached green-and-gold
 * Islamic corner ornaments, gold borders, subtle geometric lattice, and entrance animations.
 */
export function OrnamentFrame({
  children,
  pageKey,
  showHeaderLogo = true,
  isOpening = false,
  className = '',
}: OrnamentFrameProps) {
  return (
    <section
      key={pageKey}
      className={`relative mx-auto w-full ${
        isOpening ? 'max-w-3xl' : 'max-w-4xl'
      } overflow-hidden rounded-[22px] sm:rounded-[28px] islamic-lattice-bg border border-[#C5A04E]/60 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.55)] anim-page gold-shimmer-once ${className}`}
    >
      {/* Inner double antique-gold hairline border framing the pure white center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[10px] sm:inset-[14px] rounded-[16px] sm:rounded-[20px] border border-[#0C3B28]/20 z-[1]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[14px] sm:inset-[19px] rounded-[13px] sm:rounded-[16px] border border-[#C5A04E]/55 z-[1]"
      />

      {/* Side vertical diamond accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:flex flex-col items-center gap-2 absolute left-[7px] top-1/2 -translate-y-1/2 z-10 text-[#9C7830]/75"
      >
        <span className="block w-1.5 h-1.5 rotate-45 bg-[#C5A04E]" />
        <span className="block w-px h-10 bg-gradient-to-b from-[#C5A04E] to-transparent" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:flex flex-col items-center gap-2 absolute right-[7px] top-1/2 -translate-y-1/2 z-10 text-[#9C7830]/75"
      >
        <span className="block w-1.5 h-1.5 rotate-45 bg-[#C5A04E]" />
        <span className="block w-px h-10 bg-gradient-to-b from-[#C5A04E] to-transparent" />
      </div>

      {/* Attached Top-Left Islamic Corner Ornament (with hanging lanterns) */}
      <img
        src={ASSETS.cornerOrnament}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none select-none absolute -top-1 -left-1 w-32 sm:w-48 md:w-60 h-auto z-20 anim-ornament-tl drop-shadow-[0_6px_14px_rgba(12,59,40,0.18)]"
      />

      {/* Attached Top-Right Islamic Corner Ornament (mirrored horizontally) */}
      <img
        src={ASSETS.cornerOrnament}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none select-none absolute -top-1 -right-1 w-32 sm:w-48 md:w-60 h-auto z-20 anim-ornament-tr drop-shadow-[0_6px_14px_rgba(12,59,40,0.18)]"
      />

      {/* Bottom matching emerald & gold Islamic geometric corner medallions */}
      <BottomCornerMedallion side="left" />
      <BottomCornerMedallion side="right" />

      {/* Inner Content Container with generous breathing room clear of corner ornaments */}
      <div className="relative z-10 px-6 sm:px-14 md:px-20 pt-20 sm:pt-24 md:pt-24 pb-16 sm:pb-20">
        {showHeaderLogo && (
          <div className="mb-5 sm:mb-6 flex flex-col items-center text-center anim-logo">
            <OfficialLogo size="sm" />
            <p className="mt-2.5 text-[11px] sm:text-xs tracking-[0.14em] text-[#0C3B28]/80 font-medium">
              {EVENT_INFO.organizerBottom}
            </p>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
