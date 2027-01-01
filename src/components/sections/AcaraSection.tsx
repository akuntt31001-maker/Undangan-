import { useEffect, useState } from 'react';
import { Calendar, CalendarPlus, Clock, MapPin } from 'lucide-react';
import {
  downloadIcsCalendar,
  EVENT_INFO,
  type SectionId,
} from '../../config/invitationConfig';
import {
  CrestFlourish,
  GoldDivider,
  OrnamentFrame,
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
        <div className="anim-rise-1 mb-2">
          <CrestFlourish />
        </div>

        <p className="anim-rise-1 text-xs font-semibold tracking-[0.22em] text-[#9C7830]">
          WAKTU &amp; TEMPAT
        </p>
        <h2 className="anim-rise-1 mt-1.5 font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#0C3B28] leading-[1.2] [text-wrap:balance]">
          {EVENT_INFO.title}
        </h2>

        <GoldDivider className="anim-rise-2 my-5" />

        {/* Live Automatic Countdown */}
        <div className="anim-rise-2 w-full max-w-lg mb-7">
          {remaining.isStarted ? (
            <div className="rounded-2xl bg-[#0C3B28] text-white px-6 py-5 border border-[#C5A04E]/70">
              <p className="font-display text-2xl font-bold text-[#E2C98A]">
                Alhamdulillah, Acara Sedang Berlangsung / Telah Dilaksanakan
              </p>
              <p className="mt-1 text-sm text-white/85">
                {EVENT_INFO.dayText}, {EVENT_INFO.dateText}
              </p>
            </div>
          ) : (
            <>
              <p className="text-xs font-medium tracking-[0.14em] text-[#6D6249] mb-3">
                Menuju Pelaksanaan Acara
              </p>
              <div
                aria-label="Hitung mundur menuju acara"
                className="grid grid-cols-4 gap-2.5 sm:gap-4"
              >
                {countdownUnits.map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-xl bg-[#0C3B28] text-white border border-[#C5A04E]/60 py-3.5 sm:py-4 px-1.5 shadow-[0_10px_22px_-12px_rgba(12,59,40,0.45)]"
                  >
                    <div className="font-display text-3xl sm:text-4xl font-bold leading-none tabular-nums text-[#F4E3B2]">
                      {unit.value}
                    </div>
                    <div className="mt-1.5 text-[11px] sm:text-xs font-medium text-white/80 tracking-wider">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Two-column Event Schedule & Venue Detail on pure white/ivory surface */}
        <div className="anim-rise-3 w-full grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 text-center">
          <div className="rounded-2xl bg-[#FAF8F3] border border-[#C5A04E]/50 px-6 py-6 flex flex-col items-center justify-center">
            <div className="w-11 h-11 rounded-full bg-[#0C3B28] text-[#E2C98A] flex items-center justify-center mb-3.5">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="font-display text-lg font-bold tracking-wider text-[#9C7830]">
              JADWAL ACARA
            </h3>
            <p className="mt-2.5 font-display text-xl sm:text-2xl font-bold text-[#0C3B28]">
              {EVENT_INFO.dayText}
            </p>
            <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#13261E] tabular-nums">
              {EVENT_INFO.dateText}
            </p>
            <div className="mt-3 pt-3 border-t border-[#C5A04E]/35 w-full flex items-center justify-center gap-1.5 text-sm text-[#3F544A]">
              <Clock className="w-4 h-4 text-[#9C7830] shrink-0" />
              <span className="tabular-nums">{EVENT_INFO.timeText}</span>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FAF8F3] border border-[#C5A04E]/50 px-6 py-6 flex flex-col items-center justify-center">
            <div className="w-11 h-11 rounded-full bg-[#0C3B28] text-[#E2C98A] flex items-center justify-center mb-3.5">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-display text-lg font-bold tracking-wider text-[#9C7830]">
              LOKASI ACARA
            </h3>
            <p className="mt-2.5 font-display text-xl sm:text-2xl font-bold text-[#0C3B28] leading-snug">
              {EVENT_INFO.venueLine1}
            </p>
            <p className="mt-1.5 text-sm sm:text-[15px] text-[#3F544A] leading-relaxed">
              {EVENT_INFO.venueLine2}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="anim-rise-4 mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={downloadIcsCalendar}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-[#0C3B28] text-white text-sm font-semibold border border-[#C5A04E]/75 hover:bg-[#14543A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A04E] whitespace-nowrap cursor-pointer"
          >
            <CalendarPlus className="w-4 h-4 text-[#E2C98A]" />
            <span>Simpan ke Kalender</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('maps')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-white text-[#0C3B28] text-sm font-semibold border border-[#0C3B28]/30 hover:border-[#0C3B28] hover:bg-[#FAF8F3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A04E] whitespace-nowrap cursor-pointer"
          >
            <MapPin className="w-4 h-4 text-[#9C7830]" />
            <span>Lihat Peta Lokasi</span>
          </button>
        </div>
      </div>
    </OrnamentFrame>
  );
}
