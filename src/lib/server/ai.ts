import 'server-only';

export type AIProviderMode = 'openai' | 'gemini' | 'demo';

export function getAIStatus(): {
  configured: boolean;
  provider: AIProviderMode;
} {
  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 5) {
    return { configured: true, provider: 'gemini' };
  }
  if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.trim().length > 5) {
    return { configured: true, provider: 'openai' };
  }
  return { configured: false, provider: 'demo' };
}

interface StructuredAIOptions {
  systemPrompt: string;
  userPrompt: string;
  temperature?: number;
}

/**
 * Calls configured server-side AI provider (Gemini or OpenAI) and expects JSON output.
 * Returns null if no API key is configured or if the upstream call fails, so callers
 * can cleanly fall back to clearly labelled Demo Mode.
 */
export async function callServerAIJson<T>({
  systemPrompt,
  userPrompt,
  temperature = 0.3,
}: StructuredAIOptions): Promise<{ data: T; provider: 'openai' | 'gemini' } | null> {
  const status = getAIStatus();
  if (!status.configured) return null;

  try {
    if (status.provider === 'gemini') {
      const apiKey = process.env.GEMINI_API_KEY!.trim();
      const model = process.env.GEMINI_MODEL?.trim() || 'gemini-2.0-flash';
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(apiKey)}`;

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
          generationConfig: {
            temperature,
            responseMimeType: 'application/json',
          },
        }),
        signal: AbortSignal.timeout(18000),
      });

      if (!res.ok) return null;
      const json = await res.json();
      const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText || typeof rawText !== 'string') return null;
      return { data: JSON.parse(rawText) as T, provider: 'gemini' };
    }

    if (status.provider === 'openai') {
      const apiKey = process.env.OPENAI_API_KEY!.trim();
      const model = process.env.OPENAI_MODEL?.trim() || 'gpt-4o-mini';

      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature,
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
        }),
        signal: AbortSignal.timeout(18000),
      });

      if (!res.ok) return null;
      const json = await res.json();
      const rawText = json?.choices?.[0]?.message?.content;
      if (!rawText || typeof rawText !== 'string') return null;
      return { data: JSON.parse(rawText) as T, provider: 'openai' };
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Vision-enabled server AI call for uploaded lab report images (PNG/JPEG/WEBP).
 */
export async function callServerAIVisionJson<T>(
  systemPrompt: string,
  userPrompt: string,
  base64Data: string,
  mimeType: string
): Promise<{ data: T; provider: 'openai' | 'gemini' } | null> {
  const status = getAIStatus();
  if (!status.configured) return null;

  try {
    if (status.provider === 'gemini') {
      const apiKey = process.env.GEMINI_API_KEY!.trim();
      const model = process.env.GEMINI_MODEL?.trim() || 'gemini-2.0-flash';
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(apiKey)}`;

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [
            {
              role: 'user',
              parts: [
                { text: userPrompt },
                { inlineData: { mimeType, data: base64Data } },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: 'application/json',
          },
        }),
        signal: AbortSignal.timeout(22000),
      });

      if (!res.ok) return null;
      const json = await res.json();
      const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) return null;
      return { data: JSON.parse(rawText) as T, provider: 'gemini' };
    }

    if (status.provider === 'openai') {
      const apiKey = process.env.OPENAI_API_KEY!.trim();
      const model = process.env.OPENAI_MODEL?.trim() || 'gpt-4o-mini';

      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.2,
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: systemPrompt },
            {
              role: 'user',
              content: [
                { type: 'text', text: userPrompt },
                {
                  type: 'image_url',
                  image_url: { url: `data:${mimeType};base64,${base64Data}` },
                },
              ],
            },
          ],
        }),
        signal: AbortSignal.timeout(22000),
      });

      if (!res.ok) return null;
      const json = await res.json();
      const rawText = json?.choices?.[0]?.message?.content;
      if (!rawText) return null;
      return { data: JSON.parse(rawText) as T, provider: 'openai' };
    }
  } catch {
    return null;
  }

  return null;
}
