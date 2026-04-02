'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', icon: '🏠', label: 'হোম' },
  { href: '/categories', icon: '📿', label: 'আযকার' },
  { href: '/history', icon: '📊', label: 'ইতিহাস' },
  { href: '/settings', icon: '⚙️', label: 'সেটিংস' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 
      safe-area-pb max-w-md mx-auto"
    >
      <div className="flex">
        {navItems.map(item => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 flex flex-col items-center py-3 gap-0.5 transition-colors
                ${isActive ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
