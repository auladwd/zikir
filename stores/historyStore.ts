import { create } from 'zustand';
import { DailyLog } from '@/lib/types';
import { getAllLogs, getLogsByDate } from '@/db';
import { getLast7Days, getLast30Days, getTodayDate } from '@/lib/utils';

interface HistoryState {
  allLogs: DailyLog[];
  isLoading: boolean;
  loadHistory: () => Promise<void>;
  getLogsForDate: (date: string) => DailyLog[];
  getCompletionRateForDate: (date: string) => number;
  getCurrentStreak: () => number;
  getLast7DaysData: () => { date: string; completed: number; total: number }[];
}

export const useHistoryStore = create<HistoryState>((set, get) => ({
  allLogs: [],
  isLoading: false,

  loadHistory: async () => {
    set({ isLoading: true });
    const logs = await getAllLogs();
    set({ allLogs: logs, isLoading: false });
  },

  getLogsForDate: date => get().allLogs.filter(l => l.date === date),

  getCompletionRateForDate: date => {
    const logs = get().allLogs.filter(l => l.date === date);
    if (!logs.length) return 0;
    const completed = logs.filter(l => l.completed).length;
    return Math.round((completed / logs.length) * 100);
  },

  getCurrentStreak: () => {
    const { allLogs } = get();
    let streak = 0;
    const today = getTodayDate();
    let checkDate = new Date(today);

    while (true) {
      const dateStr = checkDate.toISOString().split('T')[0];
      const dayLogs = allLogs.filter(l => l.date === dateStr);
      const hasCompleted = dayLogs.some(l => l.completed);
      if (!hasCompleted) break;
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    }
    return streak;
  },

  getLast7DaysData: () => {
    const { allLogs } = get();
    return getLast7Days().map(date => {
      const dayLogs = allLogs.filter(l => l.date === date);
      return {
        date,
        completed: dayLogs.filter(l => l.completed).length,
        total: dayLogs.length,
      };
    });
  },
}));
