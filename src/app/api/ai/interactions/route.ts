import { NextResponse } from 'next/server';
import { z } from 'zod';
import { callServerAIJson } from '@/lib/server/ai';

const schema = z.object({
  items: z.array(z.string().trim().min(1)).min(2, 'Enter at least 2 medications or supplements.'),
});

interface InteractionFinding {
  pair: string;
  level: 'Consult Clinician / Major Awareness' | 'Moderate Awareness' | 'Minor / Timing Note' | 'No Common Flag in Demo Table';
  summary: string;
  guidance: string;
}

const KNOWN_AWARENESS_RULES: {
  a: string[];
  b: string[];
  level: InteractionFinding['level'];
  summary: string;
  guidance: string;
}[] = [
  {
    a: ['aspirin', 'warfarin', 'clopidogrel', 'apixaban', 'blood thinner'],
    b: ['ibuprofen', 'naproxen', 'diclofenac', 'nsaid', 'aspirin'],
    level: 'Consult Clinician / Major Awareness',
    summary:
      'Combining NSAIDs (like ibuprofen or naproxen) with blood thinners or aspirin can increase stomach irritation and bleeding risk.',
    guidance: 'Ask a doctor or pharmacist before pairing pain relievers with blood-thinning therapy.',
  },
  {
    a: ['iron', 'ferrous'],
    b: ['calcium', 'antacid', 'milk', 'zinc', 'levothyroxine'],
    level: 'Minor / Timing Note',
    summary:
      'Calcium, antacids, and dairy can reduce how well the body absorbs oral iron or thyroid medication when taken at the same time.',
    guidance: 'Pharmacists often advise spacing these doses apart by 2 to 4 hours.',
  },
  {
    a: ['atorvastatin', 'simvastatin', 'statin', 'amlodipine'],
    b: ['grapefruit'],
    level: 'Moderate Awareness',
    summary:
      'Grapefruit compounds can slow liver breakdown of certain cholesterol and blood pressure medications, raising blood levels.',
    guidance: 'Check your prescription label or ask your pharmacist whether grapefruit should be avoided.',
  },
  {
    a: ['metformin'],
    b: ['alcohol'],
    level: 'Moderate Awareness',
    summary:
      'Heavy alcohol intake alongside metformin can stress metabolic balance and affect blood sugar stability.',
    guidance: 'Discuss safe lifestyle limits with your prescribing clinician.',
  },
  {
    a: ['paracetamol', 'acetaminophen'],
    b: ['alcohol'],
    level: 'Moderate Awareness',
    summary:
      'Frequent alcohol use combined with acetaminophen/paracetamol places extra workload on the liver.',
    guidance: 'Review total daily acetaminophen from all cold/pain products with a pharmacist.',
  },
];

function evaluateDemoInteractions(items: string[]): InteractionFinding[] {
  const findings: InteractionFinding[] = [];
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      const first = items[i].toLowerCase();
      const second = items[j].toLowerCase();
      let matched = false;

      for (const rule of KNOWN_AWARENESS_RULES) {
        const hit1 = rule.a.some((k) => first.includes(k)) && rule.b.some((k) => second.includes(k));
        const hit2 = rule.a.some((k) => second.includes(k)) && rule.b.some((k) => first.includes(k));
        if ((hit1 || hit2) && first !== second) {
          findings.push({
            pair: `${items[i]} + ${items[j]}`,
            level: rule.level,
            summary: rule.summary,
            guidance: rule.guidance,
          });
          matched = true;
          break;
        }
      }

      if (!matched) {
        findings.push({
          pair: `${items[i]} + ${items[j]}`,
          level: 'No Common Flag in Demo Table',
          summary:
            'No high-frequency interaction rule matched in the Demo reference set. Full pharmacology databases cover thousands of dose-specific interactions.',
          guidance: 'Always confirm your complete medication & supplement list with a licensed pharmacist.',
        });
      }
    }
  }
  return findings;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Enter at least 2 items.' },
        { status: 400 }
      );
    }

    const items = parsed.data.items.slice(0, 6);
    const aiRes = await callServerAIJson<{
      findings: InteractionFinding[];
      overallNote: string;
    }>({
      systemPrompt:
        'You provide educational medication & supplement interaction awareness only. Never tell a patient to stop prescribed medicine; always direct them to confirm with a pharmacist or doctor. Return JSON: { "findings": [{ "pair": string, "level": "Consult Clinician / Major Awareness"|"Moderate Awareness"|"Minor / Timing Note"|"No Common Flag in Demo Table", "summary": string, "guidance": string }], "overallNote": string }.',
      userPrompt: JSON.stringify({ items }),
    });

    if (aiRes) {
      return NextResponse.json({
        mode: 'live-ai',
        provider: aiRes.provider,
        result: aiRes.data,
      });
    }

    return NextResponse.json({
      mode: 'demo',
      provider: 'demo',
      result: {
        findings: evaluateDemoInteractions(items),
        overallNote:
          'Educational Interaction Awareness (Demo Mode): Never start, stop, or alter prescription doses without consulting your physician or licensed pharmacist.',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Unable to check interactions.' }, { status: 500 });
  }
}
