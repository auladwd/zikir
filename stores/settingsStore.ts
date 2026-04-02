import { create } from 'zustand';
import { UserSettings } from '@/lib/types';
import { getSettings, saveSettings } from '@/db';

interface SettingsState {
  settings: UserSettings;
  init: () => Promise<void>;
  toggleTheme: () => Promise<void>;
  setLanguage: (lang: 'bn' | 'en') => Promise<void>;
}

const defaultSettings: UserSettings = {
  id: 'main',
  theme: 'light',
  language: 'bn',
  dailyReminderEnabled: false,
};

export const useSettingsStore = create<SettingsState>((set, get) => ({
  settings: defaultSettings,

  init: async () => {
    const saved = await getSettings();
    if (saved) set({ settings: saved });
  },

  toggleTheme: async () => {
    const current = get().settings;
    const updated = {
      ...current,
      theme: current.theme === 'light' ? ('dark' as const) : ('light' as const),
    };
    await saveSettings(updated);
    set({ settings: updated });
  },

  setLanguage: async lang => {
    const current = get().settings;
    const updated = { ...current, language: lang };
    await saveSettings(updated);
    set({ settings: updated });
  },
}));
