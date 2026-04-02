'use client';

import { useDhikrStore } from '@/stores/dhikrStore';
import { categories } from '@/lib/categories';
import CategoryCard from '@/components/CategoryCard';
import { useRouter } from 'next/navigation';
import { formatDate, getTodayDate } from '@/lib/utils';

export default function HomePage() {
  const router = useRouter();
  const { templates, todayLogs, isLoading } = useDhikrStore();

  const totalDhikr = templates.length;
  const completedDhikr = todayLogs.filter(l => l.completed).length;
  const overallPercent =
    totalDhikr > 0 ? Math.round((completedDhikr / totalDhikr) * 100) : 0;
  const today = getTodayDate();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div className="bg-linear-to-br from-indigo-600 to-indigo-800 text-white px-5 pt-12 pb-8">
        <p className="text-indigo-200 text-sm mb-1">{formatDate(today)}</p>
        <h1 className="text-2xl font-bold mb-1">السلام عليكم</h1>
        <p className="text-indigo-200 text-sm">আজকের আযকার সম্পন্ন করুন</p>

        {/* Overall Progress */}
        <div className="mt-5 bg-white/10 rounded-2xl p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">আজকের অগ্রগতি</span>
            <span className="text-sm font-bold">
              {completedDhikr}/{totalDhikr}
            </span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3">
            <div
              className="h-3 bg-white rounded-full transition-all duration-500"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
          <p className="text-right text-xs text-indigo-200 mt-1">
            {overallPercent}% সম্পন্ন
          </p>
        </div>
      </div>

      {/* Categories */}
      <div className="flex-1 px-4 py-5">
        <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4">
          আযকারের বিভাগ
        </h2>

        {isLoading ? (
          <div className="flex flex-col gap-3">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-20 bg-gray-200 rounded-xl animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {categories.map(cat => (
              <CategoryCard
                key={cat.id}
                category={cat}
                onClick={() => router.push(`/categories/${cat.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
