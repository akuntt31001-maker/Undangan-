import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Settings2,
} from 'lucide-react';
import {
  EVENT_INFO,
  normalizeWhatsappNumber,
  STORAGE_KEYS,
} from '../../config/invitationConfig';
import {
  CrestFlourish,
  GoldDivider,
  OrnamentFrame,
} from '../OrnamentFrame';

interface RsvpSectionProps {
  guestName: string;
}

type AttendanceStatus = 'Hadir' | 'InsyaAllah Hadir' | 'Berhalangan';

function loadConfiguredNumber(): string {
  if (typeof window === 'undefined') return EVENT_INFO.defaultWhatsappNumber;
  const params = new URLSearchParams(window.location.search);
  const waFromUrl = params.get('wa');
  if (waFromUrl) {
    return normalizeWhatsappNumber(waFromUrl);
  }
  const saved = window.localStorage.getItem(STORAGE_KEYS.rsvpWhatsapp) || '';
  if (saved) return normalizeWhatsappNumber(saved);
  return normalizeWhatsappNumber(EVENT_INFO.defaultWhatsappNumber);
}

export function RsvpSection({ guestName }: RsvpSectionProps) {
  const [nameInput, setNameInput] = useState(
    guestName === 'Tamu Undangan' ? '' : guestName
  );
  const [attendance, setAttendance] = useState<AttendanceStatus>('Hadir');
  const [message, setMessage] = useState('');
  const [copiedMsg, setCopiedMsg] = useState(false);

  const [waNumber, setWaNumber] = useState<string>(loadConfiguredNumber);
  const [showConfig, setShowConfig] = useState(false);
  const [configDraft, setConfigDraft] = useState<string>(loadConfiguredNumber);
  const [configNotice, setConfigNotice] = useState<string | null>(null);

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
      'Terima kasih. Wassalamu\'alaikum Wr. Wb.',
    ].join('\n');
  }, [attendance, guestName, message, nameInput]);

  const whatsappUrl = waNumber
    ? `https://wa.me/${waNumber}?text=${encodeURIComponent(composedMessage)}`
    : '';

  const handleSaveConfig = () => {
    const normalized = normalizeWhatsappNumber(configDraft);
    if (!normalized) {
      setWaNumber('');
      window.localStorage.removeItem(STORAGE_KEYS.rsvpWhatsapp);
      setConfigNotice('Nomor WhatsApp panitia dikosongkan.');
      return;
    }
    if (normalized.length < 10) {
      setConfigNotice('Mohon masukkan nomor WhatsApp aktif yang valid (min. 10 digit).');
      return;
    }
    setWaNumber(normalized);
    setConfigDraft(normalized);
    window.localStorage.setItem(STORAGE_KEYS.rsvpWhatsapp, normalized);
    setConfigNotice('Nomor WhatsApp panitia berhasil disimpan.');
    setShowConfig(false);
  };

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
        <div className="anim-rise-1 mb-2">
          <CrestFlourish />
        </div>

        <p className="anim-rise-1 text-xs font-semibold tracking-[0.22em] text-[#9C7830]">
          KONFIRMASI KEHADIRAN
        </p>
        <h2 className="anim-rise-1 mt-1.5 font-display text-3xl sm:text-4xl font-bold text-[#0C3B28]">
          Ucapan &amp; RSVP
        </h2>
        <p className="anim-rise-2 mt-2 text-xs sm:text-sm text-[#3F544A]">
          Panitia {EVENT_INFO.title}
        </p>

        <GoldDivider className="anim-rise-2 my-5" />

        {/* Interactive Form for personalized WhatsApp message */}
        <div className="anim-rise-3 w-full text-left rounded-2xl bg-[#FAF8F3] border border-[#C5A04E]/55 p-5 sm:p-6 space-y-4">
          <div>
            <label
              htmlFor="rsvp-name"
              className="block text-xs font-semibold text-[#0C3B28] mb-1.5"
            >
              Nama Lengkap
            </label>
            <input
              id="rsvp-name"
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Masukkan nama Bapak/Ibu/Saudara/i"
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-[#0C3B28]/20 text-sm text-[#13261E] placeholder:text-[#6D6249]/65 focus:outline-none focus:ring-2 focus:ring-[#C5A04E] focus:border-[#0C3B28]"
            />
          </div>

          <div>
            <span className="block text-xs font-semibold text-[#0C3B28] mb-2">
              Konfirmasi Kehadiran
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(['Hadir', 'InsyaAllah Hadir', 'Berhalangan'] as AttendanceStatus[]).map(
                (option) => {
                  const selected = attendance === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setAttendance(option)}
                      className={`min-h-[42px] px-2 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#0C3B28] text-white border-[#C5A04E]'
                          : 'bg-white text-[#23382F] border-[#0C3B28]/18 hover:border-[#C5A04E]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="rsvp-message"
              className="block text-xs font-semibold text-[#0C3B28] mb-1.5"
            >
              Ucapan &amp; Doa
            </label>
            <textarea
              id="rsvp-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tuliskan ucapan atau doa untuk acara Haflah Attasyakur ke-38..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0C3B28]/20 text-sm text-[#13261E] placeholder:text-[#6D6249]/65 focus:outline-none focus:ring-2 focus:ring-[#C5A04E] focus:border-[#0C3B28] resize-none"
            />
          </div>
        </div>

        {/* Exact requested instruction copy */}
        <p className="anim-rise-3 mt-6 text-sm sm:text-[15px] text-[#23382F] leading-relaxed max-w-md">
          Tekan tombol di bawah ini untuk mengirim ucapan dan konfirmasi
          kehadiran.
        </p>

        {/* Primary CTA Button */}
        <div className="anim-rise-4 mt-5 w-full flex flex-col sm:flex-row items-center justify-center gap-3">
          {waNumber ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-full bg-[#0C3B28] text-white text-sm font-semibold tracking-[0.08em] border border-[#C5A04E]/80 shadow-[0_12px_24px_-10px_rgba(12,59,40,0.45)] hover:bg-[#14543A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A04E] whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#E2C98A]" />
              <span>KIRIM UCAPAN RSVP</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                setShowConfig(true);
                setConfigNotice(
                  'Nomor WhatsApp resmi panitia belum diatur. Silakan masukkan nomor resmi di bawah ini terlebih dahulu.'
                );
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-full bg-[#0C3B28] text-white text-sm font-semibold tracking-[0.08em] border border-[#C5A04E]/80 shadow-[0_12px_24px_-10px_rgba(12,59,40,0.45)] hover:bg-[#14543A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A04E] whitespace-nowrap cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#E2C98A]" />
              <span>KIRIM UCAPAN RSVP</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopyMessage}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-full bg-white text-[#0C3B28] text-sm font-medium border border-[#0C3B28]/25 hover:border-[#C5A04E] hover:bg-[#FAF8F3] transition-colors whitespace-nowrap cursor-pointer"
          >
            {copiedMsg ? (
              <>
                <Check className="w-4 h-4 text-[#0C3B28]" />
                <span>Pesan Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#9C7830]" />
                <span>Salin Pesan</span>
              </>
            )}
          </button>
        </div>

        {/* Configurable Panitia WhatsApp Number Toggle */}
        <div className="anim-rise-4 mt-6 w-full max-w-md">
          <button
            type="button"
            onClick={() => {
              setShowConfig((prev) => !prev);
              setConfigNotice(null);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6D6249] hover:text-[#0C3B28] transition-colors cursor-pointer"
          >
            <Settings2 className="w-3.5 h-3.5" />
            <span>
              {waNumber
                ? 'Ubah Nomor WhatsApp Panitia'
                : 'Konfigurasi Nomor WhatsApp Panitia'}
            </span>
          </button>

          {configNotice && !showConfig && (
            <p className="mt-2 text-xs text-[#0C3B28]">{configNotice}</p>
          )}

          {showConfig && (
            <div className="mt-3 rounded-xl bg-white border border-[#C5A04E]/60 p-4 text-left space-y-2.5 shadow-sm">
              <label
                htmlFor="wa-config"
                className="block text-xs font-semibold text-[#0C3B28]"
              >
                Nomor WhatsApp Resmi Panitia
              </label>
              <p className="text-[11px] text-[#3F544A] leading-relaxed">
                Gunakan format nomor aktif Indonesia (contoh: 62812... atau
                0812...). Pengaturan juga dapat dikirim melalui parameter URL{' '}
                <code className="text-[#0C3B28] font-medium">?wa=628...</code>{' '}
                atau variabel{' '}
                <code className="text-[#0C3B28] font-medium">
                  VITE_RSVP_WHATSAPP_NUMBER
                </code>
                .
              </p>
              <div className="flex items-center gap-2">
                <input
                  id="wa-config"
                  type="tel"
                  inputMode="numeric"
                  value={configDraft}
                  onChange={(e) => setConfigDraft(e.target.value)}
                  placeholder="Contoh: 6281234567890"
                  className="flex-1 min-h-[40px] px-3 py-2 rounded-lg border border-[#0C3B28]/25 text-sm text-[#13261E] focus:outline-none focus:ring-2 focus:ring-[#C5A04E]"
                />
                <button
                  type="button"
                  onClick={handleSaveConfig}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-[#0C3B28] text-white text-xs font-semibold hover:bg-[#14543A] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Simpan
                </button>
              </div>
              {configNotice && (
                <p className="text-xs text-[#9C7830] font-medium">
                  {configNotice}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </OrnamentFrame>
  );
}
