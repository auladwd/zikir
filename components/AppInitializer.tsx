'use client';

import { useEffect } from 'react';
import { useDhikrStore } from '@/stores/dhikrStore';
import { useSettingsStore } from '@/stores/settingsStore';
import { usePWA } from '@/hooks/usePWA';

export default function AppInitializer({
  children,
}: {
  children: React.ReactNode;
}) {
  const initDhikr = useDhikrStore(s => s.init);
  const initSettings = useSettingsStore(s => s.init);
  const theme = useSettingsStore(s => s.settings.theme);

  usePWA();

  useEffect(() => {
    initDhikr();
    initSettings();
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return <>{children}</>;
}
