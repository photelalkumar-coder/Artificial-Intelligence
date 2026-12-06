'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { translations, type Language } from '@/lib/i18n';
import type { UserProfile } from '@/types/health';

type ThemeMode = 'dark' | 'light';

interface SystemStatus {
  aiConfigured: boolean;
  aiProvider: 'openai' | 'gemini' | 'demo';
  authProvider: 'supabase' | 'local-session';
}

interface AppContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (typeof translations)['en'] | (typeof translations)['hi'];
  user: UserProfile | null;
  authLoading: boolean;
  refreshSession: () => Promise<void>;
  signOut: () => Promise<void>;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  systemStatus: SystemStatus;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [language, setLanguageState] = useState<Language>('en');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [systemStatus, setSystemStatus] = useState<SystemStatus>({
    aiConfigured: false,
    aiProvider: 'demo',
    authProvider: 'local-session',
  });

  useEffect(() => {
    const savedTheme = localStorage.getItem('aih-theme') as ThemeMode | null;
    const initialTheme: ThemeMode = savedTheme === 'light' ? 'light' : 'dark';
    setTheme(initialTheme);
    document.documentElement.classList.toggle('dark', initialTheme === 'dark');

    const savedLang = localStorage.getItem('aih-lang') as Language | null;
    if (savedLang === 'hi' || savedLang === 'en') {
      setLanguageState(savedLang);
      document.documentElement.lang = savedLang;
    }
  }, []);

  const refreshSession = useCallback(async () => {
    try {
      const [sessionRes, healthRes] = await Promise.all([
        fetch('/api/auth/session', { cache: 'no-store' }),
        fetch('/api/health', { cache: 'no-store' }),
      ]);
      if (sessionRes.ok) {
        const data = await sessionRes.json();
        setUser(data.user || null);
      }
      if (healthRes.ok) {
        const h = await healthRes.json();
        setSystemStatus({
          aiConfigured: Boolean(h.aiConfigured),
          aiProvider: h.aiProvider || 'demo',
          authProvider: h.authProvider || 'local-session',
        });
      }
    } catch {
      // ignore transient startup network error
    } finally {
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('aih-theme', next);
      document.documentElement.classList.toggle('dark', next === 'dark');
      return next;
    });
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('aih-lang', lang);
    document.documentElement.lang = lang;
  }, []);

  const signOut = useCallback(async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
  }, []);

  const t = translations[language];

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        language,
        setLanguage,
        t,
        user,
        authLoading,
        refreshSession,
        signOut,
        searchOpen,
        setSearchOpen,
        systemStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
