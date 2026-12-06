export type Language = 'en' | 'hi';

export const translations = {
  en: {
    brandName: 'Artificial Intelligence in Healthcare',
    brandShort: 'AI in Healthcare',
    tagline: 'Smarter Healthcare. Better Decisions. Healthier Future.',
    nav: {
      home: 'Home',
      features: 'AI Features',
      dashboard: 'Dashboard',
      about: 'About Us',
      faq: 'FAQ',
      contact: 'Contact',
      login: 'Sign In',
      register: 'Get Started',
      logout: 'Sign Out',
      searchPlaceholder: 'Search AI tools, symptoms, vitals, FAQs...',
    },
    hero: {
      badge: 'Next-Gen Clinical Decision Support & Health Education',
      title: 'Revolutionizing Healthcare with Artificial Intelligence',
      subtitle:
        'Understand complex symptoms, track blood pressure, decode lab reports, and explore educational health insights — empowering smarter everyday conversations with your doctor.',
      primaryCta: 'Explore AI Features',
      secondaryCta: 'Check Your Health',
      disclaimer:
        'Educational & informational platform only — never replaces licensed clinical diagnosis or emergency care.',
    },
    stats: {
      badge: 'Illustrative Platform Demo Metrics',
      items: [
        { value: '6', label: 'Interactive AI Health Modules' },
        { value: '99.4%', label: 'Encrypted API Uptime (Demo)' },
        { value: '< 2s', label: 'Avg. Report Term Breakdown (Demo)' },
        { value: '2', label: 'Languages Supported (EN / HI)' },
      ],
    },
    features: {
      heading: 'Six Intelligent Health Modules',
      subheading:
        'Built with strict medical safety guardrails, plain-language explanations, and clear visual analytics.',
      launch: 'Launch Tool',
      items: [
        {
          slug: 'symptom-checker',
          title: 'AI Symptom Checker',
          short: 'Understand possible causes, urgency levels, and doctor-prep next steps.',
          tag: 'Triage Guidance',
        },
        {
          slug: 'blood-pressure',
          title: 'Blood Pressure & Health Checker',
          short: 'Evaluate BP readings, temperature, and symptoms with clear stage explanations.',
          tag: 'Vitals Insight',
        },
        {
          slug: 'diabetes-risk',
          title: 'Diabetes Risk Assessment',
          short: 'Interactive lifestyle & metabolic questionnaire with preventive guidance.',
          tag: 'Metabolic Wellness',
        },
        {
          slug: 'heart-health',
          title: 'Heart Health Assessment',
          short: 'Educational cardiovascular wellness check with factor-by-factor breakdown.',
          tag: 'Cardio Education',
        },
        {
          slug: 'report-analyzer',
          title: 'Medical Report Analyzer',
          short: 'Upload PDF or image lab reports to decode medical terms in simple language.',
          tag: 'Privacy-First OCR',
        },
        {
          slug: 'future-story',
          title: 'Future Disease Story Mode',
          short: 'Interactive 10-year lifestyle simulation showing how daily habits shape wellness.',
          tag: 'Visual Timeline',
        },
      ],
    },
    common: {
      demoBadge: 'Demo Mode Active',
      liveBadge: 'Live AI Connected',
      notDiagnosisTitle: 'Important Medical Notice',
      notDiagnosisBody:
        'This tool provides general health education and structured information only. It is not a medical diagnosis, prescription, or substitute for professional clinical care.',
      emergencyNote: 'If experiencing chest pain, severe shortness of breath, sudden weakness, or an emergency, call local emergency services immediately.',
      saveToDashboard: 'Save to Dashboard',
      savedSuccess: 'Saved to your Dashboard',
      loading: 'Analyzing securely...',
      backToFeatures: 'All AI Features',
    },
    footer: {
      rights: '© 2026 Artificial Intelligence in Healthcare. All rights reserved.',
      medicalNotice:
        'Educational Health Technology Platform. Never rely on automated summaries for urgent clinical decisions.',
      links: {
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
        about: 'About Us',
        contact: 'Contact Support',
        faq: 'FAQ',
      },
    },
  },
  hi: {
    brandName: 'Artificial Intelligence in Healthcare',
    brandShort: 'AI हेल्थकेयर',
    tagline: 'स्मार्ट स्वास्थ्य सेवा। बेहतर निर्णय। स्वस्थ भविष्य।',
    nav: {
      home: 'होम',
      features: 'AI टूल्स',
      dashboard: 'डैशबोर्ड',
      about: 'हमारे बारे में',
      faq: 'सामान्य प्रश्न',
      contact: 'संपर्क करें',
      login: 'लॉगिन',
      register: 'शुरू करें',
      logout: 'लॉगआउट',
      searchPlaceholder: 'AI टूल्स, लक्षण, रिपोर्ट या प्रश्न खोजें...',
    },
    hero: {
      badge: 'आधुनिक स्वास्थ्य जानकारी और AI निर्णय सहायता',
      title: 'आर्टिफिशियल इंटेलिजेंस के साथ स्वास्थ्य सेवा में क्रांति',
      subtitle:
        'अपने लक्षणों को समझें, ब्लड प्रेशर और हृदय स्वास्थ्य की जांच करें, मेडिकल रिपोर्ट को सरल भाषा में पढ़ें और डॉक्टर से बेहतर संवाद के लिए तैयार रहें।',
      primaryCta: 'AI टूल्स देखें',
      secondaryCta: 'अपना स्वास्थ्य जांचें',
      disclaimer:
        'केवल शैक्षिक और जानकारी के उद्देश्य से — यह किसी डॉक्टर के निदान या आपातकालीन चिकित्सा का विकल्प नहीं है।',
    },
    stats: {
      badge: 'उदाहरणात्मक प्लेटफ़ॉर्म डेमो आँकड़े',
      items: [
        { value: '6', label: 'इंटरैक्टिव AI स्वास्थ्य मॉड्यूल' },
        { value: '99.4%', label: 'सुरक्षित API अपटाइम (डेमो)' },
        { value: '< 2s', label: 'औसत रिपोर्ट विश्लेषण समय (डेमो)' },
        { value: '2', label: 'भाषाएँ उपलब्ध (EN / HI)' },
      ],
    },
    features: {
      heading: 'छह बुद्धिमान स्वास्थ्य मॉड्यूल',
      subheading:
        'सख्त चिकित्सा सुरक्षा नियमों, सरल भाषा में व्याख्या और स्पष्ट विज़ुअल चार्ट के साथ निर्मित।',
      launch: 'टूल खोलें',
      items: [
        {
          slug: 'symptom-checker',
          title: 'AI लक्षण जांचकर्ता',
          short: 'संभावित कारण, तात्कालिकता और अगले सुरक्षित कदमों की जानकारी पाएं।',
          tag: 'लक्षण मार्गदर्शन',
        },
        {
          slug: 'blood-pressure',
          title: 'ब्लड प्रेशर और स्वास्थ्य जांच',
          short: 'BP, तापमान और लक्षणों की रीडिंग को सरल भाषा में समझें।',
          tag: 'वाइटल्स विश्लेषण',
        },
        {
          slug: 'diabetes-risk',
          title: 'डायबिटीज जोखिम मूल्यांकन',
          short: 'इंटरैक्टिव प्रश्नावली के साथ जीवनशैली और जोखिम श्रेणी जानें।',
          tag: 'मेटाबॉलिक स्वास्थ्य',
        },
        {
          slug: 'heart-health',
          title: 'हृदय स्वास्थ्य मूल्यांकन',
          short: 'हृदय स्वास्थ्य से जुड़े कारकों का शैक्षिक विश्लेषण और सुझाव।',
          tag: 'कार्डियो शिक्षा',
        },
        {
          slug: 'report-analyzer',
          title: 'मेडिकल रिपोर्ट एनालाइज़र',
          short: 'PDF या इमेज रिपोर्ट अपलोड करें और कठिन शब्दों को सरल भाषा में समझें।',
          tag: 'गोपनीयता-प्रथम',
        },
        {
          slug: 'future-story',
          title: 'भविष्य स्वास्थ्य स्टोरी मोड',
          short: 'देखें कि आज की आदतें अगले 10 वर्षों के स्वास्थ्य को कैसे प्रभावित कर सकती हैं।',
          tag: 'विज़ुअल टाइमलाइन',
        },
      ],
    },
    common: {
      demoBadge: 'डेमो मोड सक्रिय',
      liveBadge: 'लाइव AI कनेक्टेड',
      notDiagnosisTitle: 'महत्वपूर्ण चिकित्सा सूचना',
      notDiagnosisBody:
        'यह टूल केवल सामान्य स्वास्थ्य जानकारी और शैक्षिक मार्गदर्शन देता है। यह कोई मेडिकल निदान या डॉक्टर की सलाह का विकल्प नहीं है।',
      emergencyNote: 'यदि सीने में दर्द, सांस लेने में कठिनाई या गंभीर लक्षण हों, तो तुरंत आपातकालीन चिकित्सा सेवा लें।',
      saveToDashboard: 'डैशबोर्ड में सहेजें',
      savedSuccess: 'आपके डैशबोर्ड में सहेजा गया',
      loading: 'सुरक्षित रूप से विश्लेषण हो रहा है...',
      backToFeatures: 'सभी AI टूल्स',
    },
    footer: {
      rights: '© 2026 Artificial Intelligence in Healthcare. सर्वाधिकार सुरक्षित।',
      medicalNotice:
        'शैक्षिक स्वास्थ्य प्रौद्योगिकी प्लेटफ़ॉर्म। किसी भी गंभीर या आपात स्थिति में कृपया चिकित्सक से परामर्श लें।',
      links: {
        privacy: 'गोपनीयता नीति',
        terms: 'सेवा की शर्तें',
        about: 'हमारे बारे में',
        contact: 'संपर्क',
        faq: 'सामान्य प्रश्न',
      },
    },
  },
} as const;
