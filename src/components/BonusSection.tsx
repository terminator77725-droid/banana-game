import { Gift, Zap, Crown, Gem } from 'lucide-react';
import { memo } from 'react';

const bonuses = [
  {
    icon: Gem,
    title: '5000 кристаллов',
    description: 'Стартовый бонус',
    color: 'from-blue-400 to-cyan-400',
  },
  {
    icon: Zap,
    title: '3x энергия',
    description: 'На первые 24 часа',
    color: 'from-yellow-400 to-orange-400',
  },
  {
    icon: Crown,
    title: 'VIP статус',
    description: 'На 7 дней бесплатно',
    color: 'from-purple-400 to-pink-400',
  },
  {
    icon: Gift,
    title: 'Эксклюзивный скин',
    description: 'Только для новичков',
    color: 'from-green-400 to-emerald-400',
  },
];

export const BonusSection = memo(function BonusSection() {
  const handleMainCTAClick = () => {
    // Analytics tracking
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'click', {
        event_category: 'CTA',
        event_label: 'Bonus Section Main Button',
        value: 5000
      });
    }
    
    // Open game or trigger download
    alert('🎮 Переход в игру! В реальном приложении здесь будет ссылка на скачивание или веб-версию игры.');
  };

  return (
    <section id="bonus" className="relative px-4 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-white mb-3">
            Забери свой бонус!
          </h2>
          <p className="text-purple-300">
            Начни игру с преимуществом
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {bonuses.map((bonus, index) => {
            const Icon = bonus.icon;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all hover:scale-105 hover:border-white/30"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${bonus.color} rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-white text-lg mb-1">{bonus.title}</h3>
                <p className="text-purple-300 text-sm">{bonus.description}</p>
              </div>
            );
          })}
        </div>

        {/* Big CTA */}
        <div className="relative bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-indigo-500/20 backdrop-blur-sm border border-white/30 rounded-3xl p-8 sm:p-12 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
          
          <div className="relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-400/30 backdrop-blur-sm border border-yellow-400/50 rounded-full mb-6">
              <span className="relative flex h-3 w-3" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-400"></span>
              </span>
              <span className="text-yellow-300 text-sm">Осталось мест: 47</span>
            </div>

            <h3 className="text-3xl sm:text-4xl text-white mb-4">
              Присоединяйся сейчас!
            </h3>
            <p className="text-purple-200 mb-8 max-w-xl mx-auto">
              Скачай игру и получи мгновенный бонус на счет. Начни свое приключение прямо сейчас!
            </p>

            <button 
              onClick={handleMainCTAClick}
              className="group relative inline-flex items-center gap-3 px-10 py-6 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-2xl shadow-2xl shadow-purple-500/50 transform hover:scale-105 active:scale-95 transition-all duration-300"
              aria-label="Играть бесплатно и получить бонус"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 rounded-2xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity pointer-events-none" aria-hidden="true" />
              <div className="relative flex items-center gap-3">
                <Gift className="w-7 h-7 text-white" aria-hidden="true" />
                <div className="text-left">
                  <div className="text-white text-sm opacity-90">Играть бесплатно</div>
                  <div className="text-white text-2xl">Получить бонус</div>
                </div>
              </div>
            </button>

            <div className="flex items-center justify-center gap-6 mt-6 text-sm text-purple-300">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                Без регистрации
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                100% бесплатно
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});