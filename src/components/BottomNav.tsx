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
      className="fixed bottom-0 inset-x-0 w-full max-w-full box-border z-40 pb-nav-safe px-2.5 sm:px-4 pt-1.5 bg-gradient-to-t from-[#062116] via-[#062116]/96 to-transparent"
    >
      <div className="mx-auto w-full max-w-2xl rounded-2xl bg-[#0C3B28]/96 backdrop-blur-md border border-[#C5A04E]/50 shadow-[0_8px_28px_rgba(0,0,0,0.45)] px-1 sm:px-1.5 py-1.5 box-border">
        <ul className="grid grid-cols-7 items-stretch gap-0.5">
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const active = activeSection === id;
            return (
              <li key={id} className="min-w-0 flex">
                <button
                  type="button"
                  onClick={() => onSelect(id)}
                  aria-current={active ? 'page' : undefined}
                  className={`group relative w-full min-h-[48px] sm:min-h-[50px] flex flex-col items-center justify-center rounded-xl px-0.5 py-1.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C98A] cursor-pointer ${
                    active
                      ? 'bg-[#FFFFFF] text-[#0C3B28] shadow-[0_3px_10px_rgba(0,0,0,0.2)]'
                      : 'text-[#EFE8D5]/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon
                    className={`w-[16px] h-[16px] sm:w-[18px] sm:h-[18px] shrink-0 transition-transform duration-200 ${
                      active ? 'scale-105 text-[#0C3B28]' : 'group-hover:scale-105'
                    }`}
                    strokeWidth={active ? 2.25 : 1.75}
                  />
                  <span
                    className={`mt-1 text-[9px] min-[390px]:text-[9.5px] sm:text-[10.5px] leading-tight tracking-tight whitespace-nowrap max-w-full ${
                      active ? 'font-bold text-[#0C3B28]' : 'font-medium'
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
