'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Droplets, Flame, Scale, Sparkles } from 'lucide-react';
import { FeatureShell } from '@/components/shared/FeatureShell';
import { SaveToDashboardButton } from '@/components/shared/SaveToDashboardButton';

export default function BmiWellnessPage() {
  const [age, setAge] = useState(30);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [heightCm, setHeightCm] = useState(172);
  const [weightKg, setWeightKg] = useState(72);
  const [activityMultiplier, setActivityMultiplier] = useState(1.55);

  const metrics = useMemo(() => {
    const hM = heightCm / 100;
    const bmi = Number((weightKg / (hM * hM)).toFixed(1));
    let category = 'Healthy Reference Weight';
    let status: 'low' | 'moderate' | 'elevated' = 'low';
    if (bmi < 18.5) {
      category = 'Underweight Reference Band';
      status = 'moderate';
    } else if (bmi >= 30) {
      category = 'Elevated Weight Band';
      status = 'elevated';
    } else if (bmi >= 25) {
      category = 'Overweight Reference Band';
      status = 'moderate';
    }

    const idealMin = Math.round(18.5 * hM * hM);
    const idealMax = Math.round(24.9 * hM * hM);

    // Mifflin-St Jeor BMR
    const bmr = Math.round(
      10 * weightKg + 6.25 * heightCm - 5 * age + (sex === 'male' ? 5 : -161)
    );
    const dailyCalories = Math.round(bmr * activityMultiplier);
    const hydrationLiters = Number((weightKg * 0.033).toFixed(1));

    const gaugePct = Math.max(5, Math.min(95, ((bmi - 14) / 24) * 100));

    return { bmi, category, status, idealMin, idealMax, bmr, dailyCalories, hydrationLiters, gaugePct };
  }, [age, sex, heightCm, weightKg, activityMultiplier]);

  return (
    <FeatureShell
      badge="Basic Tool · Body Metrics & Hydration"
      title="BMI, BMR & Daily Hydration Calculator"
      subtitle="Calculate Body Mass Index, healthy reference weight range, resting energy expenditure (BMR), and daily hydration targets instantly."
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="glass-card space-y-5 p-6 lg:col-span-5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="bw-age" className="mb-1.5 block text-xs font-semibold">
                Age (years)
              </label>
              <input
                id="bw-age"
                type="number"
                min={14}
                max={100}
                value={age}
                onChange={(e) => setAge(Math.max(14, Number(e.target.value)))}
                className="input-field"
              />
            </div>
            <div>
              <label htmlFor="bw-sex" className="mb-1.5 block text-xs font-semibold">
                Sex (for BMR formula)
              </label>
              <select
                id="bw-sex"
                value={sex}
                onChange={(e) => setSex(e.target.value as 'male' | 'female')}
                className="input-field"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs font-semibold">
              <span>Height</span>
              <span className="text-cyan-500">{heightCm} cm</span>
            </div>
            <input
              type="range"
              min={130}
              max={215}
              value={heightCm}
              onChange={(e) => setHeightCm(Number(e.target.value))}
              className="w-full accent-cyan-500"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs font-semibold">
              <span>Weight</span>
              <span className="text-cyan-500">{weightKg} kg</span>
            </div>
            <input
              type="range"
              min={35}
              max={160}
              value={weightKg}
              onChange={(e) => setWeightKg(Number(e.target.value))}
              className="w-full accent-cyan-500"
            />
          </div>

          <div>
            <label htmlFor="bw-act" className="mb-1.5 block text-xs font-semibold">
              Daily Activity Level
            </label>
            <select
              id="bw-act"
              value={activityMultiplier}
              onChange={(e) => setActivityMultiplier(Number(e.target.value))}
              className="input-field"
            >
              <option value={1.2}>Sedentary (Desk / Minimal exercise)</option>
              <option value={1.375}>Lightly Active (1–3 days/week)</option>
              <option value={1.55}>Moderately Active (3–5 days/week)</option>
              <option value={1.725}>Very Active (6–7 days/week)</option>
            </select>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card space-y-6 p-6 sm:p-8 lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-500">
                Educational Body Metrics
              </span>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                {metrics.category}
              </h2>
            </div>
            <SaveToDashboardButton
              type="bmi-wellness"
              title={`BMI Check (${metrics.bmi} kg/m²)`}
              summary={`BMI ${metrics.bmi} (${metrics.category}) · Est. Maintenance ${metrics.dailyCalories} kcal · Hydration ~${metrics.hydrationLiters}L`}
              riskLabel={metrics.category}
              status={metrics.status}
              mode="demo"
              details={metrics}
            />
          </div>

          {/* BMI Bar Gauge */}
          <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-5 dark:border-slate-800 dark:bg-navy-900/60">
            <div className="flex items-baseline justify-between">
              <div className="flex items-center gap-2">
                <Scale className="h-5 w-5 text-cyan-500" />
                <span className="text-sm font-semibold">Body Mass Index (BMI)</span>
              </div>
              <span className="font-display text-3xl font-extrabold gradient-text">
                {metrics.bmi} <span className="text-xs font-normal text-slate-400">kg/m²</span>
              </span>
            </div>
            <div className="relative mt-4 h-3 w-full overflow-hidden rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 via-60% to-rose-500">
              <div
                style={{ left: `${metrics.gaugePct}%` }}
                className="absolute top-0 h-3 w-1.5 -translate-x-1/2 rounded-full bg-white shadow ring-2 ring-navy-950"
              />
            </div>
            <div className="mt-2 flex justify-between text-[10px] font-medium text-slate-400">
              <span>&lt;18.5 Underweight</span>
              <span>18.5–24.9 Healthy</span>
              <span>25–29.9 Overweight</span>
              <span>30+ Elevated</span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-4 dark:border-slate-800 dark:bg-navy-900/60">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Sparkles className="h-4 w-4 text-emerald-500" />
                <span>Reference Weight</span>
              </div>
              <p className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-white">
                {metrics.idealMin}–{metrics.idealMax} kg
              </p>
              <p className="mt-1 text-[11px] text-slate-400">For {heightCm} cm height</p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-4 dark:border-slate-800 dark:bg-navy-900/60">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Flame className="h-4 w-4 text-amber-500" />
                <span>Est. Daily Energy</span>
              </div>
              <p className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-white">
                {metrics.dailyCalories} kcal
              </p>
              <p className="mt-1 text-[11px] text-slate-400">Resting BMR: {metrics.bmr} kcal</p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-4 dark:border-slate-800 dark:bg-navy-900/60">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Droplets className="h-4 w-4 text-cyan-500" />
                <span>Daily Hydration</span>
              </div>
              <p className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-white">
                {metrics.hydrationLiters} Liters
              </p>
              <p className="mt-1 text-[11px] text-slate-400">General baseline target</p>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Note: BMI is a broad population indicator and does not measure muscle mass, bone
            density, or fat distribution. Consult a physician or registered dietitian for
            personalized nutrition goals.
          </p>
        </motion.div>
      </div>
    </FeatureShell>
  );
}
