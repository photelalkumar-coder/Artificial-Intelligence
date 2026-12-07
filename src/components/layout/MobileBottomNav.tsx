'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Activity, Bot, FileSearch, Home, Sparkles } from 'lucide-react';

const NAV_TABS = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/features', label: 'Tools', icon: Sparkles },
  { href: '/features/ai-assistant', label: 'Copilot', icon: Bot },
  { href: '/features/report-analyzer', label: 'Lab AI', icon: FileSearch },
  { href: '/dashboard', label: 'Dashboard', icon: Activity },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile App Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200/80 bg-white/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-2xl dark:border-cyan-400/15 dark:bg-navy-950/90 lg:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-5 px-1 py-1.5">
        {NAV_TABS.map((tab) => {
          const Icon = tab.icon;
          const active =
            tab.href === '/'
              ? pathname === '/'
              : tab.href === '/features'
                ? pathname === '/features'
                : pathname.startsWith(tab.href);

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold transition-colors ${
                active
                  ? 'bg-cyan-500/12 text-cyan-600 dark:text-cyan-300'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Icon className={`h-4 w-4 ${active ? 'text-cyan-500 dark:text-cyan-300' : ''}`} />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
