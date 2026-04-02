import { CategoryInfo, DhikrCategory } from './types';

export const categories: CategoryInfo[] = [
  {
    id: 'morning',
    label: 'Morning Adhkar',
    labelBn: 'সকালের আযকার',
    icon: '🌅',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
  },
  {
    id: 'evening',
    label: 'Evening Adhkar',
    labelBn: 'সন্ধ্যার আযকার',
    icon: '🌙',
    color: 'text-indigo-700',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-200',
  },
  {
    id: 'after_fajr',
    label: 'After Fajr',
    labelBn: 'ফজরের পর',
    icon: '🕌',
    color: 'text-sky-700',
    bgColor: 'bg-sky-50',
    borderColor: 'border-sky-200',
  },
  {
    id: 'after_dhuhr',
    label: 'After Dhuhr',
    labelBn: 'যোহরের পর',
    icon: '☀️',
    color: 'text-orange-700',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
  },
  {
    id: 'after_asr',
    label: 'After Asr',
    labelBn: 'আসরের পর',
    icon: '🌤️',
    color: 'text-yellow-700',
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-200',
  },
  {
    id: 'after_maghrib',
    label: 'After Maghrib',
    labelBn: 'মাগরিবের পর',
    icon: '🌆',
    color: 'text-rose-700',
    bgColor: 'bg-rose-50',
    borderColor: 'border-rose-200',
  },
  {
    id: 'after_isha',
    label: 'After Isha',
    labelBn: 'ইশার পর',
    icon: '🌃',
    color: 'text-violet-700',
    bgColor: 'bg-violet-50',
    borderColor: 'border-violet-200',
  },
  {
    id: 'special',
    label: 'Special Daily',
    labelBn: 'বিশেষ দৈনিক',
    icon: '⭐',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
  },
];

export const getCategoryInfo = (id: DhikrCategory): CategoryInfo =>
  categories.find(c => c.id === id) ?? categories[0];
