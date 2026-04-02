import type { Metadata, Viewport } from 'next';
import './globals.css';
import BottomNav from '@/components/BottomNav';
import AppInitializer from '@/components/AppInitializer';

export const metadata: Metadata = {
  title: 'ধিকর ট্র্যাকার',
  description: 'দৈনিক ধিকর ও আযকার ট্র্যাক করুন',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'ধিকর ট্র্যাকার',
  },
};

export const viewport: Viewport = {
  themeColor: '#4f46e5',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body className="bg-gray-50 dark:bg-gray-900 min-h-screen antialiased">
        <AppInitializer>
          <main className="max-w-md mx-auto min-h-screen pb-20">
            {children}
          </main>
          <div className="max-w-md mx-auto">
            <BottomNav />
          </div>
        </AppInitializer>
      </body>
    </html>
  );
}
