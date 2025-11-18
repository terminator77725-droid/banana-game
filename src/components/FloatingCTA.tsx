import { Gift } from 'lucide-react';

export function FloatingCTA() {
  const handleClick = () => {
    // Analytics tracking
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'click', {
        event_category: 'CTA',
        event_label: 'Floating CTA Button',
        value: 5000
      });
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-20 right-4 z-40 group px-6 py-4 bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 text-white rounded-full shadow-2xl shadow-pink-500/50 hover:scale-105 active:scale-95 transition-all duration-300 animate-in slide-in-from-right duration-500 sm:bottom-6"
      aria-label="Получить бонус"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-400 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition-opacity pointer-events-none" aria-hidden="true" />
      <div className="relative flex items-center gap-2">
        <Gift className="w-5 h-5" aria-hidden="true" />
        <div className="text-left">
          <div className="text-xs leading-tight opacity-90">Забрать</div>
          <div className="text-sm leading-tight">+5000</div>
        </div>
      </div>
    </button>
  );
}
