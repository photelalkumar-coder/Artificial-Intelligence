'use client';

import React from 'react';
import { RefreshCw, WifiOff, AlertTriangle } from 'lucide-react';

export default function OfflinePage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-12 text-center">
      <div className="glass-card w-full p-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-500">
          <WifiOff className="h-7 w-7" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
          You Are Currently Offline
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Artificial Intelligence in Healthcare needs an active connection for AI analysis and live
          dashboard syncing.
        </p>

        <div className="mt-5 flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 text-left text-xs text-amber-800 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
          <span>
            If you are experiencing a medical emergency, call local emergency services immediately.
          </span>
        </div>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="btn-primary mt-6 w-full"
        >
          <RefreshCw className="h-4 w-4" />
          <span>Retry Connection</span>
        </button>
      </div>
    </div>
  );
}
