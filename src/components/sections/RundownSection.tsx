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
import {
  ORNAMENTS,
  RUNDOWN_ITEMS,
  type RundownItem,
} from '../../config/invitationConfig';
import {
  OrnamentFrame,
  OrnamentGraphic,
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

        <div className="text-center">
          <p className="anim-rise-1 text-[10.5px] font-semibold tracking-[0.22em] text-[#9C7830]">
            RANGKAIAN KEGIATAN
          </p>
          <h2 className="anim-rise-1 font-display text-2xl sm:text-3xl font-bold text-[#0C3B28]">
            Susunan Acara
          </h2>
        </div>

        <OrnamentGraphic
          src={ORNAMENTS.dividerStarDark}
          className="anim-rise-2 my-2.5 w-full max-w-[240px] sm:max-w-[300px]"
        />

        {/* Compact Vertical Islamic Timeline */}
        <ol className="anim-rise-3 relative w-full max-w-xl mx-auto space-y-2">
          <span
            aria-hidden="true"
            className="absolute left-[15px] sm:left-[17px] top-4 bottom-4 w-px bg-gradient-to-b from-[#C5A04E] via-[#0C3B28]/35 to-[#C5A04E]"
          />

          {RUNDOWN_ITEMS.map((item) => {
            const Icon = getSessionIcon(item.icon);
            return (
              <li key={item.number} className="relative pl-10 sm:pl-12">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-1.5 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border shadow-xs ${
                    item.highlight
                      ? 'bg-[#0C3B28] text-[#E2C98A] border-[#C5A04E]'
                      : 'bg-white text-[#0C3B28] border-[#C5A04E]/75'
                  }`}
                >
                  <Icon className="w-4 h-4" strokeWidth={1.9} />
                </span>

                <div
                  className={`relative overflow-hidden rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 border transition-colors ${
                    item.highlight
                      ? 'bg-[#FAF8F3] border-[#C5A04E]/75'
                      : 'bg-white border-[#0C3B28]/14 hover:border-[#C5A04E]/60'
                  }`}
                >
                  {item.highlight && (
                    <img
                      src={ORNAMENTS.cornerBannerTealGold}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="pointer-events-none select-none absolute top-0 right-0 w-24 sm:w-28 h-auto -scale-x-100 opacity-30"
                    />
                  )}
                  <div className="relative z-10 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="font-display text-base font-bold text-[#9C7830] tabular-nums">
                      {item.number}.
                    </span>
                    <h3 className="font-display text-lg sm:text-[1.2rem] font-bold text-[#0C3B28] leading-tight">
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <span className="text-xs sm:text-[13px] font-medium text-[#2A3F36]">
                        — {item.subtitle}
                      </span>
                    )}
                  </div>

                  {item.subItems && item.subItems.length > 0 && (
                    <ul className="mt-1.5 pl-4 grid grid-cols-2 gap-x-3 gap-y-1">
                      {item.subItems.map((sub) => (
                        <li
                          key={sub}
                          className="flex items-center gap-1.5 text-xs text-[#3F544A]"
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

        <OrnamentGraphic
          src={ORNAMENTS.dividerMedallionOrnate}
          className="anim-rise-4 mt-3 w-full max-w-[205px] sm:max-w-[245px] opacity-90"
        />
      </div>
    </OrnamentFrame>
  );
}
