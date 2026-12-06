import 'server-only';
import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';
import type {
  ActivityEvent,
  HealthAssessmentRecord,
  UserProfile,
  VitalLog,
} from '@/types/health';

export interface StoredUser extends UserProfile {
  passwordHash: string;
}

interface DataStoreShape {
  users: StoredUser[];
  assessments: HealthAssessmentRecord[];
  vitals: Record<string, VitalLog[]>;
  timeline: Record<string, ActivityEvent[]>;
}

const DATA_DIR = path.join(process.cwd(), '.ai-health-data');
const DATA_FILE = path.join(DATA_DIR, 'store.json');

export function hashPassword(password: string): string {
  const salt = 'ai-healthcare-salt-v1';
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

export function verifyPassword(password: string, hash: string): boolean {
  const derived = hashPassword(password);
  return crypto.timingSafeEqual(Buffer.from(derived), Buffer.from(hash));
}

function createInitialSeed(): DataStoreShape {
  const demoId = 'user-demo-aarav';
  const now = Date.now();
  const day = 86400000;

  return {
    users: [
      {
        id: demoId,
        name: 'Aarav Sharma',
        email: 'demo@aihealthcare.dev',
        age: 34,
        bloodGroup: 'O+',
        city: 'Bengaluru',
        preferredLanguage: 'en',
        role: 'demo',
        createdAt: new Date(now - 30 * day).toISOString(),
        passwordHash: hashPassword('DemoHealth123!'),
      },
    ],
    assessments: [
      {
        id: 'asmt-seed-1',
        userId: demoId,
        type: 'blood-pressure',
        title: 'Blood Pressure & Health Check',
        summary: '118/76 mmHg · Temp 98.4°F · Resting HR 68 bpm — Optimal educational range.',
        riskLabel: 'Normal Range',
        status: 'low',
        scoreImpact: 2,
        mode: 'demo',
        createdAt: new Date(now - 2 * day).toISOString(),
        details: { systolic: 118, diastolic: 76, heartRate: 68, tempF: 98.4 },
      },
      {
        id: 'asmt-seed-2',
        userId: demoId,
        type: 'diabetes-risk',
        title: 'Diabetes Risk Assessment',
        summary: 'Illustrative questionnaire score 3/12 — Low estimated lifestyle risk category.',
        riskLabel: 'Low Educational Risk',
        status: 'low',
        scoreImpact: 1,
        mode: 'demo',
        createdAt: new Date(now - 6 * day).toISOString(),
        details: { score: 3, maxScore: 12, bmi: 23.4 },
      },
      {
        id: 'asmt-seed-3',
        userId: demoId,
        type: 'report-analyzer',
        title: 'Annual Wellness Panel (Demo Sample)',
        summary: 'Reviewed Hemoglobin, Fasting Glucose, HbA1c, and Lipid metrics in plain language.',
        riskLabel: 'Reviewed (Demo)',
        status: 'info',
        mode: 'demo',
        createdAt: new Date(now - 11 * day).toISOString(),
        details: { markersAnalyzed: 6 },
      },
    ],
    vitals: {
      [demoId]: [
        { id: 'v1', date: 'Week 1', systolic: 124, diastolic: 82, heartRate: 74, glucoseMgDl: 98, wellnessScore: 76 },
        { id: 'v2', date: 'Week 2', systolic: 122, diastolic: 80, heartRate: 72, glucoseMgDl: 95, wellnessScore: 79 },
        { id: 'v3', date: 'Week 3', systolic: 120, diastolic: 79, heartRate: 70, glucoseMgDl: 94, wellnessScore: 81 },
        { id: 'v4', date: 'Week 4', systolic: 119, diastolic: 78, heartRate: 69, glucoseMgDl: 92, wellnessScore: 83 },
        { id: 'v5', date: 'Week 5', systolic: 118, diastolic: 76, heartRate: 68, glucoseMgDl: 91, wellnessScore: 85 },
      ],
    },
    timeline: {
      [demoId]: [
        {
          id: 'tl-1',
          title: 'Completed Blood Pressure & Health Check',
          description: 'Logged 118/76 mmHg with normal temperature and resting heart rate.',
          timestamp: new Date(now - 2 * day).toISOString(),
          category: 'vitals',
        },
        {
          id: 'tl-2',
          title: 'Reviewed Diabetes Risk Questionnaire',
          description: 'Generated preventive hydration, fiber, and 150-min/week walking suggestions.',
          timestamp: new Date(now - 6 * day).toISOString(),
          category: 'assessment',
        },
        {
          id: 'tl-3',
          title: 'Decoded Sample Lab Report',
          description: 'Used Privacy-First Medical Report Analyzer on sample metabolic panel.',
          timestamp: new Date(now - 11 * day).toISOString(),
          category: 'report',
        },
      ],
    },
  };
}

let memoryStore: DataStoreShape | null = null;

async function readStore(): Promise<DataStoreShape> {
  if (memoryStore) return memoryStore;
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    memoryStore = JSON.parse(raw) as DataStoreShape;
    return memoryStore;
  } catch {
    memoryStore = createInitialSeed();
    await writeStore(memoryStore);
    return memoryStore;
  }
}

async function writeStore(store: DataStoreShape): Promise<void> {
  memoryStore = store;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(store, null, 2), 'utf8');
  } catch {
    // Graceful fallback to in-memory store if filesystem is read-only
  }
}

export async function findUserByEmail(email: string): Promise<StoredUser | undefined> {
  const store = await readStore();
  return store.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export async function findUserById(id: string): Promise<StoredUser | undefined> {
  const store = await readStore();
  return store.users.find((u) => u.id === id);
}

export async function createUser(input: {
  name: string;
  email: string;
  password: string;
  age?: number;
  bloodGroup?: string;
  city?: string;
}): Promise<StoredUser> {
  const store = await readStore();
  const id = `user-${crypto.randomUUID().slice(0, 8)}`;
  const user: StoredUser = {
    id,
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    age: input.age,
    bloodGroup: input.bloodGroup || 'Not set',
    city: input.city || 'Not set',
    preferredLanguage: 'en',
    role: 'member',
    createdAt: new Date().toISOString(),
    passwordHash: hashPassword(input.password),
  };

  store.users.push(user);
  store.vitals[id] = [
    { id: 'v-init-1', date: 'Baseline', systolic: 120, diastolic: 80, heartRate: 72, glucoseMgDl: 95, wellnessScore: 78 },
  ];
  store.timeline[id] = [
    {
      id: `tl-${Date.now()}`,
      title: 'Account Created',
      description: 'Joined Artificial Intelligence in Healthcare platform.',
      timestamp: new Date().toISOString(),
      category: 'account',
    },
  ];
  await writeStore(store);
  return user;
}

export async function updateUserProfile(
  userId: string,
  updates: Partial<Pick<UserProfile, 'name' | 'age' | 'bloodGroup' | 'city' | 'preferredLanguage'>>
): Promise<UserProfile | null> {
  const store = await readStore();
  const idx = store.users.findIndex((u) => u.id === userId);
  if (idx === -1) return null;
  store.users[idx] = { ...store.users[idx], ...updates };
  await writeStore(store);
  const { passwordHash: _, ...profile } = store.users[idx];
  return profile;
}

export async function getUserDashboardData(userId: string) {
  const store = await readStore();
  const assessments = store.assessments
    .filter((a) => a.userId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const vitals = store.vitals[userId] || [];
  const timeline = (store.timeline[userId] || []).slice(0, 12);
  return { assessments, vitals, timeline };
}

export async function addAssessmentRecord(
  record: Omit<HealthAssessmentRecord, 'id' | 'createdAt'>
): Promise<HealthAssessmentRecord> {
  const store = await readStore();
  const fullRecord: HealthAssessmentRecord = {
    ...record,
    id: `asmt-${crypto.randomUUID().slice(0, 8)}`,
    createdAt: new Date().toISOString(),
  };
  store.assessments.unshift(fullRecord);
  const list = store.timeline[record.userId] || [];
  list.unshift({
    id: `tl-${crypto.randomUUID().slice(0, 8)}`,
    title: `Saved ${record.title}`,
    description: record.summary,
    timestamp: fullRecord.createdAt,
    category: record.type === 'report-analyzer' ? 'report' : 'assessment',
  });
  store.timeline[record.userId] = list.slice(0, 20);
  await writeStore(store);
  return fullRecord;
}

export async function deleteAssessmentRecord(userId: string, id: string): Promise<boolean> {
  const store = await readStore();
  const before = store.assessments.length;
  store.assessments = store.assessments.filter((a) => !(a.id === id && a.userId === userId));
  if (store.assessments.length === before) return false;
  await writeStore(store);
  return true;
}

export async function addVitalLog(
  userId: string,
  vital: Omit<VitalLog, 'id' | 'date' | 'wellnessScore'>
): Promise<VitalLog> {
  const store = await readStore();
  const list = store.vitals[userId] || [];
  const label = `Log ${list.length + 1}`;
  const bpPenalty = Math.max(0, (vital.systolic - 120) * 0.4);
  const wellnessScore = Math.max(45, Math.min(98, Math.round(88 - bpPenalty)));
  const entry: VitalLog = {
    id: `v-${crypto.randomUUID().slice(0, 8)}`,
    date: label,
    ...vital,
    wellnessScore,
  };
  list.push(entry);
  store.vitals[userId] = list.slice(-12);

  const tl = store.timeline[userId] || [];
  tl.unshift({
    id: `tl-${crypto.randomUUID().slice(0, 8)}`,
    title: 'Logged Vital Measurements',
    description: `BP ${vital.systolic}/${vital.diastolic} mmHg · HR ${vital.heartRate} bpm · Glucose ${vital.glucoseMgDl} mg/dL`,
    timestamp: new Date().toISOString(),
    category: 'vitals',
  });
  store.timeline[userId] = tl.slice(0, 20);
  await writeStore(store);
  return entry;
}
