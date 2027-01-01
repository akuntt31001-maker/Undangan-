import { useState } from 'react';
import {
  Check,
  MessageSquareHeart,
  Pause,
  Play,
  Share2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { SectionId } from '../config/invitationConfig';

interface AudioControlsProps {
  isPlaying: boolean;
  isMuted: boolean;
  activeSection: SectionId;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onQuickRsvp: () => void;
  guestName: string;
}

export function AudioControls({
  isPlaying,
  isMuted,
  activeSection,
  onTogglePlay,
  onToggleMute,
  onQuickRsvp,
  guestName,
}: AudioControlsProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareTitle = 'Haflah Attasyakur Lil Ikhtitam ke-38 — API PP. Assalimiyyah';
    const shareText = `Undangan resmi Haflah Attasyakur Lil Ikhtitam ke-38 untuk ${guestName}.`;

    try {
      if (navigator.share) {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        return;
      }
    } catch {
      // User cancelled or unavailable
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="fixed top-2.5 right-3 left-3 sm:left-auto sm:top-3.5 sm:right-5 z-40 flex items-center justify-end gap-1.5 sm:gap-2 pointer-events-none">
      {activeSection !== 'rsvp' && (
        <button
          type="button"
          onClick={onQuickRsvp}
          title="Menuju halaman RSVP"
          aria-label="Menuju halaman RSVP"
          className="pointer-events-auto min-h-[36px] px-2.5 sm:px-3 flex items-center justify-center gap-1.5 rounded-full bg-[#C5A04E] text-[#07261A] border border-[#F4E3B2]/70 shadow-md hover:bg-[#D4AF5A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap cursor-pointer"
        >
          <MessageSquareHeart className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
          <span className="text-[11px] font-bold tracking-wide">RSVP</span>
        </button>
      )}

      <button
        type="button"
        onClick={handleShare}
        title="Bagikan tautan undangan"
        aria-label="Bagikan tautan undangan"
        className="pointer-events-auto min-h-[36px] min-w-[36px] px-2 flex items-center justify-center gap-1 rounded-full bg-[#0C3B28]/92 text-[#F5EFE0] border border-[#C5A04E]/55 backdrop-blur-md shadow-md hover:bg-[#135238] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C98A] cursor-pointer"
      >
        {copied ? (
          <Check className="w-3.5 h-3.5 text-[#E2C98A]" />
        ) : (
          <Share2 className="w-3.5 h-3.5 text-[#E2C98A]" />
        )}
        <span className="hidden sm:inline text-[11px] font-medium whitespace-nowrap">
          {copied ? 'Tersalin' : 'Bagikan'}
        </span>
      </button>

      {isPlaying && (
        <button
          type="button"
          onClick={onToggleMute}
          title={isMuted ? 'Aktifkan suara' : 'Bisukan suara'}
          aria-label={isMuted ? 'Aktifkan suara' : 'Bisukan suara'}
          className="pointer-events-auto min-h-[36px] min-w-[36px] flex items-center justify-center rounded-full bg-[#0C3B28]/92 text-[#F5EFE0] border border-[#C5A04E]/55 backdrop-blur-md shadow-md hover:bg-[#135238] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C98A] cursor-pointer"
        >
          {isMuted ? (
            <VolumeX className="w-3.5 h-3.5 text-[#E2C98A]" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 text-[#E2C98A]" />
          )}
        </button>
      )}

      <button
        type="button"
        onClick={onTogglePlay}
        title={isPlaying ? 'Jeda musik latar' : 'Putar musik latar Islami'}
        aria-label={isPlaying ? 'Jeda musik latar' : 'Putar musik latar Islami'}
        className="pointer-events-auto min-h-[36px] px-2.5 flex items-center justify-center gap-1.5 rounded-full bg-[#0C3B28]/92 text-[#F5EFE0] border border-[#C5A04E]/60 backdrop-blur-md shadow-md hover:bg-[#135238] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C98A] cursor-pointer"
      >
        {isPlaying ? (
          <Pause className="w-3.5 h-3.5 text-[#E2C98A] shrink-0" />
        ) : (
          <Play className="w-3.5 h-3.5 text-[#E2C98A] shrink-0 ml-0.5" />
        )}
        <span className="text-[11px] font-medium whitespace-nowrap">
          {isPlaying ? 'Jeda' : 'Musik'}
        </span>
      </button>
    </div>
  );
}
