import { Gift, Star } from 'lucide-react';
import { memo } from 'react';

export const Footer = memo(function Footer() {
  const handleFinalCTAClick = () => {
    // Analytics tracking
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'click', {
        event_category: 'CTA',
        event_label: 'Footer Final Button',
        value: 5000
      });
    }
    
    alert('🎮 Переход в игру! В реальном приложении здесь будет ссылка на скачивание или веб-версию игры.');
  };

  return (
    <footer className="relative px-4 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Final CTA */}
        <div className="bg-gradient-to-r from-yellow-500/20 via-orange-500/20 to-pink-500/20 backdrop-blur-sm border border-white/30 rounded-3xl p-8 sm:p-12 text-center mb-12">
          <Star className="w-16 h-16 text-yellow-400 fill-yellow-400 mx-auto mb-4 animate-pulse" aria-hidden="true" />
          <h3 className="text-3xl sm:text-4xl text-white mb-4">
            Готов начать?
          </h3>
          <p className="text-purple-200 mb-8 max-w-md mx-auto">
            Присоединяйся к миллионам игроков и получи свой стартовый бонус прямо сейчас!
          </p>
          <button 
            onClick={handleFinalCTAClick}
            className="group relative inline-flex items-center gap-3 px-10 py-6 bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 rounded-2xl shadow-2xl shadow-orange-500/50 transform hover:scale-105 active:scale-95 transition-all duration-300"
            aria-label="Забрать 5000 кристаллов"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-400 rounded-2xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity pointer-events-none" aria-hidden="true" />
            <div className="relative flex items-center gap-3">
              <Gift className="w-7 h-7 text-white" aria-hidden="true" />
              <div>
                <div className="text-white text-2xl">Забрать 5000 кристаллов</div>
              </div>
            </div>
          </button>
        </div>

        {/* Footer links */}
        <div className="text-center space-y-4">
          <nav className="flex items-center justify-center gap-6 text-sm text-purple-400" aria-label="Footer navigation">
            <a href="#about" className="hover:text-white transition-colors">О игре</a>
            <a href="#support" className="hover:text-white transition-colors">Поддержка</a>
            <a href="#rules" className="hover:text-white transition-colors">Правила</a>
            <a href="#privacy" className="hover:text-white transition-colors">Конфиденциальность</a>
          </nav>
          <p className="text-purple-400 text-sm">
            © 2024 Crystal Quest. Все права защищены.
          </p>
          <p className="text-purple-500 text-xs">
            Игра предназначена для развлечения. Рекомендуемый возраст: 12+
          </p>
        </div>
      </div>
    </footer>
  );
});