import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
} from 'lucide-react';
import {
  EVENT_INFO,
  ORNAMENTS,
} from '../../config/invitationConfig';
import {
  OrnamentFrame,
  OrnamentGraphic,
} from '../OrnamentFrame';

interface RsvpSectionProps {
  guestName: string;
}

type AttendanceStatus = 'Hadir' | 'InsyaAllah Hadir' | 'Berhalangan';

export function RsvpSection({ guestName }: RsvpSectionProps) {
  const [nameInput, setNameInput] = useState(
    guestName === 'Tamu Undangan' ? '' : guestName
  );
  const [attendance, setAttendance] = useState<AttendanceStatus>('Hadir');
  const [message, setMessage] = useState('');
  const [copiedMsg, setCopiedMsg] = useState(false);

  const composedMessage = useMemo(() => {
    const sender = nameInput.trim() || guestName || 'Tamu Undangan';
    const wish =
      message.trim() ||
      'Barakallahu fiikum, semoga acara berjalan lancar dan penuh keberkahan.';
    return [
      "Assalamu'alaikum Wr. Wb.",
      `Saya *${sender}* bermaksud menyampaikan konfirmasi kehadiran pada acara *${EVENT_INFO.title}* (${EVENT_INFO.organizerFull}).`,
      '',
      `Konfirmasi Kehadiran: *${attendance}*`,
      `Ucapan / Doa: ${wish}`,
      '',
      "Terima kasih. Wassalamu'alaikum Wr. Wb.",
    ].join('\n');
  }, [attendance, guestName, message, nameInput]);

  const whatsappUrl = `https://wa.me/${EVENT_INFO.defaultWhatsappNumber}?text=${encodeURIComponent(composedMessage)}`;

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <OrnamentFrame pageKey="rsvp">
      <div className="max-w-xl mx-auto flex flex-col items-center text-center">

        <p className="anim-rise-1 text-[10.5px] font-semibold tracking-[0.22em] text-[#9C7830] mt-0.5">
          KONFIRMASI KEHADIRAN
        </p>
        <h2 className="anim-rise-1 font-display text-2xl sm:text-3xl font-bold text-[#0C3B28]">
          Ucapan &amp; RSVP
        </h2>

        <OrnamentGraphic
          src={ORNAMENTS.dividerMedallionOrnate}
          className="anim-rise-2 my-2 sm:my-2.5 w-full max-w-[215px] sm:max-w-[255px]"
        />

        {/* Compact Interactive Form */}
        <div className="relative overflow-hidden anim-rise-3 w-full text-left rounded-2xl bg-[#FAF8F3] border border-[#C5A04E]/55 p-3.5 sm:p-4 pt-5 sm:pt-5 space-y-3">
          <img
            src={ORNAMENTS.borderLatticeCorner}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none select-none absolute top-0 left-0 w-28 sm:w-36 h-auto opacity-25"
          />
          <img
            src={ORNAMENTS.borderLatticeCorner}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none select-none absolute top-0 right-0 w-28 sm:w-36 h-auto -scale-x-100 opacity-25"
          />
          <div className="relative z-10 space-y-3">
          <div>
            <label
              htmlFor="rsvp-name"
              className="block text-[11px] font-semibold text-[#0C3B28] mb-1"
            >
              Nama Lengkap
            </label>
            <input
              id="rsvp-name"
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Masukkan nama Bapak/Ibu/Saudara/i"
              className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-white border border-[#0C3B28]/20 text-xs sm:text-sm text-[#13261E] placeholder:text-[#6D6249]/65 focus:outline-none focus:ring-2 focus:ring-[#C5A04E]"
            />
          </div>

          <div>
            <span className="block text-[11px] font-semibold text-[#0C3B28] mb-1.5">
              Konfirmasi Kehadiran
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                ['Hadir', 'InsyaAllah Hadir', 'Berhalangan'] as AttendanceStatus[]
              ).map((option) => {
                const selected = attendance === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setAttendance(option)}
                    className={`min-h-[38px] px-1.5 py-1.5 rounded-xl text-[11px] font-semibold border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#0C3B28] text-white border-[#C5A04E]'
                        : 'bg-white text-[#23382F] border-[#0C3B28]/18 hover:border-[#C5A04E]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="rsvp-message"
              className="block text-[11px] font-semibold text-[#0C3B28] mb-1"
            >
              Ucapan &amp; Doa
            </label>
            <textarea
              id="rsvp-message"
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tuliskan ucapan atau doa untuk acara Haflah Attasyakur ke-38..."
              className="w-full px-3 py-2 rounded-xl bg-white border border-[#0C3B28]/20 text-xs sm:text-sm text-[#13261E] placeholder:text-[#6D6249]/65 focus:outline-none focus:ring-2 focus:ring-[#C5A04E] resize-none"
            />
          </div>
          </div>
        </div>

        <OrnamentGraphic
          src={ORNAMENTS.dividerHangingScallop}
          className="anim-rise-3 mt-2.5 w-full max-w-[225px] sm:max-w-[275px] opacity-90"
        />

        {/* Exact required instruction copy */}
        <p className="anim-rise-3 mt-2 text-xs sm:text-sm text-[#23382F] leading-snug max-w-md">
          Tekan tombol di bawah ini untuk mengirim ucapan dan konfirmasi
          kehadiran.
        </p>

        {/* Primary CTA Buttons */}
        <div className="anim-rise-4 mt-3 w-full flex flex-wrap items-center justify-center gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#0C3B28] text-white text-xs sm:text-sm font-semibold tracking-[0.06em] border border-[#C5A04E]/80 shadow-md hover:bg-[#14543A] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-[#E2C98A]" />
            <span>KIRIM UCAPAN RSVP</span>
          </a>

          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-white text-[#0C3B28] text-xs font-semibold border border-[#0C3B28]/25 hover:border-[#C5A04E] hover:bg-[#FAF8F3] transition-colors whitespace-nowrap cursor-pointer"
          >
            {copiedMsg ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#0C3B28]" />
                <span>Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#9C7830]" />
                <span>Salin Pesan</span>
              </>
            )}
          </button>
        </div>
      </div>
    </OrnamentFrame>
  );
}
