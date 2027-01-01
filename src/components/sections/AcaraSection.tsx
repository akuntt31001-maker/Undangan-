import { useEffect, useState } from 'react';
import {
  Calendar,
  CalendarPlus,
  Clock,
  MapPin,
  MessageSquareHeart,
} from 'lucide-react';
import {
  downloadIcsCalendar,
  EVENT_INFO,
  ORNAMENTS,
  type SectionId,
} from '../../config/invitationConfig';
import {
  OrnamentFrame,
  OrnamentGraphic,
} from '../OrnamentFrame';

interface AcaraSectionProps {
  onNavigate: (section: SectionId) => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isStarted: boolean;
}

function calculateRemaining(targetIso: string): TimeRemaining {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isStarted: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isStarted: false };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function AcaraSection({ onNavigate }: AcaraSectionProps) {
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    calculateRemaining(EVENT_INFO.isoDateTime)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setRemaining(calculateRemaining(EVENT_INFO.isoDateTime));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const countdownUnits = [
    { label: 'Hari', value: String(remaining.days) },
    { label: 'Jam', value: pad2(remaining.hours) },
    { label: 'Menit', value: pad2(remaining.minutes) },
    { label: 'Detik', value: pad2(remaining.seconds) },
  ];

  return (
    <OrnamentFrame pageKey="acara">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center">

        <p className="anim-rise-1 text-[10.5px] font-semibold tracking-[0.22em] text-[#9C7830]">
          WAKTU &amp; TEMPAT
        </p>
        <h2 className="anim-rise-1 mt-0.5 font-display text-xl sm:text-3xl font-bold text-[#0C3B28] leading-tight [text-wrap:balance]">
          {EVENT_INFO.title}
        </h2>

        <OrnamentGraphic
          src={ORNAMENTS.dividerStarDark}
          className="anim-rise-2 my-2.5 w-full max-w-[240px] sm:max-w-[300px]"
        />

        {/* Compact Live Automatic Countdown */}
        <div className="anim-rise-2 w-full max-w-md mb-4">
          {remaining.isStarted ? (
            <div className="rounded-xl bg-[#0C3B28] text-white px-4 py-3.5 border border-[#C5A04E]/70">
              <p className="font-display text-xl font-bold text-[#E2C98A]">
                Alhamdulillah, Acara Sedang Berlangsung / Telah Dilaksanakan
              </p>
              <p className="mt-0.5 text-xs text-white/85">
                {EVENT_INFO.dayText}, {EVENT_INFO.dateText}
              </p>
            </div>
          ) : (
            <>
              <p className="text-[11px] font-medium tracking-[0.12em] text-[#6D6249] mb-2">
                Menuju Pelaksanaan Acara
              </p>
              <div
                aria-label="Hitung mundur menuju acara"
                className="grid grid-cols-4 gap-2 sm:gap-3"
              >
                {countdownUnits.map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-xl bg-[#0C3B28] text-white border border-[#C5A04E]/60 py-2.5 sm:py-3 px-1 shadow-sm"
                  >
                    <div className="font-display text-2xl sm:text-3xl font-bold leading-none tabular-nums text-[#F4E3B2]">
                      {unit.value}
                    </div>
                    <div className="mt-1 text-[10px] sm:text-[11px] font-medium text-white/80">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <OrnamentGraphic
          src={ORNAMENTS.dividerDiamondThin}
          className="anim-rise-3 -mt-1.5 mb-2.5 w-full max-w-[215px] sm:max-w-[270px] opacity-80"
        />

        {/* Compact 2-Column Schedule & Venue Cards */}
        <div className="anim-rise-3 w-full grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
          <div className="relative overflow-hidden rounded-xl bg-[#FAF8F3] border border-[#C5A04E]/50 px-4 py-4 flex flex-col items-center">
            <img
              src={ORNAMENTS.cornerBannerTealGold}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none select-none absolute top-0 left-0 w-24 sm:w-28 h-auto opacity-30"
            />
            <div className="relative z-10 flex flex-col items-center">
            <div className="w-9 h-9 rounded-full bg-[#0C3B28] text-[#E2C98A] flex items-center justify-center mb-2">
              <Calendar className="w-4 h-4" />
            </div>
            <h3 className="text-[11px] font-bold tracking-[0.16em] text-[#9C7830]">
              JADWAL ACARA
            </h3>
            <p className="mt-1 font-display text-xl font-bold text-[#0C3B28] leading-snug">
              {EVENT_INFO.dayText}
            </p>
            <p className="text-xs sm:text-[13px] font-medium text-[#13261E] tabular-nums">
              {EVENT_INFO.dateText}
            </p>
            <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-[#3F544A] tabular-nums">
              <Clock className="w-3.5 h-3.5 text-[#9C7830]" />
              <span>{EVENT_INFO.timeText}</span>
            </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl bg-[#FAF8F3] border border-[#C5A04E]/50 px-4 py-4 flex flex-col items-center">
            <img
              src={ORNAMENTS.cornerBannerTealGold}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none select-none absolute top-0 right-0 w-24 sm:w-28 h-auto -scale-x-100 opacity-30"
            />
            <div className="relative z-10 flex flex-col items-center">
            <div className="w-9 h-9 rounded-full bg-[#0C3B28] text-[#E2C98A] flex items-center justify-center mb-2">
              <MapPin className="w-4 h-4" />
            </div>
            <h3 className="text-[11px] font-bold tracking-[0.16em] text-[#9C7830]">
              LOKASI ACARA
            </h3>
            <p className="mt-1 font-display text-xl font-bold text-[#0C3B28] leading-snug">
              {EVENT_INFO.venueLine1}
            </p>
            <p className="mt-0.5 text-xs sm:text-[13px] text-[#3F544A] leading-snug">
              {EVENT_INFO.venueLine2}
            </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="anim-rise-4 mt-4 w-full flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={downloadIcsCalendar}
            className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-5 py-2 rounded-full bg-[#0C3B28] text-white text-xs sm:text-sm font-semibold border border-[#C5A04E]/75 hover:bg-[#14543A] transition-colors whitespace-nowrap cursor-pointer"
          >
            <CalendarPlus className="w-4 h-4 text-[#E2C98A]" />
            <span>Simpan Kalender</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('maps')}
            className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full bg-white text-[#0C3B28] text-xs sm:text-sm font-semibold border border-[#0C3B28]/25 hover:border-[#C5A04E] hover:bg-[#FAF8F3] transition-colors whitespace-nowrap cursor-pointer"
          >
            <MapPin className="w-4 h-4 text-[#9C7830]" />
            <span>Peta</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('rsvp')}
            className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full bg-[#FAF8F3] text-[#0C3B28] text-xs sm:text-sm font-semibold border border-[#C5A04E]/70 hover:bg-[#F2ECE0] transition-colors whitespace-nowrap cursor-pointer"
          >
            <MessageSquareHeart className="w-4 h-4 text-[#9C7830]" />
            <span>RSVP</span>
          </button>
        </div>
      </div>
    </OrnamentFrame>
  );
}
