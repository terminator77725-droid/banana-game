import { Sparkles, Star } from 'lucide-react';

export function Hero() {
  const handleCTAClick = () => {
    // Analytics tracking
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'click', {
        event_category: 'CTA',
        event_label: 'Hero Bonus Button',
        value: 5000
      });
    }
    
    // Redirect to game or show install prompt
    window.location.href = '#bonus';
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12 overflow-hidden">
      {/* Animated background elements - optimized */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-400/20 rounded-full blur-3xl animate-pulse will-change-transform" />
        <div className="absolute bottom-40 right-10 w-40 h-40 bg-pink-400/20 rounded-full blur-3xl animate-pulse will-change-transform" style={{ animationDelay: '700ms' }} />
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-blue-400/20 rounded-full blur-2xl animate-pulse will-change-transform" style={{ animationDelay: '1000ms' }} />
      </div>

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-400/20 backdrop-blur-sm border border-yellow-400/30 rounded-full mb-6">
          <Sparkles className="w-4 h-4 text-yellow-300" aria-hidden="true" />
          <span className="text-yellow-300 text-sm">Новая игра сезона</span>
        </div>

        {/* Title */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl mb-4 bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-4 duration-700">
          CRYSTAL QUEST
        </h1>

        <p className="text-xl sm:text-2xl text-purple-200 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
          Собирай кристаллы, побеждай боссов,<br />становись легендой!
        </p>

        {/* Main CTA Button */}
        <button 
          onClick={handleCTAClick}
          className="group relative px-8 py-5 bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 rounded-2xl shadow-2xl shadow-pink-500/50 transform hover:scale-105 active:scale-95 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300"
          aria-label="Получить бонус 5000 кристаллов"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-400 rounded-2xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity pointer-events-none" aria-hidden="true" />
          <div className="relative flex items-center gap-3">
            <Star className="w-6 h-6 text-white fill-white animate-pulse" aria-hidden="true" />
            <div className="text-left">
              <div className="text-white text-xs uppercase tracking-wider opacity-90">Получи бонус</div>
              <div className="text-white text-xl">+5000 кристаллов</div>
            </div>
            <Star className="w-6 h-6 text-white fill-white animate-pulse" aria-hidden="true" />
          </div>
        </button>

        <p className="text-purple-300 text-sm mt-4 animate-in fade-in duration-700 delay-500">
          🎁 Только для новых игроков • Бесплатно
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4">
            <div className="text-2xl sm:text-3xl text-white mb-1">2M+</div>
            <div className="text-xs sm:text-sm text-purple-300">Игроков</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4">
            <div className="text-2xl sm:text-3xl text-white mb-1">4.8★</div>
            <div className="text-xs sm:text-sm text-purple-300">Рейтинг</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4">
            <div className="text-2xl sm:text-3xl text-white mb-1">500+</div>
            <div className="text-xs sm:text-sm text-purple-300">Уровней</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce pointer-events-none" aria-hidden="true">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}