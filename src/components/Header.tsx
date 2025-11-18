import { CheckCircle2 } from 'lucide-react';

interface HeaderProps {
  stats: {
    total: number;
    completed: number;
    active: number;
  };
}

export function Header({ stats }: HeaderProps) {
  const progress = stats.total > 0 ? (stats.completed / stats.total) * 100 : 0;

  return (
    <header className="bg-gradient-to-r from-violet-600 to-purple-600 text-white px-4 pt-8 pb-6 rounded-b-3xl shadow-lg">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <div>
          <h1>Мои задачи</h1>
          <p className="text-violet-100 text-sm">
            {new Date().toLocaleDateString('ru-RU', { 
              weekday: 'long', 
              day: 'numeric', 
              month: 'long' 
            })}
          </p>
        </div>
      </div>

      <div className="mt-6">
        <div className="flex justify-between mb-2">
          <span className="text-sm text-violet-100">Прогресс дня</span>
          <span className="text-sm">{stats.completed} из {stats.total}</span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden backdrop-blur-sm">
          <div
            className="bg-white h-full rounded-full transition-all duration-500 shadow-lg"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </header>
  );
}
