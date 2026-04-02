'use client';

import { useSettingsStore } from '@/stores/settingsStore';
import { useDhikrStore } from '@/stores/dhikrStore';

export default function SettingsPage() {
  const { settings, toggleTheme, setLanguage } = useSettingsStore();
  const { resetDailyProgress } = useDhikrStore();

  const handleReset = async () => {
    if (confirm('আজকের সব অগ্রগতি রিসেট করবেন?')) {
      await resetDailyProgress();
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <div className="bg-linear-to-br from-indigo-600 to-indigo-800 text-white px-5 pt-12 pb-6">
        <h1 className="text-2xl font-bold">সেটিংস</h1>
      </div>

      <div className="px-4 py-5 flex flex-col gap-4">
        {/* Theme */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100">
          <h2 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wide">
            থিম
          </h2>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">
                {settings.theme === 'dark' ? '🌙' : '☀️'}
              </span>
              <div>
                <p className="font-medium text-gray-800 dark:text-gray-100">
                  {settings.theme === 'dark' ? 'ডার্ক মোড' : 'লাইট মোড'}
                </p>
                <p className="text-xs text-gray-400">থিম পরিবর্তন করুন</p>
              </div>
            </div>
            <button
              onClick={toggleTheme}
              className={`relative w-12 h-6 rounded-full transition-colors
                ${settings.theme === 'dark' ? 'bg-indigo-600' : 'bg-gray-300'}`}
            >
              <span
                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform
                  ${settings.theme === 'dark' ? 'translate-x-6' : 'translate-x-0.5'}`}
              />
            </button>
          </div>
        </div>

        {/* Language */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100">
          <h2 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wide">
            ভাষা
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => setLanguage('bn')}
              className={`flex-1 py-2.5 rounded-xl font-medium transition-all
                ${
                  settings.language === 'bn'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}
            >
              বাংলা
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`flex-1 py-2.5 rounded-xl font-medium transition-all
                ${
                  settings.language === 'en'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}
            >
              English
            </button>
          </div>
        </div>

        {/* Daily Reset */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100">
          <h2 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wide">
            ডেটা
          </h2>
          <button
            onClick={handleReset}
            className="w-full py-3 rounded-xl bg-red-50 text-red-600 font-medium 
              border border-red-200 hover:bg-red-100 active:scale-95 transition-all"
          >
            আজকের অগ্রগতি রিসেট করুন
          </button>
        </div>

        {/* About */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100">
          <h2 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wide">
            সম্পর্কে
          </h2>
          <div className="text-center py-2">
            <p className="text-3xl mb-2">📿</p>
            <p className="font-bold text-gray-800 dark:text-gray-100">
              ধিকর ট্র্যাকার
            </p>
            <p className="text-sm text-gray-400 mt-1">সংস্করণ ১.০.০</p>
            <p className="text-xs text-gray-400 mt-2">
              দৈনিক আযকার ও ধিকর ট্র্যাক করার জন্য তৈরি
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
