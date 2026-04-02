'use client';

import { categories } from '@/lib/categories';
import CategoryCard from '@/components/CategoryCard';
import { useRouter } from 'next/navigation';
import { useDhikrStore } from '@/stores/dhikrStore';

export default function CategoriesPage() {
  const router = useRouter();
  const { searchQuery, setSearchQuery } = useDhikrStore();

  return (
    <div className="flex flex-col min-h-screen">
      <div className="bg-linear-to-br from-indigo-600 to-indigo-800 text-white px-5 pt-12 pb-6">
        <h1 className="text-2xl font-bold mb-4">আযকার</h1>
        <div className="relative">
          <input
            type="text"
            placeholder="আযকার খুঁজুন..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-white/20 text-white placeholder-indigo-200 rounded-xl px-4 py-3 
              outline-none focus:bg-white/30 transition-all"
          />
          <span className="absolute right-3 top-3 text-indigo-200">🔍</span>
        </div>
      </div>

      <div className="px-4 py-5 flex flex-col gap-3">
        {categories.map(cat => (
          <CategoryCard
            key={cat.id}
            category={cat}
            onClick={() => router.push(`/categories/${cat.id}`)}
          />
        ))}
      </div>
    </div>
  );
}
