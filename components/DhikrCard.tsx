'use client';

import { DhikrTemplate } from '@/lib/types';
import { useDhikrStore } from '@/stores/dhikrStore';
import { calcProgressPercent } from '@/lib/utils';
import { getCategoryInfo } from '@/lib/categories';
import Link from 'next/link';

interface Props {
  template: DhikrTemplate;
}

export default function DhikrCard({ template }: Props) {
  const { getLogForDhikr } = useDhikrStore();
  const log = getLogForDhikr(template.id);
  const count = log?.count ?? 0;
  const completed = log?.completed ?? false;
  const percent = calcProgressPercent(count, template.targetCount);
  const cat = getCategoryInfo(template.category);

  return (
    <Link href={`/dhikr/${template.id}`}>
      <div
        className={`p-4 rounded-xl border ${completed ? 'border-green-300 bg-green-50' : 'border-gray-200 bg-white'} 
          shadow-sm hover:shadow-md transition-all active:scale-95`}
      >
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex-1 min-w-0">
            <p className="font-medium text-gray-800 text-sm truncate">
              {template.title}
            </p>
            <p className="text-xs text-gray-500 mt-0.5 truncate">
              {template.transliteration}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1 shrink-0">
            {completed ? (
              <span className="text-green-600 text-lg">✓</span>
            ) : (
              <span className={`text-xs font-semibold ${cat.color}`}>
                {count}/{template.targetCount}
              </span>
            )}
          </div>
        </div>

        <p className="text-right text-lg font-arabic text-gray-700 leading-relaxed mb-2 line-clamp-2">
          {template.arabicText}
        </p>

        <div className="w-full bg-gray-100 rounded-full h-1.5">
          <div
            className={`h-1.5 rounded-full transition-all ${completed ? 'bg-green-500' : cat.color.replace('text', 'bg')}`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </Link>
  );
}
