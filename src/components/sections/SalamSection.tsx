import { ArrowRight } from 'lucide-react';
import { EVENT_INFO, type SectionId } from '../../config/invitationConfig';
import {
  CrestFlourish,
  GoldDivider,
  OrnamentFrame,
} from '../OrnamentFrame';

interface SalamSectionProps {
  onNavigate: (section: SectionId) => void;
}

export function SalamSection({ onNavigate }: SalamSectionProps) {
  return (
    <OrnamentFrame pageKey="salam">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center">
        <div className="anim-rise-1 mb-2">
          <CrestFlourish />
        </div>

        <h2 className="anim-rise-1 font-arabic text-3xl sm:text-4xl md:text-[2.65rem] text-[#0C3B28] leading-[1.9] py-2" dir="rtl" lang="ar">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </h2>

        <p className="anim-rise-2 font-display text-2xl sm:text-3xl font-semibold italic text-[#9C7830] mt-2">
          Assalamu&apos;alaikum Wr. Wb.
        </p>

        <GoldDivider className="anim-rise-2 my-5 sm:my-6" />

        <div className="anim-rise-3 space-y-5 text-[15px] sm:text-base leading-[1.85] text-[#23382F] max-w-prose">
          <p>
            Segala puji bagi Allah SWT, Tuhan Semesta Alam. Sholawat serta salam
            semoga tercurahkan kepada junjungan kita Nabi Agung Muhammad SAW,
            beserta keluarga, sahabat, dan pengikutnya hingga akhir zaman.
            Aamiin.
          </p>

          <p className="text-[#13261E]">
            Dengan ini kami mengharap kehadiran Bapak/Ibu/Sdr/i pada acara:
          </p>
        </div>

        {/* Highlighted Official Event Banner on subtle ivory plane */}
        <div className="anim-rise-3 mt-6 sm:mt-7 w-full max-w-xl rounded-2xl bg-[#FAF8F3] border border-[#C5A04E]/60 px-6 py-6 sm:px-8 sm:py-7 shadow-[0_8px_24px_-14px_rgba(12,59,40,0.2)]">
          <h3 className="font-display text-2xl sm:text-3xl md:text-[2rem] font-bold text-[#0C3B28] leading-[1.2] [text-wrap:balance]">
            {EVENT_INFO.title}
          </h3>
          <GoldDivider className="my-4 max-w-[180px]" />
          <p className="font-display text-lg sm:text-xl font-semibold text-[#13261E] leading-snug">
            {EVENT_INFO.organizerFull}
          </p>
          <p className="mt-2 text-xs sm:text-sm text-[#6D6249] tabular-nums">
            {EVENT_INFO.dayText} · {EVENT_INFO.dateText}
          </p>
        </div>

        <div className="anim-rise-4 mt-8">
          <button
            type="button"
            onClick={() => onNavigate('acara')}
            className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full border border-[#0C3B28]/30 bg-white text-[#0C3B28] text-sm font-medium hover:bg-[#0C3B28] hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A04E] whitespace-nowrap cursor-pointer"
          >
            <span>Lihat Jadwal Acara</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </OrnamentFrame>
  );
}
