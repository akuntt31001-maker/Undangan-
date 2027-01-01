import { MailOpen, Sparkles } from 'lucide-react';
import { EVENT_INFO } from '../../config/invitationConfig';
import {
  CrestFlourish,
  GoldDivider,
  OfficialLogo,
  OrnamentFrame,
} from '../OrnamentFrame';

interface OpeningSectionProps {
  guestName: string;
  hasOpened: boolean;
  onOpenInvitation: () => void;
}

export function OpeningSection({
  guestName,
  hasOpened,
  onOpenInvitation,
}: OpeningSectionProps) {
  return (
    <OrnamentFrame
      pageKey="opening"
      showHeaderLogo={false}
      isOpening
      className="min-h-[calc(100dvh-6.25rem)] flex flex-col justify-center"
    >
      <div className="flex flex-col items-center text-center py-2 sm:py-4">
        <div className="anim-rise-1 mb-2">
          <CrestFlourish />
        </div>

        <p className="anim-rise-1 font-arabic text-xl sm:text-2xl text-[#0C3B28] leading-relaxed mb-4">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>

        <div className="anim-logo mb-5 sm:mb-6">
          <OfficialLogo size="lg" />
        </div>

        <div className="anim-rise-2 space-y-1.5 mb-4">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-[#9C7830]">
            UNDANGAN RESMI
          </p>
          <h1 className="font-display text-[clamp(1.95rem,4.8vw,3.15rem)] font-bold leading-[1.12] tracking-[0.02em] text-[#0C3B28] [text-wrap:balance] max-w-xl mx-auto">
            {EVENT_INFO.title}
          </h1>
        </div>

        <GoldDivider className="anim-rise-2 my-3.5 sm:my-4" />

        <div className="anim-rise-3 space-y-1 text-[#13261E] max-w-lg mx-auto">
          <p className="font-display text-lg sm:text-xl font-semibold tracking-wide text-[#0C3B28]">
            {EVENT_INFO.organizerTop}
          </p>
          <p className="font-display text-xl sm:text-2xl font-bold tracking-wide text-[#0C3B28]">
            {EVENT_INFO.organizerBottom}
          </p>
          <p className="pt-1 text-xs sm:text-sm text-[#3F544A] leading-relaxed">
            {EVENT_INFO.addressShort}
          </p>
        </div>

        {/* Personalized Guest Recipient Block */}
        <div className="anim-rise-3 mt-7 sm:mt-8 w-full max-w-md border-y border-[#C5A04E]/50 py-4 px-4 bg-[#FAF8F3]/75 rounded-lg">
          <p className="text-xs sm:text-sm text-[#3F544A] tracking-wide">
            Kepada Yth. Bapak/Ibu/Saudara/i
          </p>
          <p className="mt-1.5 font-display text-2xl sm:text-[1.75rem] font-bold text-[#0C3B28] leading-snug break-words">
            {guestName}
          </p>
          <p className="mt-1 text-[11px] text-[#6D6249]">
            Di Tempat
          </p>
        </div>

        {/* Primary Action Button */}
        <div className="anim-rise-4 mt-7 sm:mt-8">
          <button
            type="button"
            onClick={onOpenInvitation}
            className="group relative inline-flex items-center justify-center gap-2.5 min-h-[48px] px-8 py-3 rounded-full bg-[#0C3B28] text-white font-semibold text-sm tracking-[0.12em] border border-[#C5A04E]/80 shadow-[0_12px_28px_-8px_rgba(12,59,40,0.45)] hover:bg-[#14543A] active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A04E] focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer"
          >
            {hasOpened ? (
              <Sparkles className="w-4 h-4 text-[#E2C98A]" />
            ) : (
              <MailOpen className="w-4 h-4 text-[#E2C98A] transition-transform duration-200 group-hover:-translate-y-0.5" />
            )}
            <span>{hasOpened ? 'LIHAT SALAM PEMBUKA' : 'BUKA UNDANGAN'}</span>
          </button>
        </div>

        <p className="anim-rise-4 mt-4 text-xs text-[#6D6249] tabular-nums">
          {EVENT_INFO.dayText} · {EVENT_INFO.dateText}
        </p>
      </div>
    </OrnamentFrame>
  );
}
