'use client';

import { use } from 'react';
import { useDhikrStore } from '@/stores/dhikrStore';
import { getCategoryInfo } from '@/lib/categories';
import { DhikrCategory } from '@/lib/types';
import DhikrCard from '@/components/DhikrCard';
import Link from 'next/link';

interface Props {
  params: Promise<{ category: string }>;
}

export default function CategoryPage({ params }: Props) {
  const { category } = use(params);
  const cat = getCategoryInfo(category as DhikrCategory);
  const { getTemplatesByCategory, getCategoryProgress } = useDhikrStore();
  const templates = getTemplatesByCategory(category as DhikrCategory);
  const { completed, total } = getCategoryProgress(category as DhikrCategory);

  return (
    <div className="flex flex-col min-h-screen">
      <div className={`${cat.bgColor} px-5 pt-12 pb-6`}>
        <Link
          href="/categories"
          className="text-gray-500 text-sm mb-3 flex items-center gap-1"
        >
          ← ফিরে যান
        </Link>
        <div className="flex items-center gap-3 mb-3">
          <span className="text-4xl">{cat.icon}</span>
          <div>
            <h1 className={`text-2xl font-bold ${cat.color}`}>{cat.labelBn}</h1>
            <p className="text-gray-500 text-sm">
              {completed}/{total} সম্পন্ন
            </p>
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all ${cat.color.replace('text', 'bg')}`}
            style={{
              width:
                total > 0 ? `${Math.round((completed / total) * 100)}%` : '0%',
            }}
          />
        </div>
      </div>

      <div className="px-4 py-4 flex flex-col gap-3">
        {templates.length === 0 ? (
          <p className="text-center text-gray-400 py-10">
            কোনো আযকার পাওয়া যায়নি
          </p>
        ) : (
          templates.map(t => <DhikrCard key={t.id} template={t} />)
        )}
      </div>
    </div>
  );
}
