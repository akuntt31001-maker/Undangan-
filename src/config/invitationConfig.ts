export type SectionId =
  | 'opening'
  | 'salam'
  | 'acara'
  | 'maps'
  | 'rundown'
  | 'rsvp'
  | 'thanks';

export interface RundownItem {
  number: number;
  title: string;
  subtitle?: string;
  subItems?: string[];
  highlight?: boolean;
  icon: 'opening' | 'quran' | 'speech' | 'prayer' | 'rest' | 'hadroh' | 'lecture' | 'closing';
}

export const ASSETS = {
  logo: `${import.meta.env.BASE_URL}assets/aistudio/IMG-20261219-WA0000_3e1f2137.jpg`,
} as const;

export const AUDIO = {
  backgroundMusic: `${import.meta.env.BASE_URL}assets/aistudio/Wedding_of_the_Court-1_866008bd.mp3`,
} as const;

export const FRAMES = {
  topLanternMandala: `${import.meta.env.BASE_URL}assets/frames/frame-top-lantern-mandala.png`,
  bottomEmeraldGold: `${import.meta.env.BASE_URL}assets/frames/frame-bottom-emerald-gold.png`,
  whiteGeometricBg: `${import.meta.env.BASE_URL}assets/frames/white-geometric-bg.png`,
} as const;

export const SIGNATURES = {
  mumtaza: `${import.meta.env.BASE_URL}assets/signatures/ttd-mumtaza.png`,
  azka: `${import.meta.env.BASE_URL}assets/signatures/ttd-azka.png`,
  bunyanah: `${import.meta.env.BASE_URL}assets/signatures/ttd-bunyanah.png`,
} as const;

export const ORNAMENTS = {
  goldCrestTop: `${import.meta.env.BASE_URL}assets/ornaments/gold-crest-top.png`,
  goldCrestBottom: `${import.meta.env.BASE_URL}assets/ornaments/gold-crest-bottom.png`,
  borderLatticeCorner: `${import.meta.env.BASE_URL}assets/ornaments/border-lattice-corner.png`,
  cornerBannerTealGold: `${import.meta.env.BASE_URL}assets/ornaments/corner-banner-teal-gold.png`,
  cornerBracketThin: `${import.meta.env.BASE_URL}assets/ornaments/corner-bracket-thin.png`,
  cornerFloralAccent: `${import.meta.env.BASE_URL}assets/ornaments/corner-floral-accent.png`,
  cornerGeometricLbar: `${import.meta.env.BASE_URL}assets/ornaments/corner-geometric-lbar.png`,
  cornerLaceLeft: `${import.meta.env.BASE_URL}assets/ornaments/corner-lace-left.png`,
  cornerLayeredDark: `${import.meta.env.BASE_URL}assets/ornaments/corner-layered-dark.png`,
  dividerArchTealGold: `${import.meta.env.BASE_URL}assets/ornaments/divider-arch-teal-gold.png`,
  dividerDiamondThin: `${import.meta.env.BASE_URL}assets/ornaments/divider-diamond-thin.png`,
  dividerFloralDark: `${import.meta.env.BASE_URL}assets/ornaments/divider-floral-dark.png`,
  dividerGoldDiamond: `${import.meta.env.BASE_URL}assets/ornaments/divider-gold-diamond.png`,
  dividerHangingScallop: `${import.meta.env.BASE_URL}assets/ornaments/divider-hanging-scallop.png`,
  dividerMedallionOrnate: `${import.meta.env.BASE_URL}assets/ornaments/divider-medallion-ornate.png`,
  dividerStarDark: `${import.meta.env.BASE_URL}assets/ornaments/divider-star-dark.png`,
  frameTopBracket: `${import.meta.env.BASE_URL}assets/ornaments/frame-top-bracket.png`,
} as const;

export const EVENT_INFO = {
  shortTitle: 'Haflah Attasyakur ke-38',
  title: 'HAFLAH ATTASYAKUR LIL IKHTITAM KE-38',
  organizerTop: 'ASRAMA PERGURUAN ISLAM (API)',
  organizerBottom: 'PONDOK PESANTREN ASSALIMIYYAH',
  organizerFull: 'Asrama Perguruan Islam Pondok Pesantren Assalimiyyah',
  addressShort: 'Cambahan, Nogotirto, Gamping, Sleman, D.I. Yogyakarta.',
  addressFull:
    'Pondok Pesantren Assalimiyyah, Jl. KH. Salimi, Cambahan, Nogotirto, Gamping, Sleman, D.I. Yogyakarta.',
  venueLine1: 'Halaman Pondok Pesantren Assalimiyyah.',
  venueLine2: 'Nogotirto, Gamping, Sleman, D.I. Yogyakarta.',
  dayText: 'Senin malam Selasa',
  dateText: "25 Januari 2027 M / 17 Sya'ban 1448 H",
  timeText: 'Pukul 20.00 WIB s.d. selesai.',
  // 25 Januari 2027 pukul 20.00 WIB (UTC+07:00)
  isoDateTime: '2027-01-25T20:00:00+07:00',
  mapsQuery:
    'Pondok Pesantren Assalimiyyah, Jl. KH. Salimi, Cambahan, Nogotirto, Gamping, Sleman, D.I. Yogyakarta',
  // Nomor WhatsApp resmi panitia (paten)
  defaultWhatsappNumber: '628388107040',
} as const;

export const RUNDOWN_ITEMS: RundownItem[] = [
  {
    number: 1,
    title: 'Pembukaan',
    icon: 'opening',
  },
  {
    number: 2,
    title: 'Gema Wahyu Ilahi',
    icon: 'quran',
  },
  {
    number: 3,
    title: 'Sambutan-sambutan',
    subItems: ['Panitia', 'Walisantri', 'Pengasuh', 'Kementerian Agama'],
    icon: 'speech',
  },
  {
    number: 4,
    title: 'Tahlil',
    icon: 'prayer',
  },
  {
    number: 5,
    title: 'Istirahat',
    icon: 'rest',
  },
  {
    number: 6,
    title: 'Sholawat',
    subtitle: 'oleh Grup Hadroh As-Salimiyyah',
    icon: 'hadroh',
  },
  {
    number: 7,
    title: 'Mauidhoh Hasanah',
    subtitle: 'oleh KH. Ahmad Nadhif Abdul Mujib, Lc., M.E.',
    highlight: true,
    icon: 'lecture',
  },
  {
    number: 8,
    title: 'Penutup',
    icon: 'closing',
  },
];

export const COMMITTEE = {
  ketua: {
    name: 'Muhammad Mumtaza Humam',
    role: 'Ketua Pelaksana',
  },
  sekretaris: {
    name: 'Muhammad Azka Masulin',
    role: 'Sekretaris',
  },
  pengasuh: {
    name: 'Ibu Nyai Hj. Bunyanah Salimi',
    role: 'Pengasuh API PP. Assalimiyyah',
  },
} as const;

/**
 * Read guest name from URL query parameter (?to=, ?kepada=, or ?nama=).
 */
export function getGuestNameFromUrl(): string {
  if (typeof window === 'undefined') return 'Tamu Undangan';
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('to') || params.get('kepada') || params.get('nama') || '';
  const cleaned = raw.replace(/\+/g, ' ').trim();
  return cleaned || 'Tamu Undangan';
}

/**
 * Build an .ics calendar file download for the event.
 */
export function downloadIcsCalendar(): void {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//API PP Assalimiyyah//Haflah 38//ID',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:haflah-38-assalimiyyah-2027@assalimiyyah.id',
    'DTSTAMP:20270101T000000Z',
    // 25 Jan 2027 20:00 WIB = 25 Jan 2027 13:00 UTC
    'DTSTART:20270125T130000Z',
    // Estimated end 23:59 WIB = 16:59 UTC (for calendar block convenience)
    'DTEND:20270125T165900Z',
    'SUMMARY:Haflah Attasyakur Lil Ikhtitam ke-38 — API PP. Assalimiyyah',
    'DESCRIPTION:Acara Haflah Attasyakur Lil Ikhtitam ke-38 Asrama Perguruan Islam Pondok Pesantren Assalimiyyah. Mauidhoh Hasanah oleh KH. Ahmad Nadhif Abdul Mujib, Lc., M.E.',
    'LOCATION:Pondok Pesantren Assalimiyyah, Jl. KH. Salimi, Cambahan, Nogotirto, Gamping, Sleman, D.I. Yogyakarta',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Haflah-Attasyakur-38-Assalimiyyah.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
