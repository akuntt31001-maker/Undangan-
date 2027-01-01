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
      <div className="flex flex-col items-center text-center py-0 sm:py-1">

        <p
          className="anim-rise-1 font-arabic text-[1.15rem] sm:text-xl text-[#0C3B28] leading-[1.9] mb-1.5 sm:mb-2"
          dir="rtl"
          lang="ar"
        >
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>

        <div className="anim-logo mb-2 sm:mb-3">
          <OfficialLogo size="lg" />
        </div>

        <div className="anim-rise-2 space-y-0.5 mb-1.5 sm:mb-2.5">
          <p className="text-[9.5px] sm:text-[11px] font-semibold tracking-[0.22em] text-[#9C7830]">
            UNDANGAN RESMI
          </p>
          <h1 className="font-display text-[clamp(1.42rem,4.6vw,2.45rem)] font-bold leading-[1.12] tracking-[0.01em] text-[#0C3B28] [text-wrap:balance] max-w-lg mx-auto">
            {EVENT_INFO.title}
          </h1>
        </div>

        <GoldDivider className="anim-rise-2 my-1.5 sm:my-2.5 max-w-[205px] sm:max-w-[280px]" />

        <div className="anim-rise-3 space-y-0.5 text-[#13261E] max-w-md mx-auto">
          <p className="font-display text-[15px] sm:text-lg font-semibold text-[#0C3B28] leading-snug">
            {EVENT_INFO.organizerTop}
          </p>
          <p className="font-display text-[17px] sm:text-xl font-bold text-[#0C3B28] leading-snug">
            {EVENT_INFO.organizerBottom}
          </p>
          <p className="text-[11px] sm:text-xs text-[#3F544A] leading-snug px-1">
            {EVENT_INFO.addressShort}
          </p>
        </div>

        {/* Compact Personalized Recipient Block */}
        <div className="anim-rise-3 mt-3 sm:mt-4 w-full max-w-sm border-y border-[#C5A04E]/50 py-2 sm:py-2.5 px-3 bg-[#FAF8F3]/90 rounded-lg">
          <p className="text-[10.5px] sm:text-xs text-[#3F544A]">
            Kepada Yth. Bapak/Ibu/Saudara/i
          </p>
          <p className="mt-0.5 font-display text-lg sm:text-2xl font-bold text-[#0C3B28] leading-tight break-words">
            {guestName}
          </p>
          <p className="text-[10px] text-[#6D6249] mt-0.5">Di Tempat</p>
        </div>

        {/* Primary Action + Quick RSVP link */}
        <div className="anim-rise-4 mt-3 sm:mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenInvitation}
            className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[42px] sm:min-h-[44px] px-5 sm:px-6 py-2 rounded-full bg-[#0C3B28] text-white font-semibold text-[11.5px] sm:text-sm tracking-[0.08em] border border-[#C5A04E]/80 shadow-[0_10px_22px_-8px_rgba(12,59,40,0.45)] hover:bg-[#14543A] active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A04E] whitespace-nowrap cursor-pointer"
          >
            {hasOpened ? (
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E2C98A]" />
            ) : (
              <MailOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E2C98A] transition-transform duration-200 group-hover:-translate-y-0.5" />
            )}
            <span>{hasOpened ? 'RINGKASAN ACARA' : 'BUKA UNDANGAN'}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('rsvp')}
            className="inline-flex items-center justify-center gap-1.5 min-h-[42px] sm:min-h-[44px] px-4 py-2 rounded-full bg-white text-[#0C3B28] font-semibold text-[11.5px] sm:text-xs border border-[#C5A04E]/75 hover:bg-[#FAF8F3] transition-colors whitespace-nowrap cursor-pointer"
          >
            <MessageSquareHeart className="w-3.5 h-3.5 text-[#9C7830]" />
            <span>RSVP</span>
          </button>
        </div>

        <p className="anim-rise-4 mt-2.5 text-[10.5px] sm:text-[11px] text-[#5B523D] leading-snug tabular-nums px-1">
          {EVENT_INFO.dayText} · {EVENT_INFO.dateText} · 20.00 WIB
        </p>

        <div className="anim-rise-4 mt-2 w-full max-w-[195px] sm:max-w-[270px]">
          <OrnamentGraphic src={ORNAMENTS.goldCrestBottom} className="w-full" />
        </div>
      </div>
    </OrnamentFrame>
  );
}
