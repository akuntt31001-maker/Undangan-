import {
  BookOpenText,
  Coffee,
  DoorOpen,
  HeartHandshake,
  Mic2,
  Music2,
  ScrollText,
  Users,
} from 'lucide-react';
import { RUNDOWN_ITEMS, type RundownItem } from '../../config/invitationConfig';
import {
  CrestFlourish,
  GoldDivider,
  OrnamentFrame,
} from '../OrnamentFrame';

function getSessionIcon(icon: RundownItem['icon']) {
  switch (icon) {
    case 'opening':
      return DoorOpen;
    case 'quran':
      return BookOpenText;
    case 'speech':
      return Users;
    case 'prayer':
      return HeartHandshake;
    case 'rest':
      return Coffee;
    case 'hadroh':
      return Music2;
    case 'lecture':
      return Mic2;
    case 'closing':
      return ScrollText;
  }
}

export function RundownSection() {
  return (
    <OrnamentFrame pageKey="rundown">
      <div className="max-w-2xl mx-auto flex flex-col items-center">
        <div className="anim-rise-1 mb-2">
          <CrestFlourish />
        </div>

        <div className="text-center">
          <p className="anim-rise-1 text-xs font-semibold tracking-[0.22em] text-[#9C7830]">
            RANGKAIAN KEGIATAN
          </p>
          <h2 className="anim-rise-1 mt-1.5 font-display text-3xl sm:text-4xl font-bold text-[#0C3B28]">
            Susunan Acara
          </h2>
          <p className="anim-rise-2 mt-2 text-xs sm:text-sm text-[#3F544A]">
            Haflah Attasyakur Lil Ikhtitam ke-38 API PP. Assalimiyyah
          </p>
        </div>

        <GoldDivider className="anim-rise-2 my-5 sm:my-6" />

        {/* Vertical Islamic Timeline */}
        <ol className="anim-rise-3 relative w-full max-w-xl mx-auto space-y-4">
          {/* Central-left gold spine */}
          <span
            aria-hidden="true"
            className="absolute left-[22px] sm:left-[26px] top-5 bottom-5 w-px bg-gradient-to-b from-[#C5A04E] via-[#0C3B28]/35 to-[#C5A04E]"
          />

          {RUNDOWN_ITEMS.map((item) => {
            const Icon = getSessionIcon(item.icon);
            return (
              <li key={item.number} className="relative pl-14 sm:pl-16">
                {/* Timeline node medallion */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-1.5 w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center border shadow-sm ${
                    item.highlight
                      ? 'bg-[#0C3B28] text-[#E2C98A] border-[#C5A04E]'
                      : 'bg-white text-[#0C3B28] border-[#C5A04E]/75'
                  }`}
                >
                  <Icon className="w-5 h-5" strokeWidth={1.85} />
                </span>

                {/* Session Content Card */}
                <div
                  className={`rounded-xl px-4 sm:px-5 py-3.5 sm:py-4 border transition-colors ${
                    item.highlight
                      ? 'bg-[#FAF8F3] border-[#C5A04E]/75 shadow-[0_8px_20px_-14px_rgba(12,59,40,0.28)]'
                      : 'bg-white border-[#0C3B28]/14 hover:border-[#C5A04E]/60'
                  }`}
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-lg font-bold text-[#9C7830] tabular-nums shrink-0">
                      {item.number}.
                    </span>
                    <h3 className="font-display text-xl sm:text-[1.35rem] font-bold text-[#0C3B28] leading-snug">
                      {item.title}
                    </h3>
                  </div>

                  {item.subtitle && (
                    <p className="mt-1 pl-5 text-sm sm:text-[15px] font-medium text-[#2A3F36] leading-relaxed">
                      {item.subtitle}
                    </p>
                  )}

                  {item.subItems && item.subItems.length > 0 && (
                    <ul className="mt-2.5 pl-5 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {item.subItems.map((sub) => (
                        <li
                          key={sub}
                          className="flex items-center gap-2 text-sm text-[#3F544A]"
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rotate-45 bg-[#C5A04E] shrink-0"
                          />
                          <span>{sub}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </OrnamentFrame>
  );
}
