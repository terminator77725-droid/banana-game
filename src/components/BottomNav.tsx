import { Plus, Home, BarChart3, Settings } from 'lucide-react';

interface BottomNavProps {
  onAddClick: () => void;
}

export function BottomNav({ onAddClick }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 pb-safe">
      <div className="flex items-center justify-around py-2">
        <button className="flex flex-col items-center gap-1 p-2 text-violet-600">
          <Home className="w-6 h-6" />
          <span className="text-xs">Главная</span>
        </button>

        <button className="flex flex-col items-center gap-1 p-2 text-gray-400">
          <BarChart3 className="w-6 h-6" />
          <span className="text-xs">Статистика</span>
        </button>

        <button
          onClick={onAddClick}
          className="relative -mt-6 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-full p-4 shadow-lg active:scale-95 transition-transform"
        >
          <Plus className="w-6 h-6" />
        </button>

        <button className="flex flex-col items-center gap-1 p-2 text-gray-400">
          <Settings className="w-6 h-6" />
          <span className="text-xs">Настройки</span>
        </button>

        <div className="w-14" /> {/* Spacer for visual balance */}
      </div>
    </nav>
  );
}
