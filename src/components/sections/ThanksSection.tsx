import { MessageSquareHeart, RotateCcw } from 'lucide-react';
import {
  COMMITTEE,
  EVENT_INFO,
  ORNAMENTS,
  SIGNATURES,
  type SectionId,
} from '../../config/invitationConfig';
import {
  OfficialLogo,
  OrnamentFrame,
  OrnamentGraphic,
} from '../OrnamentFrame';

interface ThanksSectionProps {
  onNavigate: (section: SectionId) => void;
}

export function ThanksSection({ onNavigate }: ThanksSectionProps) {
  return (
    <OrnamentFrame pageKey="thanks" showHeaderLogo={false}>
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center">

        <p className="anim-rise-1 text-[10.5px] font-semibold tracking-[0.22em] text-[#9C7830] mt-0.5">
          PENUTUP &amp; DOA
        </p>

        <div className="anim-logo my-3">
          <OfficialLogo size="md" />
        </div>

        <div className="anim-rise-2 space-y-2 text-[13.5px] sm:text-[14.5px] leading-[1.65] text-[#23382F] max-w-lg">
          <p>
            Demikian undangan ini kami sampaikan, besar harapan kami kepada
            Bapak/Ibu/Saudara/i untuk berkenan hadir dalam acara tersebut.
          </p>
          <p className="font-display text-xl sm:text-2xl font-bold text-[#0C3B28]">
            Jazakumullahu Ahsanal Jaza.
          </p>
          <p className="font-display text-lg sm:text-xl font-semibold italic text-[#9C7830]">
            Wassalamu&apos;alaikum Wr. Wb.
          </p>
        </div>

        <OrnamentGraphic
          src={ORNAMENTS.dividerFloralDark}
          className="anim-rise-2 my-3 w-full max-w-[245px] sm:max-w-[300px]"
        />

        {/* Compact Signature Block */}
        <div className="relative overflow-hidden anim-rise-3 w-full rounded-2xl bg-[#FAF8F3] border border-[#C5A04E]/55 px-4 py-4 sm:px-6 sm:py-5">
          <img
            src={ORNAMENTS.cornerBracketThin}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none select-none absolute top-1.5 left-1.5 w-9 sm:w-12 h-auto opacity-55"
          />
          <img
            src={ORNAMENTS.cornerBracketThin}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none select-none absolute top-1.5 right-1.5 w-9 sm:w-12 h-auto -scale-x-100 opacity-55"
          />
          <p className="text-[10px] font-semibold tracking-[0.16em] text-[#6D6249]">
            PANITIA {EVENT_INFO.title}
          </p>
          <p className="font-display text-base sm:text-lg font-bold text-[#0C3B28] mb-4">
            {EVENT_INFO.organizerFull}
          </p>

          <div className="grid grid-cols-2 gap-4 sm:gap-8">
            <div className="flex flex-col items-center">
              <p className="text-[11px] text-[#6D6249] mb-1">
                {COMMITTEE.ketua.role}
              </p>
              <div className="h-14 sm:h-16 flex items-center justify-center mb-1 anim-sig-1">
                <img
                  src={SIGNATURES.mumtaza}
                  alt={`Tanda tangan ${COMMITTEE.ketua.name}`}
                  referrerPolicy="no-referrer"
                  className="max-h-full w-auto object-contain select-none pointer-events-none"
                />
              </div>
              <div className="w-full max-w-[160px] h-px bg-[#0C3B28]/35 mb-1.5" />
              <p className="font-display text-base sm:text-lg font-bold text-[#0C3B28] leading-tight">
                {COMMITTEE.ketua.name}
              </p>
            </div>

            <div className="flex flex-col items-center">
              <p className="text-[11px] text-[#6D6249] mb-1">
                {COMMITTEE.sekretaris.role}
              </p>
              <div className="h-14 sm:h-16 flex items-center justify-center mb-1 anim-sig-2">
                <img
                  src={SIGNATURES.azka}
                  alt={`Tanda tangan ${COMMITTEE.sekretaris.name}`}
                  referrerPolicy="no-referrer"
                  className="max-h-full w-auto object-contain select-none pointer-events-none"
                />
              </div>
              <div className="w-full max-w-[160px] h-px bg-[#0C3B28]/35 mb-1.5" />
              <p className="font-display text-base sm:text-lg font-bold text-[#0C3B28] leading-tight">
                {COMMITTEE.sekretaris.name}
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#C5A04E]/40 flex flex-col items-center">
            <p className="text-[10.5px] tracking-[0.14em] text-[#6D6249]">
              Mengetahui,
            </p>
            <p className="text-[11px] font-medium text-[#3F544A] mb-1">
              {COMMITTEE.pengasuh.role}
            </p>
            <div className="h-14 sm:h-16 flex items-center justify-center mb-1 anim-sig-3">
              <img
                src={SIGNATURES.bunyanah}
                alt={`Tanda tangan ${COMMITTEE.pengasuh.name}`}
                referrerPolicy="no-referrer"
                className="max-h-full w-auto object-contain select-none pointer-events-none"
              />
            </div>
            <div className="w-48 h-px bg-[#C5A04E] mb-1.5" />
            <p className="font-display text-lg sm:text-xl font-bold text-[#0C3B28] leading-tight">
              {COMMITTEE.pengasuh.name}
            </p>
          </div>
        </div>

        <p className="anim-rise-4 mt-3 text-[11px] text-[#6D6249]">
          {EVENT_INFO.addressShort}
        </p>

        <div className="anim-rise-4 mt-3.5 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('rsvp')}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-5 py-2 rounded-full bg-[#0C3B28] text-white text-xs font-semibold border border-[#C5A04E]/75 hover:bg-[#14543A] transition-colors whitespace-nowrap cursor-pointer"
          >
            <MessageSquareHeart className="w-3.5 h-3.5 text-[#E2C98A]" />
            <span>Kirim RSVP</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('opening')}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full border border-[#0C3B28]/25 bg-white text-[#0C3B28] text-xs font-medium hover:bg-[#FAF8F3] transition-colors whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Kembali ke Awal</span>
          </button>
        </div>

        <div className="anim-rise-4 mt-3 w-full max-w-[225px] sm:max-w-[280px]">
          <OrnamentGraphic src={ORNAMENTS.goldCrestBottom} className="w-full" />
        </div>
      </div>
    </OrnamentFrame>
  );
}
