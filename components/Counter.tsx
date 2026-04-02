'use client';

import { useDhikrStore } from '@/stores/dhikrStore';
import { DhikrTemplate } from '@/lib/types';
import { calcProgressPercent } from '@/lib/utils';
import { getCategoryInfo } from '@/lib/categories';

interface Props {
  template: DhikrTemplate;
}

export default function Counter({ template }: Props) {
  const { getLogForDhikr, incrementCount, resetCount, markComplete } =
    useDhikrStore();
  const log = getLogForDhikr(template.id);
  const count = log?.count ?? 0;
  const completed = log?.completed ?? false;
  const percent = calcProgressPercent(count, template.targetCount);
  const cat = getCategoryInfo(template.category);

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Progress Ring */}
      <div className="relative w-44 h-44">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="8"
          />
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke={completed ? '#22c55e' : '#6366f1'}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 42}`}
            strokeDashoffset={`${2 * Math.PI * 42 * (1 - percent / 100)}`}
            className="transition-all duration-300"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-gray-800">{count}</span>
          <span className="text-sm text-gray-500">
            / {template.targetCount}
          </span>
        </div>
      </div>

      {/* Tap Button */}
      <button
        onClick={() => !completed && incrementCount(template.id)}
        disabled={completed}
        className={`w-32 h-32 rounded-full text-white text-xl font-bold shadow-lg 
          transition-all active:scale-90 select-none
          ${
            completed
              ? 'bg-green-500 cursor-default'
              : `${cat.color.replace('text', 'bg')} hover:opacity-90 active:shadow-inner`
          }`}
      >
        {completed ? '✓ সম্পন্ন' : 'তাসবিহ'}
      </button>

      {/* Controls */}
      <div className="flex gap-3 w-full">
        <button
          onClick={() => resetCount(template.id)}
          className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-medium
            hover:bg-gray-50 active:scale-95 transition-all"
        >
          রিসেট
        </button>
        <button
          onClick={() => markComplete(template.id)}
          disabled={completed}
          className={`flex-1 py-3 rounded-xl font-medium transition-all active:scale-95
            ${
              completed
                ? 'bg-green-100 text-green-600 cursor-default'
                : 'bg-green-500 text-white hover:bg-green-600'
            }`}
        >
          {completed ? '✓ সম্পন্ন' : 'সম্পন্ন করুন'}
        </button>
      </div>
    </div>
  );
}
