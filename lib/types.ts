export type DhikrCategory =
  | 'morning'
  | 'evening'
  | 'after_fajr'
  | 'after_dhuhr'
  | 'after_asr'
  | 'after_maghrib'
  | 'after_isha'
  | 'special';

export interface DhikrTemplate {
  id: string;
  title: string;
  category: DhikrCategory;
  arabicText: string;
  transliteration: string;
  translation: string;
  benefits?: string;
  targetCount: number;
}

export interface DailyLog {
  id: string;
  dhikrId: string;
  date: string; // YYYY-MM-DD
  count: number;
  completed: boolean;
  category: DhikrCategory;
}

export interface UserSettings {
  id: string;
  theme: 'light' | 'dark';
  language: 'bn' | 'en';
  dailyReminderEnabled: boolean;
}

export interface StreakStats {
  id: string;
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string;
  totalDaysCompleted: number;
}

export interface CategoryInfo {
  id: DhikrCategory;
  label: string;
  labelBn: string;
  icon: string;
  color: string;
  bgColor: string;
  borderColor: string;
}
