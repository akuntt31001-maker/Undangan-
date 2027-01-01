import {
  BookOpen,
  CalendarHeart,
  HeartHandshake,
  Home,
  ListOrdered,
  MapPin,
  MessageSquareHeart,
} from 'lucide-react';
import type { SectionId } from '../config/invitationConfig';

interface BottomNavProps {
  activeSection: SectionId;
  onSelect: (section: SectionId) => void;
}

const NAV_ITEMS: Array<{
  id: SectionId;
  label: string;
  Icon: typeof Home;
}> = [
  { id: 'opening', label: 'Opening', Icon: Home },
  { id: 'salam', label: 'Salam', Icon: BookOpen },
  { id: 'acara', label: 'Acara', Icon: CalendarHeart },
  { id: 'maps', label: 'Maps', Icon: MapPin },
  { id: 'rundown', label: 'Rundown', Icon: ListOrdered },
  { id: 'rsvp', label: 'RSVP', Icon: MessageSquareHeart },
  { id: 'thanks', label: 'Thanks', Icon: HeartHandshake },
];

export function BottomNav({ activeSection, onSelect }: BottomNavProps) {
  return (
    <nav
      aria-label="Navigasi Undangan"
      className="fixed bottom-0 left-0 right-0 z-40 pb-nav-safe px-2 sm:px-4 pt-1.5 bg-gradient-to-t from-[#062116] via-[#062116]/95 to-transparent"
    >
      <div className="mx-auto max-w-2xl rounded-2xl bg-[#0C3B28]/95 backdrop-blur-md border border-[#C5A04E]/45 shadow-[0_10px_32px_rgba(0,0,0,0.45)] px-1 sm:px-2 py-1">
        <ul className="grid grid-cols-7 items-center">
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const active = activeSection === id;
            return (
              <li key={id} className="min-w-0">
                <button
                  type="button"
                  onClick={() => onSelect(id)}
                  aria-current={active ? 'page' : undefined}
                  className={`group relative w-full min-h-[46px] flex flex-col items-center justify-center rounded-xl px-0.5 py-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C98A] ${
                    active
                      ? 'bg-[#FFFFFF] text-[#0C3B28] shadow-[0_4px_12px_rgba(0,0,0,0.2)]'
                      : 'text-[#EFE8D5]/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon
                    className={`w-[18px] h-[18px] sm:w-5 sm:h-5 shrink-0 transition-transform duration-200 ${
                      active ? 'scale-105 text-[#0C3B28]' : 'group-hover:scale-105'
                    }`}
                    strokeWidth={active ? 2.2 : 1.75}
                  />
                  <span
                    className={`mt-0.5 text-[10px] sm:text-[11px] leading-none tracking-tight whitespace-nowrap truncate max-w-full ${
                      active ? 'font-semibold text-[#0C3B28]' : 'font-medium'
                    }`}
                  >
                    {label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
