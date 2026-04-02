'use client';

import { CategoryInfo } from '@/lib/types';
import { useDhikrStore } from '@/stores/dhikrStore';

interface Props {
  category: CategoryInfo;
  onClick: () => void;
}

export default function CategoryCard({ category, onClick }: Props) {
  const { getCategoryProgress } = useDhikrStore();
  const { completed, total } = getCategoryProgress(category.id);
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <button
      onClick={onClick}
      className={`w-full p-4 rounded-xl border-2 ${category.borderColor} ${category.bgColor} 
        hover:shadow-md transition-all active:scale-95 text-left`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{category.icon}</span>
          <h3 className={`font-semibold ${category.color}`}>
            {category.labelBn}
          </h3>
        </div>
        <span className={`text-sm font-medium ${category.color}`}>
          {completed}/{total}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all ${category.color.replace('text', 'bg')}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </button>
  );
}
