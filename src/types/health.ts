export type AssessmentType =
  | 'symptom-checker'
  | 'blood-pressure'
  | 'diabetes-risk'
  | 'heart-health'
  | 'report-analyzer'
  | 'future-story'
  | 'ai-assistant'
  | 'interaction-checker'
  | 'bmi-wellness';

export type AssessmentStatus = 'low' | 'moderate' | 'elevated' | 'info';

export interface HealthAssessmentRecord {
  id: string;
  userId: string;
  type: AssessmentType;
  title: string;
  summary: string;
  riskLabel: string;
  status: AssessmentStatus;
  scoreImpact?: number;
  mode: 'live-ai' | 'demo';
  createdAt: string;
  details: Record<string, unknown>;
}

export interface VitalLog {
  id: string;
  date: string;
  systolic: number;
  diastolic: number;
  heartRate: number;
  glucoseMgDl: number;
  wellnessScore: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  age?: number;
  bloodGroup?: string;
  city?: string;
  preferredLanguage?: 'en' | 'hi';
  role: 'member' | 'demo';
  createdAt: string;
}

export interface ActivityEvent {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  category: 'assessment' | 'vitals' | 'report' | 'account';
}

export interface DashboardPayload {
  user: UserProfile;
  illustrativeHealthScore: number;
  vitalsHistory: VitalLog[];
  assessments: HealthAssessmentRecord[];
  recommendations: {
    id: string;
    title: string;
    detail: string;
    priority: 'Routine' | 'Focus' | 'Preventive';
  }[];
  timeline: ActivityEvent[];
  systemStatus: {
    aiConfigured: boolean;
    aiProvider: 'openai' | 'gemini' | 'demo';
    authProvider: 'supabase' | 'local-session';
  };
}
