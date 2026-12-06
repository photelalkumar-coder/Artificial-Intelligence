'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BookmarkCheck, BookmarkPlus } from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';
import type { AssessmentStatus, AssessmentType } from '@/types/health';

export function SaveToDashboardButton({
  type,
  title,
  summary,
  riskLabel,
  status,
  mode,
  details,
}: {
  type: AssessmentType;
  title: string;
  summary: string;
  riskLabel: string;
  status: AssessmentStatus;
  mode: 'live-ai' | 'demo';
  details: Record<string, unknown>;
}) {
  const { user, t } = useApp();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  if (!user) {
    return (
      <Link href="/login" className="btn-secondary text-xs">
        <BookmarkPlus className="h-4 w-4 text-cyan-500" />
        <span>Sign in to save to Dashboard</span>
      </Link>
    );
  }

  const handleSave = async () => {
    setSaving(true);
    setError('');
    try {
      const res = await fetch('/api/assessments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, title, summary, riskLabel, status, mode, details }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || 'Could not save.');
      } else {
        setSaved(true);
      }
    } catch {
      setError('Network error saving assessment.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col items-start gap-1.5">
      <button
        type="button"
        onClick={handleSave}
        disabled={saving || saved}
        className={saved ? 'btn-secondary !border-emerald-500/40 !text-emerald-600 dark:!text-emerald-300' : 'btn-secondary'}
      >
        {saved ? <BookmarkCheck className="h-4 w-4" /> : <BookmarkPlus className="h-4 w-4 text-cyan-500" />}
        <span>{saved ? t.common.savedSuccess : saving ? 'Saving...' : t.common.saveToDashboard}</span>
      </button>
      {error && <span className="text-xs text-rose-500">{error}</span>}
    </div>
  );
}
