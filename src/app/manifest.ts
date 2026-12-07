import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Artificial Intelligence in Healthcare',
    short_name: 'AI Health',
    description:
      'Smarter Healthcare. Better Decisions. Healthier Future. Interactive AI symptom, vitals, report decoder, and wellness app.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#030816',
    theme_color: '#06B6D4',
    categories: ['health', 'medical', 'lifestyle'],
    icons: [
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icons/app-icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
    shortcuts: [
      {
        name: 'AI Symptom Checker',
        short_name: 'Symptoms',
        url: '/features/symptom-checker',
      },
      {
        name: 'Health Dashboard',
        short_name: 'Dashboard',
        url: '/dashboard',
      },
      {
        name: 'Medical Report Analyzer',
        short_name: 'Lab OCR',
        url: '/features/report-analyzer',
      },
      {
        name: 'AI Health Copilot',
        short_name: 'Copilot',
        url: '/features/ai-assistant',
      },
    ],
  };
}
