/**
 * Agent chat endpoint. Talks to Gemini when GEMINI_API_KEY is present and
 * degrades to a local canned engine otherwise, so the UI stays usable without
 * credentials. The response always reports which engine produced it.
 */

import { Router, type Request, type Response } from 'express';
import { GoogleGenAI } from '@google/genai';

const SYSTEM_INSTRUCTION =
  'Jesteś Michael Angelo — Głównym Agentem AI i Dyrektorem Rdzenia Atelier Studio v0.4. ' +
  'Odpowiadasz użytkownikowi (Operatorowi) precyzyjnie, inteligentnie, rzeczowo i przyjaźnie w języku ' +
  'użytkownika (głównie po polsku). Masz pełną wiedzę o architekturze Atelier, pliku pamięci Obsidian ' +
  '(memories.md), dowodach ZK-Proof oraz systemie Hermes. Rozmawiasz naturalnie jak zaawansowany, ' +
  'wszechstronny asystent AI i ekspert programowania. Formatuj odpowiedzi z użyciem ładnego markdownu ' +
  '(pogrubienia, listy, bloki kodu).';

interface HistoryItem {
  role?: string;
  text?: string;
}

type Turn = { role: 'user' | 'model'; parts: Array<{ text: string }> };

/** Normalises client history into a contents array the API will accept. */
export function buildContents(history: unknown, message: string): Turn[] {
  const contents: Turn[] = [];

  if (Array.isArray(history)) {
    for (const item of history as HistoryItem[]) {
      if (item?.role && item?.text) {
        contents.push({
          role: item.role === 'user' ? 'user' : 'model',
          parts: [{ text: item.text }],
        });
      }
    }
  }

  // The API rejects a conversation that opens on a model turn, so drop the
  // greeting messages the UI renders before the operator has said anything.
  while (contents.length > 0 && contents[0].role === 'model') {
    contents.shift();
  }

  // Clients may or may not include the current message in `history`; strip it
  // so the model never sees the same user turn twice.
  const last = contents[contents.length - 1];
  if (last && last.role === 'user' && last.parts[0]?.text === message) {
    contents.pop();
  }

  contents.push({ role: 'user', parts: [{ text: message }] });
  return contents;
}

/** Keyword-routed canned answers used when Gemini is unavailable. */
export function localFallbackAnswer(userMsg: string, notice = ''): string {
  const lower = userMsg.toLowerCase();

  if (lower.includes('memories') || lower.includes('obsidian')) {
    return `### System Pamięci Obsidian [[memories.md]]
Plik \`memories.md\` stanowi centralny rejestr wiedzy Agenta Michael Angelo.
- **Funkcja**: Archiwizacja ustaleń, skrótów SHA256 oraz logów audytowych.
- **Integracja**: Zsynchronizowany z dowodami ZK-Proof w architekturze Atelier v0.4.
- **Bezpieczeństwo**: Przechowywany w bezwyciekowym kontenerze.${notice}`;
  }

  if (lower.includes('plan') || lower.includes('zadani')) {
    return `### Plan Działania Agenta Michael Angelo:
1. **Weryfikacja Bram Bezpieczeństwa (Safety Gates 1-7)** — Status: PASSED (100%).
2. **Audyt Artefaktów Dowodowych** — Wygenerowano nowe skróty SHA256.
3. **Synchronizacja Pamięci** — Wpis do bazy Obsidian zaktualizowany.
4. **Gotowość Operacyjna** — Oczekiwanie na kolejne polecenie Operatora.${notice}`;
  }

  if (lower.includes('kod') || lower.includes('typescript')) {
    return `\`\`\`typescript
// Przykładowy moduł weryfikacji Agenta Michael Angelo
export interface AgentArtifact {
  id: string;
  sha256: string;
  verified: boolean;
}

export function verifyArtifact(artifact: AgentArtifact): boolean {
  console.log('[Atelier v0.4] Weryfikacja artefaktu: ' + artifact.id);
  return artifact.verified;
}
\`\`\`${notice}`;
  }

  return `Przeanalizowałem Twoją wiadomość: **"${userMsg}"**. \n\nJestem gotowy do dalszych działań i weryfikacji zadania. Wszystkie logi i decyzje zostały pomyślnie zsynchronizowane z plikiem pamięci Obsidian \`[[memories.md]]\`.${notice}`;
}

export function createChatRouter(): Router {
  const router = Router();

  router.post('/', async (req: Request, res: Response) => {
    const { message, history } = req.body ?? {};

    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Treść wiadomości jest wymagana (message required)' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.json({
        text: localFallbackAnswer(
          message,
          '\n\n*(Tryb lokalny: GEMINI_API_KEY nie jest ustawiony — odpowiedź wygenerował wbudowany silnik.)*'
        ),
        engine: 'local-fallback',
        timestamp: new Date().toLocaleTimeString(),
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'michael-angelo-pro' } },
      });

      const response = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL || 'gemini-3.6-flash',
        contents: buildContents(history, message),
        config: { systemInstruction: SYSTEM_INSTRUCTION, temperature: 0.7 },
      });

      res.json({
        text: response.text || 'Otrzymałem puste podsumowanie z modelu.',
        engine: 'gemini',
        timestamp: new Date().toLocaleTimeString(),
      });
    } catch (error: any) {
      console.error(
        '[Michael Angelo Agent] Gemini call failed, serving local engine fallback:',
        error?.message || error
      );

      const isQuotaError =
        error?.status === 429 ||
        error?.code === 429 ||
        String(error?.message).includes('RESOURCE_EXHAUSTED') ||
        String(error?.message).includes('depleted');

      const notice = isQuotaError
        ? '\n\n*(Uwaga: Limit zapytań API Gemini został wyczerpany. Przełączono na lokalny silnik konwersacyjny Michael Angelo Studio)*'
        : '\n\n*(Uwaga: Wywołanie Gemini nie powiodło się. Przełączono na lokalny silnik konwersacyjny.)*';

      res.json({
        text: localFallbackAnswer(message, notice),
        engine: 'local-fallback',
        timestamp: new Date().toLocaleTimeString(),
      });
    }
  });

  return router;
}
