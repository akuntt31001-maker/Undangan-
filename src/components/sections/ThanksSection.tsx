import { RotateCcw } from 'lucide-react';
import { COMMITTEE, EVENT_INFO, type SectionId } from '../../config/invitationConfig';
import {
  CrestFlourish,
  GoldDivider,
  OfficialLogo,
  OrnamentFrame,
} from '../OrnamentFrame';

interface ThanksSectionProps {
  onNavigate: (section: SectionId) => void;
}

export function ThanksSection({ onNavigate }: ThanksSectionProps) {
  return (
    <OrnamentFrame pageKey="thanks" showHeaderLogo={false}>
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center">
        <div className="anim-rise-1 mb-2">
          <CrestFlourish />
        </div>

        <p className="anim-rise-1 text-xs font-semibold tracking-[0.22em] text-[#9C7830]">
          PENUTUP &amp; DOA
        </p>

        <div className="anim-logo my-5">
          <OfficialLogo size="md" />
        </div>

        <div className="anim-rise-2 space-y-4 text-[15px] sm:text-base leading-[1.85] text-[#23382F] max-w-prose">
          <p>
            Demikian undangan ini kami sampaikan, besar harapan kami kepada
            Bapak/Ibu/Saudara/i untuk berkenan hadir dalam acara tersebut.
          </p>
          <p className="font-display text-2xl sm:text-3xl font-bold text-[#0C3B28]">
            Jazakumullahu Ahsanal Jaza.
          </p>
          <p className="font-display text-xl sm:text-2xl font-semibold italic text-[#9C7830]">
            Wassalamu&apos;alaikum Wr. Wb.
          </p>
        </div>

        <GoldDivider className="anim-rise-2 my-6 sm:my-7" />

        {/* Signature Block inspired by official physical invitation */}
        <div className="anim-rise-3 w-full rounded-2xl bg-[#FAF8F3] border border-[#C5A04E]/55 px-6 py-7 sm:px-8 sm:py-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#6D6249] mb-1">
            PANITIA {EVENT_INFO.title}
          </p>
          <p className="font-display text-lg font-bold text-[#0C3B28] mb-7">
            {EVENT_INFO.organizerFull}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
            <div className="flex flex-col items-center">
              <p className="text-xs text-[#6D6249] mb-9">
                {COMMITTEE.ketua.role}
              </p>
              <div className="w-44 h-px bg-[#0C3B28]/35 mb-2" />
              <p className="font-display text-xl font-bold text-[#0C3B28]">
                {COMMITTEE.ketua.name}
              </p>
            </div>

            <div className="flex flex-col items-center">
              <p className="text-xs text-[#6D6249] mb-9">
                {COMMITTEE.sekretaris.role}
              </p>
              <div className="w-44 h-px bg-[#0C3B28]/35 mb-2" />
              <p className="font-display text-xl font-bold text-[#0C3B28]">
                {COMMITTEE.sekretaris.name}
              </p>
            </div>
          </div>

          <div className="mt-9 pt-6 border-t border-[#C5A04E]/40 flex flex-col items-center">
            <p className="text-xs tracking-[0.14em] text-[#6D6249] mb-1">
              Mengetahui,
            </p>
            <p className="text-xs font-medium text-[#3F544A] mb-9">
              {COMMITTEE.pengasuh.role}
            </p>
            <div className="w-56 h-px bg-[#C5A04E] mb-2" />
            <p className="font-display text-2xl font-bold text-[#0C3B28]">
              {COMMITTEE.pengasuh.name}
            </p>
          </div>
        </div>

        <p className="anim-rise-4 mt-6 text-xs text-[#6D6249]">
          {EVENT_INFO.addressShort}
        </p>

        <div className="anim-rise-4 mt-5">
          <button
            type="button"
            onClick={() => onNavigate('opening')}
            className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full border border-[#0C3B28]/30 bg-white text-[#0C3B28] text-sm font-medium hover:bg-[#0C3B28] hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A04E] whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Kembali ke Halaman Awal</span>
          </button>
        </div>
      </div>
    </OrnamentFrame>
  );
}
