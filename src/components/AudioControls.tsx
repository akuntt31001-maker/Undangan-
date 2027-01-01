import { useState } from 'react';
import { Check, Pause, Play, Share2, Volume2, VolumeX } from 'lucide-react';

interface AudioControlsProps {
  isPlaying: boolean;
  isMuted: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  guestName: string;
}

export function AudioControls({
  isPlaying,
  isMuted,
  onTogglePlay,
  onToggleMute,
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
      // User cancelled share sheet or browser rejected; fall back silently to copy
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
    <div className="fixed top-3 right-3 sm:top-4 sm:right-5 z-40 flex items-center gap-2">
      <button
        type="button"
        onClick={handleShare}
        title="Bagikan tautan undangan"
        aria-label="Bagikan tautan undangan"
        className="min-h-[40px] min-w-[40px] px-2.5 flex items-center justify-center gap-1.5 rounded-full bg-[#0C3B28]/90 text-[#F5EFE0] border border-[#C5A04E]/55 backdrop-blur-md shadow-lg hover:bg-[#135238] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C98A]"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 text-[#E2C98A]" />
            <span className="hidden sm:inline text-xs font-medium whitespace-nowrap">
              Tersalin
            </span>
          </>
        ) : (
          <>
            <Share2 className="w-4 h-4 text-[#E2C98A]" />
            <span className="hidden sm:inline text-xs font-medium whitespace-nowrap">
              Bagikan
            </span>
          </>
        )}
      </button>

      {isPlaying && (
        <button
          type="button"
          onClick={onToggleMute}
          title={isMuted ? 'Aktifkan suara' : 'Bisukan suara'}
          aria-label={isMuted ? 'Aktifkan suara' : 'Bisukan suara'}
          className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-[#0C3B28]/90 text-[#F5EFE0] border border-[#C5A04E]/55 backdrop-blur-md shadow-lg hover:bg-[#135238] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C98A]"
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4 text-[#E2C98A]" />
          ) : (
            <Volume2 className="w-4 h-4 text-[#E2C98A]" />
          )}
        </button>
      )}

      <button
        type="button"
        onClick={onTogglePlay}
        title={isPlaying ? 'Jeda musik latar' : 'Putar musik latar Islami'}
        aria-label={isPlaying ? 'Jeda musik latar' : 'Putar musik latar Islami'}
        className="min-h-[40px] px-3 flex items-center justify-center gap-1.5 rounded-full bg-[#0C3B28]/90 text-[#F5EFE0] border border-[#C5A04E]/60 backdrop-blur-md shadow-lg hover:bg-[#135238] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C98A]"
      >
        {isPlaying ? (
          <Pause className="w-4 h-4 text-[#E2C98A] shrink-0" />
        ) : (
          <Play className="w-4 h-4 text-[#E2C98A] shrink-0 ml-0.5" />
        )}
        <span className="text-xs font-medium whitespace-nowrap">
          {isPlaying ? 'Jeda' : 'Musik'}
        </span>
      </button>
    </div>
  );
}
