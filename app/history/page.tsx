'use client';

import { useEffect, useState } from 'react';
import { useHistoryStore } from '@/stores/historyStore';
import { useDhikrStore } from '@/stores/dhikrStore';
import { getLast7Days, getTodayDate } from '@/lib/utils';
import { getCategoryInfo } from '@/lib/categories';

export default function HistoryPage() {
  const {
    loadHistory,
    getLogsForDate,
    getCompletionRateForDate,
    getCurrentStreak,
    getLast7DaysData,
  } = useHistoryStore();
  const { templates } = useDhikrStore();
  const [activeTab, setActiveTab] = useState<'today' | 'week' | 'month'>(
    'today',
  );

  useEffect(() => {
    loadHistory();
  }, []);

  const today = getTodayDate();
  const todayLogs = getLogsForDate(today);
  const streak = getCurrentStreak();
  const weekData = getLast7DaysData();
  const todayRate = getCompletionRateForDate(today);

  return (
    <div className="flex flex-col min-h-screen">
      <div className="bg-linear-to-br from-indigo-600 to-indigo-800 text-white px-5 pt-12 pb-6">
        <h1 className="text-2xl font-bold mb-4">ইতিহাস</h1>

        {/* Streak */}
        <div className="flex gap-3">
          <div className="flex-1 bg-white/10 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">{streak}</p>
            <p className="text-xs text-indigo-200">দিনের ধারা 🔥</p>
          </div>
          <div className="flex-1 bg-white/10 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">{todayRate}%</p>
            <p className="text-xs text-indigo-200">আজকের সম্পন্ন</p>
          </div>
          <div className="flex-1 bg-white/10 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">
              {todayLogs.filter(l => l.completed).length}
            </p>
            <p className="text-xs text-indigo-200">আজ সম্পন্ন</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 bg-white dark:bg-gray-800">
        {(['today', 'week', 'month'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 text-sm font-medium transition-colors
              ${
                activeTab === tab
                  ? 'text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-400'
              }`}
          >
            {tab === 'today' ? 'আজ' : tab === 'week' ? '৭ দিন' : '৩০ দিন'}
          </button>
        ))}
      </div>

      <div className="px-4 py-4">
        {activeTab === 'today' && (
          <div className="flex flex-col gap-2">
            {todayLogs.length === 0 ? (
              <p className="text-center text-gray-400 py-10">
                আজ কোনো আযকার পাওয়া যায়নি
              </p>
            ) : (
              todayLogs.map(log => {
                const template = templates.find(t => t.id === log.dhikrId);
                const cat = getCategoryInfo(log.category);
                return (
                  <div
                    key={log.id}
                    className={`flex items-center justify-between p-3 rounded-xl border
                      ${log.completed ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'}`}
                  >
                    <div className="flex items-center gap-2">
                      <span>{cat.icon}</span>
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {template?.title ?? log.dhikrId}
                        </p>
                        <p className="text-xs text-gray-400">{cat.labelBn}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p
                        className={`text-sm font-bold ${log.completed ? 'text-green-600' : 'text-gray-600'}`}
                      >
                        {log.count}/{template?.targetCount ?? '?'}
                      </p>
                      {log.completed && (
                        <p className="text-xs text-green-500">✓ সম্পন্ন</p>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {activeTab === 'week' && (
          <div className="flex flex-col gap-3">
            <div className="flex gap-1 mb-2">
              {weekData.map(d => {
                const rate =
                  d.total > 0 ? Math.round((d.completed / d.total) * 100) : 0;
                const dayName = new Date(d.date).toLocaleDateString('bn-BD', {
                  weekday: 'short',
                });
                return (
                  <div
                    key={d.date}
                    className="flex-1 flex flex-col items-center gap-1"
                  >
                    <div className="w-full bg-gray-100 rounded-lg overflow-hidden h-16 flex items-end">
                      <div
                        className="w-full bg-indigo-500 rounded-lg transition-all"
                        style={{ height: `${rate}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500">{dayName}</span>
                    <span className="text-xs font-medium text-indigo-600">
                      {rate}%
                    </span>
                  </div>
                );
              })}
            </div>

            {weekData.map(d => (
              <div
                key={d.date}
                className="flex items-center justify-between p-3 bg-white rounded-xl border border-gray-200"
              >
                <p className="text-sm text-gray-700">
                  {new Date(d.date).toLocaleDateString('bn-BD', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-gray-100 rounded-full h-2">
                    <div
                      className="h-2 bg-indigo-500 rounded-full"
                      style={{
                        width:
                          d.total > 0
                            ? `${Math.round((d.completed / d.total) * 100)}%`
                            : '0%',
                      }}
                    />
                  </div>
                  <span className="text-xs text-gray-500">
                    {d.completed}/{d.total}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'month' && (
          <p className="text-center text-gray-400 py-10">
            আরও ডেটা সংগ্রহ হলে এখানে দেখাবে
          </p>
        )}
      </div>
    </div>
  );
}
