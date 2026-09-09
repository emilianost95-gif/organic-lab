import type { AssistantEntry } from '@/types/learning';

/**
 * Buscador del asistente educativo.
 *
 * No hay inteligencia artificial ni conexión a internet: es un buscador sobre
 * una base de respuestas escritas. Eso tiene una ventaja concreta para un
 * trabajo escolar: nunca inventa. Si no encuentra, lo dice.
 */

/** Palabras que no ayudan a distinguir una pregunta de otra. */
const STOPWORDS = new Set([
  'que',
  'qué',
  'cual',
  'cuál',
  'cuales',
  'como',
  'cómo',
  'cuando',
  'cuándo',
  'donde',
  'dónde',
  'por',
  'para',
  'porque',
  'el',
  'la',
  'los',
  'las',
  'un',
  'una',
  'unos',
  'unas',
  'de',
  'del',
  'al',
  'a',
  'en',
  'y',
  'o',
  'es',
  'son',
  'se',
  'su',
  'sus',
  'me',
  'mi',
  'lo',
  'con',
  'sin',
  'sobre',
  'tiene',
  'tienen',
  'hay',
  'sirve',
  'significa',
  'quiero',
  'saber',
  'explicame',
  'explícame',
  'decime',
  'dime',
  'ayuda',
  'favor',
]);

export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[¿?¡!.,;:()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenize(value: string): string[] {
  return normalizeText(value)
    .split(' ')
    .filter((word) => word.length > 2 && !STOPWORDS.has(word));
}

export interface Match {
  entry: AssistantEntry;
  score: number;
}

/**
 * Puntúa cada respuesta contra la pregunta escrita.
 * Las palabras clave pesan más que el texto de la respuesta.
 */
export function rankEntries(query: string, entries: AssistantEntry[]): Match[] {
  const normalizedQuery = normalizeText(query);
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];

  return entries
    .map((entry) => {
      const variants = entry.questions.map(normalizeText);

      // Pregunta escrita casi igual a una de las variantes: gana por lejos.
      if (variants.some((variant) => variant === normalizedQuery)) {
        return { entry, score: 100 };
      }

      const keywords = entry.keywords.map(normalizeText);
      const variantText = variants.join(' ');
      const answerText = normalizeText(`${entry.answer} ${entry.example ?? ''}`);

      let score = 0;
      for (const token of tokens) {
        if (keywords.some((keyword) => keyword === token)) score += 4;
        else if (keywords.some((keyword) => keyword.includes(token))) score += 2.5;
        else if (variantText.includes(token)) score += 1.5;
        else if (answerText.includes(token)) score += 0.5;
      }

      // Una variante contenida entera en la pregunta también suma.
      if (variants.some((variant) => variant.length > 8 && normalizedQuery.includes(variant))) {
        score += 5;
      }

      return { entry, score };
    })
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score);
}

export interface AssistantReply {
  kind: 'respuesta' | 'no-se';
  entry?: AssistantEntry;
  /** Preguntas parecidas para ofrecer cuando no hay respuesta clara. */
  suggestions: AssistantEntry[];
}

/** Umbral de confianza: por debajo, preferimos decir que no sabemos. */
const CONFIDENCE = 4;

export function answer(query: string, entries: AssistantEntry[]): AssistantReply {
  const ranked = rankEntries(query, entries);
  const best = ranked[0];

  if (best && best.score >= CONFIDENCE) {
    return {
      kind: 'respuesta',
      entry: best.entry,
      suggestions: ranked.slice(1, 4).map((match) => match.entry),
    };
  }

  return {
    kind: 'no-se',
    suggestions: ranked.slice(0, 3).map((match) => match.entry),
  };
}
