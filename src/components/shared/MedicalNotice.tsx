'use client';

import React from 'react';
import { AlertTriangle, Cpu, ShieldAlert } from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';

export function MedicalNotice({
  mode,
  customNotice,
}: {
  mode?: 'live-ai' | 'demo';
  customNotice?: string;
}) {
  const { t, systemStatus } = useApp();
  const effectiveMode = mode || (systemStatus.aiConfigured ? 'live-ai' : 'demo');

  return (
    <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-900 dark:border-amber-400/25 dark:bg-amber-950/30 dark:text-amber-200">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-semibold">
          <ShieldAlert className="h-4 w-4 text-amber-500" />
          <span>{t.common.notDiagnosisTitle}</span>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
            effectiveMode === 'live-ai'
              ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
              : 'bg-cyan-500/20 text-cyan-800 dark:text-cyan-300'
          }`}
        >
          <Cpu className="h-3 w-3" />
          {effectiveMode === 'live-ai' ? t.common.liveBadge : t.common.demoBadge}
        </span>
      </div>
      <p className="mt-1.5">{customNotice || t.common.notDiagnosisBody}</p>
      <p className="mt-1 flex items-center gap-1.5 font-medium text-rose-700 dark:text-rose-300">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
        <span>{t.common.emergencyNote}</span>
      </p>
    </div>
  );
}
