import { MailOpen, MessageSquareHeart, Sparkles } from 'lucide-react';
import { EVENT_INFO, ORNAMENTS, type SectionId } from '../../config/invitationConfig';
import {
  GoldDivider,
  OfficialLogo,
  OrnamentFrame,
  OrnamentGraphic,
} from '../OrnamentFrame';

interface OpeningSectionProps {
  guestName: string;
  hasOpened: boolean;
  onOpenInvitation: () => void;
  onNavigate: (section: SectionId) => void;
}

export function OpeningSection({
  guestName,
  hasOpened,
  onOpenInvitation,
  onNavigate,
}: OpeningSectionProps) {
  return (
    <OrnamentFrame
      pageKey="opening"
      showHeaderLogo={false}
      isOpening
    >
      <div className="flex flex-col items-center text-center py-0.5 sm:py-1">

        <p
          className="anim-rise-1 font-arabic text-lg sm:text-xl text-[#0C3B28] leading-[1.9] pt-0.5 mb-2.5"
          dir="rtl"
          lang="ar"
        >
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>

        <div className="anim-logo mb-3 sm:mb-4">
          <OfficialLogo size="lg" />
        </div>

        <div className="anim-rise-2 space-y-1 mb-2.5">
          <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] text-[#9C7830]">
            UNDANGAN RESMI
          </p>
          <h1 className="font-display text-[clamp(1.65rem,4.2vw,2.55rem)] font-bold leading-[1.12] tracking-[0.015em] text-[#0C3B28] [text-wrap:balance] max-w-lg mx-auto">
            {EVENT_INFO.title}
          </h1>
        </div>

        <GoldDivider className="anim-rise-2 my-2.5" />

        <div className="anim-rise-3 space-y-0.5 text-[#13261E] max-w-md mx-auto">
          <p className="font-display text-base sm:text-lg font-semibold text-[#0C3B28]">
            {EVENT_INFO.organizerTop}
          </p>
          <p className="font-display text-lg sm:text-xl font-bold text-[#0C3B28]">
            {EVENT_INFO.organizerBottom}
          </p>
          <p className="text-[11px] sm:text-xs text-[#3F544A] leading-snug">
            {EVENT_INFO.addressShort}
          </p>
        </div>

        {/* Compact Personalized Recipient Block */}
        <div className="anim-rise-3 mt-4 sm:mt-5 w-full max-w-sm border-y border-[#C5A04E]/50 py-2.5 px-3 bg-[#FAF8F3]/80 rounded-lg">
          <p className="text-[11px] sm:text-xs text-[#3F544A]">
            Kepada Yth. Bapak/Ibu/Saudara/i
          </p>
          <p className="mt-0.5 font-display text-xl sm:text-2xl font-bold text-[#0C3B28] leading-tight break-words">
            {guestName}
          </p>
          <p className="text-[10px] text-[#6D6249] mt-0.5">Di Tempat</p>
        </div>

        {/* Primary Action + Quick RSVP link */}
        <div className="anim-rise-4 mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={onOpenInvitation}
            className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#0C3B28] text-white font-semibold text-xs sm:text-sm tracking-[0.1em] border border-[#C5A04E]/80 shadow-[0_10px_22px_-8px_rgba(12,59,40,0.45)] hover:bg-[#14543A] active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A04E] whitespace-nowrap cursor-pointer"
          >
            {hasOpened ? (
              <Sparkles className="w-4 h-4 text-[#E2C98A]" />
            ) : (
              <MailOpen className="w-4 h-4 text-[#E2C98A] transition-transform duration-200 group-hover:-translate-y-0.5" />
            )}
            <span>{hasOpened ? 'RINGKASAN ACARA' : 'BUKA UNDANGAN'}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('rsvp')}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-white text-[#0C3B28] font-semibold text-xs border border-[#C5A04E]/75 hover:bg-[#FAF8F3] transition-colors whitespace-nowrap cursor-pointer"
          >
            <MessageSquareHeart className="w-3.5 h-3.5 text-[#9C7830]" />
            <span>RSVP</span>
          </button>
        </div>

        <p className="anim-rise-4 mt-3 text-[11px] text-[#6D6249] tabular-nums">
          {EVENT_INFO.dayText} · {EVENT_INFO.dateText} · 20.00 WIB
        </p>

        <div className="anim-rise-4 mt-2.5 w-full max-w-[235px] sm:max-w-[290px]">
          <OrnamentGraphic src={ORNAMENTS.goldCrestBottom} className="w-full" />
        </div>
      </div>
    </OrnamentFrame>
  );
}
