import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

/**
 * Optional "bring your own key" LLM support. Off by default.
 * The key is stored only in this browser's localStorage and sent only to the chosen provider.
 */
export interface LlmSettings {
  enabled: boolean;
  provider: 'gemini';
  apiKey: string;
  model: string;
  set: (patch: Partial<Omit<LlmSettings, 'set'>>) => void;
  clear: () => void;
}

export const geminiModels = ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.5-pro', 'gemini-2.0-flash'];

export const useLlm = create<LlmSettings>()(
  persist(
    (set) => ({
      enabled: false,
      provider: 'gemini',
      apiKey: '',
      model: geminiModels[0],
      set: (patch) => set(patch),
      clear: () => set({ enabled: false, apiKey: '' }),
    }),
    { name: 'cairn:ai', storage: createJSONStorage(() => localStorage), partialize: ({ set: _s, clear: _c, ...rest }) => rest },
  ),
);

export interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

export interface LlmProvider {
  id: string;
  label: string;
  generate: (opts: { apiKey: string; model: string; system: string; turns: ChatTurn[]; signal?: AbortSignal }) => Promise<string>;
}

export const gemini: LlmProvider = {
  id: 'gemini',
  label: 'Google Gemini',
  async generate({ apiKey, model, system, turns, signal }) {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      signal,
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: turns.map((t) => ({ role: t.role === 'assistant' ? 'model' : 'user', parts: [{ text: t.text }] })),
        generationConfig: { temperature: 0.6, maxOutputTokens: 800 },
      }),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => '');
      throw new Error(res.status === 400 || res.status === 403 ? 'The API key was rejected. Check it in Settings → AI.' : `Gemini error ${res.status}: ${body.slice(0, 160)}`);
    }
    const json = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
    const text = json.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('') ?? '';
    if (!text) throw new Error('Gemini returned an empty response.');
    return text;
  },
};

export const providers: Record<string, LlmProvider> = { gemini };

export function llmReady() {
  const s = useLlm.getState();
  return s.enabled && s.apiKey.trim().length > 10;
}

export async function askLlm(system: string, turns: ChatTurn[], signal?: AbortSignal) {
  const s = useLlm.getState();
  return providers[s.provider].generate({ apiKey: s.apiKey.trim(), model: s.model, system, turns, signal });
}
