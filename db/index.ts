import { openDB, DBSchema, IDBPDatabase } from 'idb';
import {
  DailyLog,
  DhikrTemplate,
  UserSettings,
  StreakStats,
} from '@/lib/types';

interface DhikrDB extends DBSchema {
  dhikr_templates: {
    key: string;
    value: DhikrTemplate;
    indexes: { by_category: string };
  };
  daily_logs: {
    key: string;
    value: DailyLog;
    indexes: { by_date: string; by_dhikr_date: [string, string] };
  };
  user_settings: {
    key: string;
    value: UserSettings;
  };
  streak_stats: {
    key: string;
    value: StreakStats;
  };
}

let dbPromise: Promise<IDBPDatabase<DhikrDB>> | null = null;

export function getDB() {
  if (!dbPromise) {
    dbPromise = openDB<DhikrDB>('dhikr-tracker-db', 1, {
      upgrade(db) {
        const templateStore = db.createObjectStore('dhikr_templates', {
          keyPath: 'id',
        });
        templateStore.createIndex('by_category', 'category');

        const logStore = db.createObjectStore('daily_logs', { keyPath: 'id' });
        logStore.createIndex('by_date', 'date');
        logStore.createIndex('by_dhikr_date', ['dhikrId', 'date']);

        db.createObjectStore('user_settings', { keyPath: 'id' });
        db.createObjectStore('streak_stats', { keyPath: 'id' });
      },
    });
  }
  return dbPromise;
}

export async function seedTemplates(templates: DhikrTemplate[]) {
  const db = await getDB();
  const tx = db.transaction('dhikr_templates', 'readwrite');
  for (const t of templates) {
    const existing = await tx.store.get(t.id);
    if (!existing) await tx.store.put(t);
  }
  await tx.done;
}

export async function getAllTemplates(): Promise<DhikrTemplate[]> {
  const db = await getDB();
  return db.getAll('dhikr_templates');
}

export async function getTemplatesByCategory(
  category: string,
): Promise<DhikrTemplate[]> {
  const db = await getDB();
  return db.getAllFromIndex('dhikr_templates', 'by_category', category);
}

export async function getDailyLog(
  dhikrId: string,
  date: string,
): Promise<DailyLog | undefined> {
  const db = await getDB();
  return db.getFromIndex('daily_logs', 'by_dhikr_date', [dhikrId, date]);
}

export async function upsertDailyLog(log: DailyLog): Promise<void> {
  const db = await getDB();
  await db.put('daily_logs', log);
}

export async function getLogsByDate(date: string): Promise<DailyLog[]> {
  const db = await getDB();
  return db.getAllFromIndex('daily_logs', 'by_date', date);
}

export async function getAllLogs(): Promise<DailyLog[]> {
  const db = await getDB();
  return db.getAll('daily_logs');
}

export async function getSettings(): Promise<UserSettings | undefined> {
  const db = await getDB();
  return db.get('user_settings', 'main');
}

export async function saveSettings(settings: UserSettings): Promise<void> {
  const db = await getDB();
  await db.put('user_settings', { ...settings, id: 'main' });
}

export async function getStreak(): Promise<StreakStats | undefined> {
  const db = await getDB();
  return db.get('streak_stats', 'main');
}

export async function saveStreak(stats: StreakStats): Promise<void> {
  const db = await getDB();
  await db.put('streak_stats', { ...stats, id: 'main' });
}
