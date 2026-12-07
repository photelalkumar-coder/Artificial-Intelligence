# Artificial Intelligence in Healthcare

**Tagline:** *Smarter Healthcare. Better Decisions. Healthier Future.*

A modern, responsive Next.js + TypeScript healthcare technology platform featuring six interactive AI educational tools, a personal analytics dashboard, bilingual English/Hindi support, dark/light themes, and privacy-first backend APIs.

## Tech Stack
- **Frontend:** Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Framer Motion, Recharts, Lucide Icons
- **Backend & Security:** Next.js Route Handlers (`server-only` AI integration, Zod validation, HMAC-SHA256 HTTP-only session cookies, in-memory report parsing with PII masking)
- **Database & Auth:** Supabase (`@supabase/supabase-js`) when configured, plus a zero-config local signed session & store fallback for instant Demo Mode

## Quick Start (Web & PWA App)
```bash
npm install
npm run dev
```
Open http://localhost:3000 in your browser (supports one-click **Install App** as a PWA on Chrome, Edge, Android, iOS Safari, and Mac Safari).

## Standalone Desktop App (macOS / Windows)
```bash
npm --prefix desktop install
npm run desktop
```
Package a macOS `.dmg` / `.app` installer:
```bash
npm --prefix desktop run build:mac
```

## Mobile App Wrapper (Android & iOS via Capacitor)
See `mobile/capacitor.config.ts`. After deploying the Next.js backend to Vercel (or another HTTPS host), set `AI_HEALTH_MOBILE_URL` and run `npx cap add android` / `npx cap add ios` inside `mobile/`.

## Environment Variables (Optional)
Copy `.env.example` to `.env.local` to connect live AI or Supabase:
- `GEMINI_API_KEY` or `OPENAI_API_KEY` — Enables Live AI mode on the server (never exposed to client code). When omitted, all tools run in clearly badged **Demo Mode**.
- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Enables Supabase Authentication. When omitted, a signed HTTP-only demo session (`demo@aihealthcare.dev` / `DemoHealth123!`) is available.

## Educational Disclaimer
All tools provide general health education and decision-support information only. None of the modules provide a clinical diagnosis or replace licensed medical care.
