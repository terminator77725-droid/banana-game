import { Trash2, Briefcase, User, Heart } from 'lucide-react';
import { Task } from '../App';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const categoryConfig = {
  work: { icon: Briefcase, color: 'bg-blue-100 text-blue-600', label: 'Работа' },
  personal: { icon: User, color: 'bg-amber-100 text-amber-600', label: 'Личное' },
  health: { icon: Heart, color: 'bg-rose-100 text-rose-600', label: 'Здоровье' },
};

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const config = categoryConfig[task.category];
  const Icon = config.icon;

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 active:scale-98 transition-transform">
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(task.id)}
          className="mt-0.5 flex-shrink-0"
        >
          <div
            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
              task.completed
                ? 'bg-violet-600 border-violet-600'
                : 'border-gray-300 hover:border-violet-400'
            }`}
          >
            {task.completed && (
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
        </button>

        <div className="flex-1 min-w-0">
          <p
            className={`transition-all ${
              task.completed
                ? 'line-through text-gray-400'
                : 'text-gray-900'
            }`}
          >
            {task.title}
          </p>
          <div className="flex items-center gap-2 mt-2">
            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full ${config.color}`}>
              <Icon className="w-3.5 h-3.5" />
              <span className="text-xs">{config.label}</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => onDelete(task.id)}
          className="flex-shrink-0 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
