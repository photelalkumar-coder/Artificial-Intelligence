'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { MedicalNotice } from '@/components/shared/MedicalNotice';
import { useApp } from '@/components/providers/AppProvider';

export function FeatureShell({
  badge,
  title,
  subtitle,
  mode,
  customNotice,
  children,
}: {
  badge: string;
  title: string;
  subtitle: string;
  mode?: 'live-ai' | 'demo';
  customNotice?: string;
  children: React.ReactNode;
}) {
  const { t } = useApp();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/features"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-600 hover:underline dark:text-cyan-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>{t.common.backToFeatures}</span>
      </Link>

      <div className="mt-4">
        <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
          {badge}
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
          {subtitle}
        </p>
      </div>

      <div className="mt-6">
        <MedicalNotice mode={mode} customNotice={customNotice} />
      </div>

      <div className="mt-8">{children}</div>
    </div>
  );
}
