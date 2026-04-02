import { create } from 'zustand';
import { DhikrTemplate, DailyLog, DhikrCategory } from '@/lib/types';
import { getTodayDate } from '@/lib/utils';
import {
  getAllTemplates,
  getLogsByDate,
  getDailyLog,
  upsertDailyLog,
  seedTemplates,
} from '@/db';
import { dhikrTemplates } from '@/data/dhikr-data';

interface DhikrState {
  templates: DhikrTemplate[];
  todayLogs: DailyLog[];
  selectedCategory: DhikrCategory | null;
  isLoading: boolean;
  searchQuery: string;

  init: () => Promise<void>;
  setSelectedCategory: (cat: DhikrCategory | null) => void;
  setSearchQuery: (q: string) => void;
  incrementCount: (dhikrId: string) => Promise<void>;
  resetCount: (dhikrId: string) => Promise<void>;
  markComplete: (dhikrId: string) => Promise<void>;
  resetDailyProgress: () => Promise<void>;
  getLogForDhikr: (dhikrId: string) => DailyLog | undefined;
  getTemplatesByCategory: (cat: DhikrCategory) => DhikrTemplate[];
  getCategoryProgress: (cat: DhikrCategory) => {
    completed: number;
    total: number;
  };
}

export const useDhikrStore = create<DhikrState>((set, get) => ({
  templates: [],
  todayLogs: [],
  selectedCategory: null,
  isLoading: false,
  searchQuery: '',

  init: async () => {
    set({ isLoading: true });
    await seedTemplates(dhikrTemplates);
    const templates = await getAllTemplates();
    const todayLogs = await getLogsByDate(getTodayDate());
    set({ templates, todayLogs, isLoading: false });
  },

  setSelectedCategory: cat => set({ selectedCategory: cat }),
  setSearchQuery: q => set({ searchQuery: q }),

  getLogForDhikr: dhikrId => {
    return get().todayLogs.find(l => l.dhikrId === dhikrId);
  },

  getTemplatesByCategory: cat => {
    const { templates, searchQuery } = get();
    return templates
      .filter(t => t.category === cat)
      .filter(
        t =>
          !searchQuery ||
          t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.transliteration.toLowerCase().includes(searchQuery.toLowerCase()),
      );
  },

  getCategoryProgress: cat => {
    const { templates, todayLogs } = get();
    const catTemplates = templates.filter(t => t.category === cat);
    const completed = catTemplates.filter(t => {
      const log = todayLogs.find(l => l.dhikrId === t.id);
      return log?.completed;
    }).length;
    return { completed, total: catTemplates.length };
  },

  incrementCount: async dhikrId => {
    const today = getTodayDate();
    const template = get().templates.find(t => t.id === dhikrId);
    if (!template) return;

    const existing = await getDailyLog(dhikrId, today);
    const newCount = (existing?.count ?? 0) + 1;
    const completed = newCount >= template.targetCount;

    const log: DailyLog = {
      id: existing?.id ?? `${dhikrId}_${today}`,
      dhikrId,
      date: today,
      count: newCount,
      completed,
      category: template.category,
    };

    await upsertDailyLog(log);
    set(state => ({
      todayLogs: [...state.todayLogs.filter(l => l.dhikrId !== dhikrId), log],
    }));
  },

  resetCount: async dhikrId => {
    const today = getTodayDate();
    const template = get().templates.find(t => t.id === dhikrId);
    if (!template) return;

    const log: DailyLog = {
      id: `${dhikrId}_${today}`,
      dhikrId,
      date: today,
      count: 0,
      completed: false,
      category: template.category,
    };

    await upsertDailyLog(log);
    set(state => ({
      todayLogs: [...state.todayLogs.filter(l => l.dhikrId !== dhikrId), log],
    }));
  },

  markComplete: async dhikrId => {
    const today = getTodayDate();
    const template = get().templates.find(t => t.id === dhikrId);
    if (!template) return;

    const existing = await getDailyLog(dhikrId, today);
    const log: DailyLog = {
      id: existing?.id ?? `${dhikrId}_${today}`,
      dhikrId,
      date: today,
      count: template.targetCount,
      completed: true,
      category: template.category,
    };

    await upsertDailyLog(log);
    set(state => ({
      todayLogs: [...state.todayLogs.filter(l => l.dhikrId !== dhikrId), log],
    }));
  },

  resetDailyProgress: async () => {
    const today = getTodayDate();
    const { templates } = get();
    const resetLogs: DailyLog[] = templates.map(t => ({
      id: `${t.id}_${today}`,
      dhikrId: t.id,
      date: today,
      count: 0,
      completed: false,
      category: t.category,
    }));
    for (const log of resetLogs) await upsertDailyLog(log);
    set({ todayLogs: resetLogs });
  },
}));
