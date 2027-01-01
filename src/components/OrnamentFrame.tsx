import React from 'react';
import { ASSETS, EVENT_INFO, FRAMES, ORNAMENTS } from '../config/invitationConfig';

interface OrnamentFrameProps {
  children: React.ReactNode;
  pageKey: string;
  showHeaderLogo?: boolean;
  isOpening?: boolean;
  className?: string;
}

/**
 * Reusable crisp image ornament for section dividers and accents.
 */
export function OrnamentGraphic({
  src,
  className = '',
}: {
  src: string;
  className?: string;
}) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      referrerPolicy="no-referrer"
      decoding="async"
      className={`pointer-events-none select-none mx-auto h-auto object-contain anim-divider ${className}`}
    />
  );
}

/**
 * Centered Islamic ornamental divider with antique gold hairlines.
 */
export function GoldDivider({ className = '' }: { className?: string }) {
  return (
    <OrnamentGraphic
      src={ORNAMENTS.dividerGoldDiamond}
      className={`w-full max-w-[230px] sm:max-w-[290px] opacity-90 ${className}`}
    />
  );
}

/**
 * Permanent official logo emblem of Pondok Pesantren Assalimiyyah.
 */
export function OfficialLogo({
  size = 'md',
  className = '',
}: {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const dimensions =
    size === 'lg'
      ? 'w-[68px] h-[68px] sm:w-24 sm:h-24 p-1.5 sm:p-2'
      : size === 'md'
      ? 'w-16 h-16 sm:w-20 sm:h-20 p-1.5'
      : size === 'sm'
      ? 'w-11 h-11 sm:w-12 sm:h-12 p-1'
      : 'w-9 h-9 p-0.5';

  return (
    <div
      className={`relative rounded-full bg-white flex items-center justify-center ring-1 ring-[#C5A04E]/75 shadow-[0_6px_18px_-6px_rgba(12,59,40,0.2)] shrink-0 ${dimensions} ${className}`}
    >
      <div className="absolute inset-[2px] rounded-full border border-[#0C3B28]/15 pointer-events-none" />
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
 * Shared white-center invitation sheet layered cleanly with the attached
 * geometric white pattern, top hanging lantern/mandala border, and bottom
 * emerald-and-gold floral border with smooth animations.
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
        isOpening ? 'max-w-2xl' : 'max-w-3xl'
      } overflow-hidden rounded-[20px] sm:rounded-[26px] bg-white border border-[#C5A04E]/65 shadow-[0_22px_58px_-18px_rgba(0,0,0,0.55)] anim-page gold-shimmer-once ${className}`}
    >
      {/* White geometric Islamic lattice pattern background */}
      <img
        src={FRAMES.whiteGeometricBg}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover z-0 anim-bg-pattern"
      />
      {/* Gentle white veil so typography stays crisp and legible over the pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-white/30 z-[0]"
      />

      {/* Inner double antique-gold hairline border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[8px] sm:inset-[11px] rounded-[14px] sm:rounded-[18px] border border-[#0C3B28]/18 z-[1]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[12px] sm:inset-[15px] rounded-[11px] sm:rounded-[14px] border border-[#C5A04E]/50 z-[1]"
      />

      {/* New full-width top hanging lantern & lotus mandala border */}
      <img
        src={FRAMES.topLanternMandala}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none select-none absolute top-0 inset-x-0 w-full h-auto z-[5] anim-frame-top"
      />

      {/* New full-width bottom emerald & gold lotus border */}
      <img
        src={FRAMES.bottomEmeraldGold}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none select-none absolute bottom-0 inset-x-0 w-full h-auto z-[5] anim-frame-bottom"
      />

      {/* Main Content Container */}
      <div
        className={`relative z-10 px-5 sm:px-10 md:px-14 pt-[92px] min-[390px]:pt-[102px] sm:pt-[138px] md:pt-[152px] ${
          isOpening
            ? 'pb-[72px] sm:pb-[92px] md:pb-[104px]'
            : 'pb-[86px] sm:pb-[108px] md:pb-[122px]'
        }`}
      >
        {showHeaderLogo && (
          <div className="mb-3 sm:mb-4 flex items-center justify-center gap-2.5 anim-logo">
            <OfficialLogo size="sm" />
            <div className="text-left leading-tight">
              <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.1em] text-[#9C7830]">
                {EVENT_INFO.organizerTop}
              </p>
              <p className="font-display text-sm sm:text-base font-bold text-[#0C3B28]">
                {EVENT_INFO.organizerBottom}
              </p>
            </div>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
