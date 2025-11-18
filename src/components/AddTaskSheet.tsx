import { useState } from 'react';
import { X, Briefcase, User, Heart } from 'lucide-react';

interface AddTaskSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (title: string, category: 'work' | 'personal' | 'health') => void;
}

const categories = [
  { id: 'work' as const, label: 'Работа', icon: Briefcase, color: 'bg-blue-100 text-blue-600' },
  { id: 'personal' as const, label: 'Личное', icon: User, color: 'bg-amber-100 text-amber-600' },
  { id: 'health' as const, label: 'Здоровье', icon: Heart, color: 'bg-rose-100 text-rose-600' },
];

export function AddTaskSheet({ isOpen, onClose, onAdd }: AddTaskSheetProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'work' | 'personal' | 'health'>('personal');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title.trim(), category);
      setTitle('');
      setCategory('personal');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 animate-in slide-in-from-bottom duration-300">
        <div className="flex items-center justify-between mb-6">
          <h2>Новая задача</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="task-title" className="block text-sm text-gray-600 mb-2">
              Название задачи
            </label>
            <input
              id="task-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Введите задачу..."
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
              autoFocus
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm text-gray-600 mb-3">
              Категория
            </label>
            <div className="grid grid-cols-3 gap-3">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      category === cat.id
                        ? 'border-violet-500 bg-violet-50'
                        : 'border-gray-200 bg-white'
                    }`}
                  >
                    <div className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center mb-2 ${cat.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-xs text-center text-gray-700">{cat.label}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={!title.trim()}
            className="w-full py-4 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed active:scale-98 transition-transform"
          >
            Добавить задачу
          </button>
        </form>
      </div>
    </div>
  );
}
