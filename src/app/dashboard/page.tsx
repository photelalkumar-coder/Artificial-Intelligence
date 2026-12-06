'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Activity,
  CheckCircle2,
  Clock,
  Edit3,
  HeartPulse,
  Loader2,
  Lock,
  PlusCircle,
  ShieldCheck,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '@/components/providers/AppProvider';
import type { DashboardPayload } from '@/types/health';

export default function DashboardPage() {
  const { user, authLoading, refreshSession } = useApp();
  const [data, setData] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [demoLoading, setDemoLoading] = useState(false);

  // Edit profile state
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileName, setProfileName] = useState('');
  const [profileAge, setProfileAge] = useState('');
  const [profileCity, setProfileCity] = useState('');
  const [profileBlood, setProfileBlood] = useState('');

  // Quick log vitals state
  const [sys, setSys] = useState('120');
  const [dia, setDia] = useState('78');
  const [hr, setHr] = useState('70');
  const [glucose, setGlucose] = useState('94');
  const [vitalSaving, setVitalSaving] = useState(false);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/dashboard', { cache: 'no-store' });
      if (res.ok) {
        const json = (await res.json()) as DashboardPayload;
        setData(json);
        setProfileName(json.user.name);
        setProfileAge(json.user.age ? String(json.user.age) : '');
        setProfileCity(json.user.city || '');
        setProfileBlood(json.user.bloodGroup || '');
      } else {
        setData(null);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authLoading && user) {
      loadDashboard();
    } else if (!authLoading && !user) {
      setLoading(false);
      setData(null);
    }
  }, [authLoading, user, loadDashboard]);

  const signInDemo = async () => {
    setDemoLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ demo: true }),
      });
      if (res.ok) {
        await refreshSession();
      }
    } finally {
      setDemoLoading(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/dashboard', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: profileName,
        age: profileAge ? Number(profileAge) : undefined,
        city: profileCity,
        bloodGroup: profileBlood,
      }),
    });
    if (res.ok) {
      setEditingProfile(false);
      await refreshSession();
      await loadDashboard();
    }
  };

  const handleLogVitals = async (e: React.FormEvent) => {
    e.preventDefault();
    setVitalSaving(true);
    try {
      const res = await fetch('/api/dashboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systolic: Number(sys),
          diastolic: Number(dia),
          heartRate: Number(hr),
          glucoseMgDl: Number(glucose),
        }),
      });
      if (res.ok) {
        await loadDashboard();
      }
    } finally {
      setVitalSaving(false);
    }
  };

  const handleDeleteAssessment = async (id: string) => {
    const res = await fetch(`/api/assessments?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      await loadDashboard();
    }
  };

  if (authLoading || loading) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-6xl items-center justify-center px-4">
        <div className="flex flex-col items-center gap-3 text-slate-400">
          <Loader2 className="h-8 w-8 animate-spin text-cyan-500" />
          <p className="text-sm font-medium">Loading your health dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user || !data) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-xl items-center px-4 py-14">
        <div className="glass-card w-full p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600 text-white">
            <Lock className="h-7 w-7" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
            Secure Personal Health Dashboard
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Sign in to view your illustrative health score, interactive vitals charts, saved AI
            assessments, and personalized recommendations.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={signInDemo}
              disabled={demoLoading}
              className="btn-primary w-full"
            >
              <Sparkles className="h-4 w-4" />
              <span>{demoLoading ? 'Opening Demo Account...' : 'One-Click Demo Patient Sign-In'}</span>
            </button>
            <div className="flex gap-3">
              <Link href="/login" className="btn-secondary flex-1">
                Sign In
              </Link>
              <Link href="/register" className="btn-secondary flex-1">
                Create Account
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const latestVital = data.vitalsHistory[data.vitalsHistory.length - 1];
  const score = data.illustrativeHealthScore;
  const circumference = 2 * Math.PI * 44;
  const strokeOffset = circumference - (score / 100) * circumference;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            Personal Wellness Hub
          </span>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-slate-900 dark:text-white">
            Welcome, {data.user.name}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-semibold text-cyan-700 dark:text-cyan-300">
            AI Mode: {data.systemStatus.aiConfigured ? data.systemStatus.aiProvider.toUpperCase() : 'Demo Mode'}
          </span>
          <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-semibold text-violet-700 dark:text-violet-300">
            Auth: {data.systemStatus.authProvider}
          </span>
        </div>
      </div>

      {/* Top Grid: Profile + Illustrative Health Score + KPIs */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* User Profile Card */}
        <div className="glass-card p-6 lg:col-span-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600 text-white">
                <User className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {data.user.name}
                </h2>
                <p className="text-xs text-slate-500">{data.user.email}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setEditingProfile((v) => !v)}
              aria-label="Edit user profile"
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-navy-800"
            >
              <Edit3 className="h-4 w-4" />
            </button>
          </div>

          {editingProfile ? (
            <form onSubmit={handleSaveProfile} className="mt-4 space-y-2.5 text-xs">
              <input
                type="text"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                placeholder="Full Name"
                className="input-field !py-1.5"
              />
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="number"
                  value={profileAge}
                  onChange={(e) => setProfileAge(e.target.value)}
                  placeholder="Age"
                  className="input-field !py-1.5"
                />
                <input
                  type="text"
                  value={profileBlood}
                  onChange={(e) => setProfileBlood(e.target.value)}
                  placeholder="Blood"
                  className="input-field !py-1.5"
                />
                <input
                  type="text"
                  value={profileCity}
                  onChange={(e) => setProfileCity(e.target.value)}
                  placeholder="City"
                  className="input-field !py-1.5"
                />
              </div>
              <button type="submit" className="btn-primary w-full !py-2 text-xs">
                Save Profile
              </button>
            </form>
          ) : (
            <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-slate-200/80 bg-white/50 p-3 text-center text-xs dark:border-slate-800 dark:bg-navy-900/50">
              <div>
                <p className="text-slate-400">Age</p>
                <p className="mt-0.5 font-semibold text-slate-900 dark:text-white">
                  {data.user.age || '—'}
                </p>
              </div>
              <div>
                <p className="text-slate-400">Blood</p>
                <p className="mt-0.5 font-semibold text-slate-900 dark:text-white">
                  {data.user.bloodGroup || '—'}
                </p>
              </div>
              <div>
                <p className="text-slate-400">City</p>
                <p className="mt-0.5 font-semibold text-slate-900 dark:text-white truncate">
                  {data.user.city || '—'}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Illustrative Health Score */}
        <div className="glass-card flex items-center gap-6 p-6 lg:col-span-4">
          <div className="relative h-28 w-28 shrink-0">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle
                cx="50"
                cy="50"
                r="44"
                stroke="rgba(148,163,184,0.2)"
                strokeWidth="8"
                fill="none"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="44"
                stroke="url(#scoreGrad)"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: strokeOffset }}
                transition={{ duration: 0.9 }}
              />
              <defs>
                <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06B6D4" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                {score}
              </span>
              <span className="text-[10px] text-slate-400">/ 100</span>
            </div>
          </div>

          <div>
            <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">
              Illustrative Indicator Only
            </span>
            <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
              Health Wellness Score
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Reflects logged demo vitals &amp; check-ins. Not a clinical diagnostic score.
            </p>
          </div>
        </div>

        {/* Health Overview KPIs */}
        <div className="glass-card grid grid-cols-2 gap-3 p-5 lg:col-span-4">
          <div className="rounded-xl bg-white/60 p-3.5 dark:bg-navy-900/60">
            <p className="text-[11px] text-slate-500">Latest BP</p>
            <p className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
              {latestVital ? `${latestVital.systolic}/${latestVital.diastolic}` : '120/78'}
            </p>
            <p className="text-[10px] text-cyan-500">mmHg</p>
          </div>
          <div className="rounded-xl bg-white/60 p-3.5 dark:bg-navy-900/60">
            <p className="text-[11px] text-slate-500">Heart Rate</p>
            <p className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
              {latestVital ? latestVital.heartRate : 70}
            </p>
            <p className="text-[10px] text-emerald-500">bpm resting</p>
          </div>
          <div className="rounded-xl bg-white/60 p-3.5 dark:bg-navy-900/60">
            <p className="text-[11px] text-slate-500">Fasting Glucose</p>
            <p className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
              {latestVital ? latestVital.glucoseMgDl : 94}
            </p>
            <p className="text-[10px] text-violet-400">mg/dL</p>
          </div>
          <div className="rounded-xl bg-white/60 p-3.5 dark:bg-navy-900/60">
            <p className="text-[11px] text-slate-500">Assessments</p>
            <p className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
              {data.assessments.length}
            </p>
            <p className="text-[10px] text-slate-400">saved records</p>
          </div>
        </div>
      </div>

      {/* Interactive Charts + Log Vitals */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="glass-card p-6 lg:col-span-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Blood Pressure &amp; Illustrative Wellness Trend
              </h2>
              <p className="text-xs text-slate-500">Interactive weekly vitals history</p>
            </div>
            <Activity className="h-5 w-5 text-cyan-500" />
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.vitalsHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94A3B8' }} />
                <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0B1730',
                    borderColor: 'rgba(34,211,238,0.25)',
                    borderRadius: '12px',
                    color: '#F8FAFC',
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="systolic"
                  name="Systolic (mmHg)"
                  stroke="#06B6D4"
                  fill="rgba(6,182,212,0.18)"
                  strokeWidth={2.5}
                />
                <Area
                  type="monotone"
                  dataKey="diastolic"
                  name="Diastolic (mmHg)"
                  stroke="#8B5CF6"
                  fill="rgba(139,92,246,0.16)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="wellnessScore"
                  name="Illustrative Score"
                  stroke="#10B981"
                  fill="rgba(16,185,129,0.12)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Log Vitals */}
        <form onSubmit={handleLogVitals} className="glass-card flex flex-col justify-between p-6 lg:col-span-4">
          <div>
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
              <PlusCircle className="h-5 w-5 text-cyan-500" />
              <span>Log New Vitals</span>
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Add a reading to update your dashboard charts and illustrative indicator.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="dash-sys" className="mb-1 block text-xs font-semibold">
                  Systolic
                </label>
                <input
                  id="dash-sys"
                  type="number"
                  min={60}
                  max={260}
                  value={sys}
                  onChange={(e) => setSys(e.target.value)}
                  className="input-field"
                />
              </div>
              <div>
                <label htmlFor="dash-dia" className="mb-1 block text-xs font-semibold">
                  Diastolic
                </label>
                <input
                  id="dash-dia"
                  type="number"
                  min={40}
                  max={160}
                  value={dia}
                  onChange={(e) => setDia(e.target.value)}
                  className="input-field"
                />
              </div>
              <div>
                <label htmlFor="dash-hr" className="mb-1 block text-xs font-semibold">
                  Heart Rate
                </label>
                <input
                  id="dash-hr"
                  type="number"
                  min={35}
                  max={220}
                  value={hr}
                  onChange={(e) => setHr(e.target.value)}
                  className="input-field"
                />
              </div>
              <div>
                <label htmlFor="dash-glu" className="mb-1 block text-xs font-semibold">
                  Glucose (mg/dL)
                </label>
                <input
                  id="dash-glu"
                  type="number"
                  min={40}
                  max={500}
                  value={glucose}
                  onChange={(e) => setGlucose(e.target.value)}
                  className="input-field"
                />
              </div>
            </div>
          </div>

          <button type="submit" disabled={vitalSaving} className="btn-primary mt-5 w-full">
            {vitalSaving ? 'Saving Vitals...' : 'Log Vitals Entry'}
          </button>
        </form>
      </div>

      {/* Second Chart + Recommendations */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="glass-card p-6 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Heart Rate &amp; Glucose Comparison
            </h2>
            <HeartPulse className="h-5 w-5 text-rose-500" />
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.vitalsHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94A3B8' }} />
                <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0B1730',
                    borderColor: 'rgba(34,211,238,0.25)',
                    borderRadius: '12px',
                    color: '#F8FAFC',
                  }}
                />
                <Legend />
                <Bar dataKey="heartRate" name="Heart Rate (bpm)" fill="#22D3EE" radius={[6, 6, 0, 0]} />
                <Bar dataKey="glucoseMgDl" name="Glucose (mg/dL)" fill="#A78BFA" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Educational Health Recommendations
            </h2>
            <ShieldCheck className="h-5 w-5 text-emerald-500" />
          </div>
          <div className="space-y-3">
            {data.recommendations.map((rec) => (
              <div
                key={rec.id}
                className="rounded-xl border border-slate-200/80 bg-white/60 p-4 dark:border-slate-800 dark:bg-navy-900/60"
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    {rec.title}
                  </span>
                  <span className="rounded-full bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-cyan-600 dark:text-cyan-300">
                    {rec.priority}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {rec.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Assessments & Activity Timeline */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="glass-card p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Recent Health Assessments &amp; History
            </h2>
            <Link href="/features" className="text-xs font-semibold text-cyan-500 hover:underline">
              + New Assessment
            </Link>
          </div>

          {data.assessments.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">
              No saved assessments yet. Launch any AI feature and click Save to Dashboard.
            </p>
          ) : (
            <div className="space-y-3">
              {data.assessments.map((a) => (
                <div
                  key={a.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-slate-200/80 bg-white/60 p-4 dark:border-slate-800 dark:bg-navy-900/60"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {a.title}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          a.status === 'elevated'
                            ? 'bg-rose-500/15 text-rose-500'
                            : a.status === 'moderate'
                              ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                              : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                        }`}
                      >
                        {a.riskLabel}
                      </span>
                      <span className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[10px] uppercase text-slate-600 dark:bg-navy-800 dark:text-slate-300">
                        {a.mode}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{a.summary}</p>
                    <p className="mt-1.5 text-[10px] text-slate-400">
                      {new Date(a.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDeleteAssessment(a.id)}
                    aria-label={`Delete ${a.title}`}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/10 hover:text-rose-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Activity Timeline */}
        <div className="glass-card p-6 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Activity Timeline
            </h2>
            <Clock className="h-5 w-5 text-violet-400" />
          </div>
          <div className="space-y-4 border-l border-cyan-500/30 pl-4">
            {data.timeline.map((ev) => (
              <div key={ev.id} className="relative">
                <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-cyan-400 ring-4 ring-white dark:ring-navy-900" />
                <p className="text-xs font-bold text-slate-900 dark:text-white">{ev.title}</p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {ev.description}
                </p>
                <p className="mt-1 text-[10px] text-slate-400">
                  {new Date(ev.timestamp).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
