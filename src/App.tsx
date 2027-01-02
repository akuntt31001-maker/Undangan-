import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AudioControls } from './components/AudioControls';
import { BottomNav } from './components/BottomNav';
import { ScrollToTop } from './components/ScrollToTop';
import { AcaraSection } from './components/sections/AcaraSection';
import { MapsSection } from './components/sections/MapsSection';
import { OpeningSection } from './components/sections/OpeningSection';
import { RsvpSection } from './components/sections/RsvpSection';
import { RundownSection } from './components/sections/RundownSection';
import { SalamSection } from './components/sections/SalamSection';
import { ThanksSection } from './components/sections/ThanksSection';
import { getGuestNameFromUrl, type SectionId } from './config/invitationConfig';
import { IslamicAmbientPlayer } from './lib/islamicAudio';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('opening');
  const [hasOpened, setHasOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const audioRef = useRef<IslamicAmbientPlayer | null>(null);
  const guestName = useMemo(() => getGuestNameFromUrl(), []);

  useEffect(() => {
    const player = new IslamicAmbientPlayer();
    audioRef.current = player;
    return () => {
      player.dispose();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
    };
  }, []);

  const navigateTo = useCallback((section: SectionId) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenInvitation = useCallback(() => {
    setHasOpened(true);
    setActiveSection('salam');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Start music only after explicit user interaction (clicking Buka Undangan)
    const player = audioRef.current;
    if (player && !isPlaying) {
      void player
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsMuted(false);
          player.setMuted(false);
        })
        .catch(() => {
          // Browser prevented autoplay; user can still click Play manually
        });
    }
  }, [isPlaying]);

  const handleTogglePlay = useCallback(() => {
    const player = audioRef.current;
    if (!player) return;
    if (isPlaying) {
      player.pause();
      setIsPlaying(false);
    } else {
      void player
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, [isPlaying]);

  const handleToggleMute = useCallback(() => {
    const player = audioRef.current;
    if (!player) return;
    const nextMuted = !isMuted;
    player.setMuted(nextMuted);
    setIsMuted(nextMuted);
  }, [isMuted]);

  const renderSection = () => {
    switch (activeSection) {
      case 'opening':
        return (
          <OpeningSection
            guestName={guestName}
            hasOpened={hasOpened}
            onOpenInvitation={handleOpenInvitation}
            onNavigate={navigateTo}
          />
        );
      case 'salam':
        return <SalamSection onNavigate={navigateTo} />;
      case 'acara':
        return <AcaraSection onNavigate={navigateTo} />;
      case 'maps':
        return <MapsSection />;
      case 'rundown':
        return <RundownSection />;
      case 'rsvp':
        return <RsvpSection guestName={guestName} />;
      case 'thanks':
        return <ThanksSection onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-dvh w-full max-w-full overflow-x-clip emerald-backdrop-pattern relative flex flex-col">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2 text-xs text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Floating Audio, Share & Quick RSVP Controls */}
      <AudioControls
        isPlaying={isPlaying}
        isMuted={isMuted}
        activeSection={activeSection}
        onTogglePlay={handleTogglePlay}
        onToggleMute={handleToggleMute}
        onQuickRsvp={() => navigateTo('rsvp')}
        guestName={guestName}
      />

      {/* Compact Main Centered White Invitation Sheet */}
      <main className="flex-none h-[1800px] w-[601px] box-border px-3 sm:px-5 pt-14 sm:pt-16 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:pb-24 flex items-start sm:items-center justify-center">
        {renderSection()}
      </main>

      {/* Scroll To Top Button */}
      <ScrollToTop />

      {/* Persistent Responsive Bottom Navigation */}
      <BottomNav activeSection={activeSection} onSelect={navigateTo} />
    </div>
  );
}
