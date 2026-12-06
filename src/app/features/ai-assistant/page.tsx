'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, Loader2, Send, Sparkles, User } from 'lucide-react';
import { FeatureShell } from '@/components/shared/FeatureShell';
import { useApp } from '@/components/providers/AppProvider';

interface ChatTurn {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  takeaways?: string[];
  questionsForDoctor?: string[];
  suggestedTool?: { label: string; href: string };
}

const QUICK_PROMPTS = [
  'Why does blood pressure vary between morning and evening?',
  'What is the difference between fasting glucose and HbA1c?',
  'How can I prepare better questions before visiting a cardiologist?',
  'मेरी ब्लड रिपोर्ट में HbA1c थोड़ा बढ़ा हुआ है, डॉक्टर से क्या पूछूं?',
];

export default function AiAssistantPage() {
  const { language } = useApp();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'live-ai' | 'demo' | undefined>(undefined);
  const [turns, setTurns] = useState<ChatTurn[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Hello! I am your AI Health Education Copilot. Ask me to explain medical terms, prepare questions for a doctor visit, or understand everyday wellness concepts — strictly educational, never a diagnosis.',
      takeaways: [
        'Ask in English or Hindi',
        'Includes practical doctor-visit questions',
      ],
    },
  ]);

  const askQuestion = async (text: string) => {
    const trimmed = text.trim();
    if (trimmed.length < 3 || loading) return;

    const userTurn: ChatTurn = { id: `u-${Date.now()}`, role: 'user', content: trimmed };
    setTurns((prev) => [...prev, userTurn]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          language,
          history: turns.slice(-6).map((t) => ({ role: t.role, content: t.content })),
        }),
      });
      const json = await res.json();
      if (res.ok && json.result) {
        setMode(json.mode);
        setTurns((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            content: json.result.answer,
            takeaways: json.result.keyTakeaways,
            questionsForDoctor: json.result.questionsForDoctor,
            suggestedTool: json.result.suggestedTool,
          },
        ]);
      } else {
        setTurns((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            content: json.error || 'Could not process that question right now.',
          },
        ]);
      }
    } catch {
      setTurns((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content: 'Network error reaching the AI Health Copilot.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <FeatureShell
      badge="Advanced AI Tool · Doctor-Prep Copilot"
      title="AI Health Education Copilot"
      subtitle="Interactive conversational assistant to decode medical concepts, clarify lab markers, and organize thoughtful questions for your clinician."
      mode={mode}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Suggested Prompts */}
        <div className="glass-card space-y-4 p-6 lg:col-span-4">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
            <Sparkles className="h-4 w-4 text-cyan-500" />
            <span>Quick Starter Questions</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Click any prompt below to ask immediately, or type your own in English or Hindi.
          </p>
          <div className="space-y-2.5">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => askQuestion(q)}
                className="w-full rounded-xl border border-slate-200/80 bg-white/60 p-3 text-left text-xs leading-relaxed text-slate-700 transition-colors hover:border-cyan-400/50 hover:bg-cyan-500/5 dark:border-slate-800 dark:bg-navy-900/70 dark:text-slate-200"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Interface */}
        <div className="glass-card flex h-[560px] flex-col overflow-hidden lg:col-span-8">
          <div className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
            {turns.map((turn) => (
              <motion.div
                key={turn.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${turn.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {turn.role === 'assistant' && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 text-white">
                    <Bot className="h-4 w-4" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl p-4 text-sm ${
                    turn.role === 'user'
                      ? 'bg-gradient-to-r from-cyan-500 to-violet-600 text-white'
                      : 'border border-slate-200/80 bg-white/80 text-slate-800 dark:border-slate-800 dark:bg-navy-900/85 dark:text-slate-100'
                  }`}
                >
                  <p className="leading-relaxed">{turn.content}</p>

                  {turn.takeaways && turn.takeaways.length > 0 && (
                    <div className="mt-3 border-t border-slate-200/60 pt-2.5 text-xs dark:border-slate-700/60">
                      <p className="font-bold text-cyan-600 dark:text-cyan-300">Key Takeaways:</p>
                      <ul className="mt-1 space-y-1 text-slate-600 dark:text-slate-300">
                        {turn.takeaways.map((t) => (
                          <li key={t}>• {t}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {turn.questionsForDoctor && turn.questionsForDoctor.length > 0 && (
                    <div className="mt-3 rounded-xl bg-violet-500/10 p-3 text-xs">
                      <p className="font-bold text-violet-700 dark:text-violet-300">
                        Questions to Ask Your Doctor:
                      </p>
                      <ul className="mt-1 space-y-1 text-slate-700 dark:text-slate-200">
                        {turn.questionsForDoctor.map((qd) => (
                          <li key={qd}>• {qd}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {turn.suggestedTool && (
                    <Link
                      href={turn.suggestedTool.href}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-600 hover:underline dark:text-cyan-300"
                    >
                      <span>{turn.suggestedTool.label}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>

                {turn.role === 'user' && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-200 text-slate-700 dark:bg-navy-800 dark:text-cyan-300">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </motion.div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Loader2 className="h-4 w-4 animate-spin text-cyan-500" />
                <span>Preparing educational guidance...</span>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              askQuestion(input);
            }}
            className="flex gap-2 border-t border-slate-200/80 p-4 dark:border-slate-800"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask any general health, lab term, or doctor-prep question..."
              aria-label="Ask AI Health Copilot"
              className="input-field"
            />
            <button type="submit" disabled={loading || input.trim().length < 3} className="btn-primary shrink-0">
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">Ask</span>
            </button>
          </form>
        </div>
      </div>
    </FeatureShell>
  );
}
