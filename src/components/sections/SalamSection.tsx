import {
  Calendar,
  Clock,
  ListOrdered,
  MapPin,
  MessageSquareHeart,
} from 'lucide-react';
import { EVENT_INFO, ORNAMENTS, type SectionId } from '../../config/invitationConfig';
import {
  OrnamentFrame,
  OrnamentGraphic,
} from '../OrnamentFrame';

interface SalamSectionProps {
  onNavigate: (section: SectionId) => void;
}

/**
 * Unified compact hub combining Salam Pembuka, Event Identity,
 * Date, Time, Venue, and direct navigation shortcuts in one clean view.
 */
export function SalamSection({ onNavigate }: SalamSectionProps) {
  return (
    <OrnamentFrame pageKey="salam">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center">

        <h2
          className="anim-rise-1 font-arabic text-2xl sm:text-3xl text-[#0C3B28] leading-[1.65] mt-0.5"
          dir="rtl"
          lang="ar"
        >
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </h2>

        <p className="anim-rise-1 font-display text-xl sm:text-2xl font-semibold italic text-[#9C7830]">
          Assalamu&apos;alaikum Wr. Wb.
        </p>

        <OrnamentGraphic
          src={ORNAMENTS.dividerMedallionOrnate}
          className="anim-rise-2 my-2 sm:my-2.5 w-full max-w-[215px] sm:max-w-[255px]"
        />

        <div className="anim-rise-2 space-y-2 text-[13.5px] sm:text-[14.5px] leading-[1.65] text-[#23382F] max-w-xl">
          <p>
            Segala puji bagi Allah SWT, Tuhan Semesta Alam. Sholawat serta salam
            semoga tercurahkan kepada junjungan kita Nabi Agung Muhammad SAW,
            beserta keluarga, sahabat, dan pengikutnya hingga akhir zaman.
            Aamiin.
          </p>
          <p className="text-[#13261E] font-medium">
            Dengan ini kami mengharap kehadiran Bapak/Ibu/Sdr/i pada acara:
          </p>
        </div>

        {/* Unified Event Identity + Date + Time + Location Card */}
        <div className="relative overflow-hidden anim-rise-3 mt-3.5 w-full rounded-2xl bg-[#FAF8F3] border border-[#C5A04E]/60 px-4 py-4 sm:px-6 sm:py-5 shadow-[0_8px_20px_-14px_rgba(12,59,40,0.2)]">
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
          <h3 className="relative font-display text-xl sm:text-2xl font-bold text-[#0C3B28] leading-tight [text-wrap:balance]">
            {EVENT_INFO.title}
          </h3>
          <p className="mt-0.5 text-xs sm:text-[13px] font-semibold text-[#13261E]">
            {EVENT_INFO.organizerFull}
          </p>

          <div className="mt-3.5 pt-3.5 border-t border-[#C5A04E]/40 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
            <div className="flex items-start gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#0C3B28] text-[#E2C98A] flex items-center justify-center shrink-0 mt-0.5">
                <Calendar className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[10.5px] font-semibold tracking-[0.12em] text-[#9C7830]">
                  HARI &amp; TANGGAL
                </p>
                <p className="text-sm font-bold text-[#0C3B28] leading-snug">
                  {EVENT_INFO.dayText}
                </p>
                <p className="text-xs text-[#23382F] tabular-nums">
                  {EVENT_INFO.dateText}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-[#3F544A] tabular-nums">
                  <Clock className="w-3 h-3 text-[#9C7830] shrink-0" />
                  <span>{EVENT_INFO.timeText}</span>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#0C3B28] text-[#E2C98A] flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[10.5px] font-semibold tracking-[0.12em] text-[#9C7830]">
                  LOKASI ACARA
                </p>
                <p className="text-sm font-bold text-[#0C3B28] leading-snug">
                  {EVENT_INFO.venueLine1}
                </p>
                <p className="text-xs text-[#23382F] leading-snug">
                  {EVENT_INFO.venueLine2}
                </p>
              </div>
            </div>
          </div>
        </div>

        <OrnamentGraphic
          src={ORNAMENTS.dividerHangingScallop}
          className="anim-rise-4 mt-2.5 mb-2 w-full max-w-[230px] sm:max-w-[280px] opacity-90"
        />

        {/* Direct Quick Jump Buttons */}
        <div className="anim-rise-4 w-full grid grid-cols-2 sm:grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => onNavigate('acara')}
            className="min-h-[40px] px-2.5 py-2 rounded-xl bg-white text-[#0C3B28] text-xs font-semibold border border-[#0C3B28]/20 hover:border-[#C5A04E] hover:bg-[#FAF8F3] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-[#9C7830] shrink-0" />
            <span className="truncate">Countdown</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('maps')}
            className="min-h-[40px] px-2.5 py-2 rounded-xl bg-white text-[#0C3B28] text-xs font-semibold border border-[#0C3B28]/20 hover:border-[#C5A04E] hover:bg-[#FAF8F3] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-[#9C7830] shrink-0" />
            <span className="truncate">Peta Lokasi</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('rundown')}
            className="min-h-[40px] px-2.5 py-2 rounded-xl bg-white text-[#0C3B28] text-xs font-semibold border border-[#0C3B28]/20 hover:border-[#C5A04E] hover:bg-[#FAF8F3] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <ListOrdered className="w-3.5 h-3.5 text-[#9C7830] shrink-0" />
            <span className="truncate">Rundown</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('rsvp')}
            className="min-h-[40px] px-2.5 py-2 rounded-xl bg-[#0C3B28] text-white text-xs font-semibold border border-[#C5A04E]/80 hover:bg-[#14543A] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <MessageSquareHeart className="w-3.5 h-3.5 text-[#E2C98A] shrink-0" />
            <span className="truncate">RSVP</span>
          </button>
        </div>
      </div>
    </OrnamentFrame>
  );
}
