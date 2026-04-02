'use client';

import { use } from 'react';
import { useDhikrStore } from '@/stores/dhikrStore';
import { getCategoryInfo } from '@/lib/categories';
import Counter from '@/components/Counter';
import Link from 'next/link';

interface Props {
  params: Promise<{ id: string }>;
}

export default function DhikrDetailPage({ params }: Props) {
  const { id } = use(params);
  const { templates } = useDhikrStore();
  const template = templates.find(t => t.id === id);

  if (!template) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-400">লোড হচ্ছে...</p>
      </div>
    );
  }

  const cat = getCategoryInfo(template.category);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div className={`${cat.bgColor} px-5 pt-12 pb-6`}>
        <Link
          href={`/categories/${template.category}`}
          className="text-gray-500 text-sm mb-3 flex items-center gap-1"
        >
          ← ফিরে যান
        </Link>
        <div className="flex items-center gap-2 mb-1">
          <span>{cat.icon}</span>
          <span className={`text-sm font-medium ${cat.color}`}>
            {cat.labelBn}
          </span>
        </div>
        <h1 className="text-xl font-bold text-gray-800">{template.title}</h1>
      </div>

      <div className="px-4 py-5 flex flex-col gap-5">
        {/* Arabic Text */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100">
          <p className="font-arabic text-2xl text-gray-800 dark:text-gray-100 leading-loose text-right mb-3">
            {template.arabicText}
          </p>
          <p className="text-sm text-indigo-600 italic mb-2">
            {template.transliteration}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            {template.translation}
          </p>
        </div>

        {/* Benefits */}
        {template.benefits && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
            <p className="text-xs font-semibold text-amber-700 mb-1">
              ✨ ফজিলত
            </p>
            <p className="text-sm text-amber-800">{template.benefits}</p>
          </div>
        )}

        {/* Counter */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100">
          <Counter template={template} />
        </div>
      </div>
    </div>
  );
}
