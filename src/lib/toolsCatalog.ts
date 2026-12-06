export type ToolTier = 'basic' | 'advanced';

export interface HealthToolItem {
  slug: string;
  tier: ToolTier;
  title: string;
  titleHi: string;
  short: string;
  shortHi: string;
  tag: string;
  accent: string;
  href: string;
}

export const HEALTH_TOOLS: HealthToolItem[] = [
  // Basic Tools
  {
    slug: 'symptom-checker',
    tier: 'basic',
    title: 'AI Symptom Checker',
    titleHi: 'AI लक्षण जांचकर्ता',
    short: 'Check everyday symptoms for possible causes, urgency levels, and doctor-prep next steps.',
    shortHi: 'दैनिक लक्षणों के संभावित कारण, तात्कालिकता और डॉक्टर के लिए सुझाव पाएं।',
    tag: 'Everyday Triage',
    accent: 'from-cyan-500 to-sky-500',
    href: '/features/symptom-checker',
  },
  {
    slug: 'blood-pressure',
    tier: 'basic',
    title: 'Blood Pressure & Vitals Checker',
    titleHi: 'ब्लड प्रेशर और वाइटल्स जांच',
    short: 'Evaluate systolic/diastolic BP, body temperature (°F/°C), and heart rate safely.',
    shortHi: 'BP रीडिंग, तापमान (°F/°C) और हृदय गति की सरल व्याख्या पाएं।',
    tag: 'Vitals Check',
    accent: 'from-sky-500 to-blue-600',
    href: '/features/blood-pressure',
  },
  {
    slug: 'bmi-wellness',
    tier: 'basic',
    title: 'BMI, BMR & Hydration Calculator',
    titleHi: 'BMI, कैलोरी और हाइड्रेशन कैलकुलेटर',
    short: 'Calculate Body Mass Index, healthy reference weight range, BMR, and daily water goals.',
    shortHi: 'BMI, आदर्श वजन सीमा, BMR और दैनिक पानी का लक्ष्य तुरंत जानें।',
    tag: 'Body Metrics',
    accent: 'from-teal-500 to-emerald-500',
    href: '/features/bmi-wellness',
  },

  // Advanced AI Tools
  {
    slug: 'report-analyzer',
    tier: 'advanced',
    title: 'Medical Report Analyzer (OCR)',
    titleHi: 'मेडिकल रिपोर्ट एनालाइज़र',
    short: 'Upload PDF or image lab reports to extract markers and decode jargon with PII masking.',
    shortHi: 'PDF या इमेज रिपोर्ट अपलोड करें और कठिन शब्दों को सरल भाषा में समझें।',
    tag: 'Privacy-First OCR',
    accent: 'from-emerald-500 to-cyan-500',
    href: '/features/report-analyzer',
  },
  {
    slug: 'ai-assistant',
    tier: 'advanced',
    title: 'AI Health Education Copilot',
    titleHi: 'AI स्वास्थ्य शिक्षा सहायक',
    short: 'Interactive bilingual Q&A assistant that prepares thoughtful questions for your doctor.',
    shortHi: 'स्वास्थ्य सवाल पूछें और डॉक्टर से परामर्श के लिए स्मार्ट प्रश्न तैयार करें।',
    tag: 'Conversational AI',
    accent: 'from-cyan-400 to-violet-600',
    href: '/features/ai-assistant',
  },
  {
    slug: 'diabetes-risk',
    tier: 'advanced',
    title: 'Diabetes Risk Assessment',
    titleHi: 'डायबिटीज जोखिम मूल्यांकन',
    short: 'Multi-factor metabolic screening questionnaire with BMI analysis & preventive guidance.',
    shortHi: 'BMI और जीवनशैली आधारित मेटाबॉलिक जोखिम मूल्यांकन प्राप्त करें।',
    tag: 'Metabolic AI',
    accent: 'from-violet-500 to-purple-600',
    href: '/features/diabetes-risk',
  },
  {
    slug: 'heart-health',
    tier: 'advanced',
    title: 'Heart Health Assessment',
    titleHi: 'हृदय स्वास्थ्य मूल्यांकन',
    short: 'Educational cardiovascular wellness index with interactive factor breakdown charts.',
    shortHi: 'हृदय स्वास्थ्य कारकों का चार्ट विश्लेषण और सुरक्षात्मक कदम देखें।',
    tag: 'Cardio Analytics',
    accent: 'from-rose-500 to-pink-600',
    href: '/features/heart-health',
  },
  {
    slug: 'interaction-checker',
    tier: 'advanced',
    title: 'Drug & Supplement Interaction Checker',
    titleHi: 'दवा और सप्लीमेंट इंटरेक्शन जांच',
    short: 'Check common timing & interaction awareness notes across medicines and vitamins.',
    shortHi: 'दवाओं और सप्लीमेंट्स के बीच संभावित सावधानियाँ और समय अंतराल जानें।',
    tag: 'Pharmacology',
    accent: 'from-indigo-500 to-cyan-500',
    href: '/features/interaction-checker',
  },
  {
    slug: 'future-story',
    tier: 'advanced',
    title: 'Future Disease Story Mode',
    titleHi: 'भविष्य स्वास्थ्य स्टोरी मोड',
    short: 'Interactive 10-year lifestyle projection chart showing how daily habits shape wellness.',
    shortHi: '10-वर्षीय जीवनशैली टाइमलाइन के साथ भविष्य के स्वास्थ्य रुझान समझें।',
    tag: '10-Yr Simulation',
    accent: 'from-amber-500 to-violet-500',
    href: '/features/future-story',
  },
];
