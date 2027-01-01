import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/**
 * Floating "Kembali ke Atas" button shown when the visitor scrolls down.
 */
export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 140);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Kembali ke atas"
      title="Kembali ke atas"
      className={`fixed right-3 sm:right-5 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] sm:bottom-[92px] z-30 w-10 h-10 rounded-full bg-[#0C3B28]/92 text-[#E2C98A] border border-[#C5A04E]/75 shadow-[0_8px_20px_rgba(0,0,0,0.35)] backdrop-blur-md flex items-center justify-center transition-all duration-200 hover:bg-[#14543A] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C98A] cursor-pointer ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-4 h-4" strokeWidth={2.2} />
    </button>
  );
}
