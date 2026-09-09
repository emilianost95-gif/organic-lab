import type { QuizAttempt, QuizQuestion } from '@/types/assessment';

/**
 * Lecturas del progreso: de los datos guardados a algo que sirva para estudiar.
 * Lógica pura, sin React.
 */

export interface TopicWeakness {
  topic: string;
  wrong: number;
  total: number;
  /** Porcentaje de error, para ordenar. */
  errorRate: number;
}

/**
 * Temas donde más se falló, sumando todos los intentos de quiz.
 * Sirve para decirle al estudiante qué conviene repasar antes de la prueba.
 */
export function weakTopics(
  attempts: QuizAttempt[],
  questions: QuizQuestion[],
  minimumAnswers = 1,
): TopicWeakness[] {
  const byTopic = new Map<string, { wrong: number; total: number }>();

  for (const attempt of attempts) {
    for (const answer of attempt.answers) {
      const question = questions.find((item) => item.id === answer.questionId);
      if (!question) continue;
      const entry = byTopic.get(question.topic) ?? { wrong: 0, total: 0 };
      entry.total += 1;
      if (!answer.correct) entry.wrong += 1;
      byTopic.set(question.topic, entry);
    }
  }

  return [...byTopic.entries()]
    .map(([topic, entry]) => ({
      topic,
      wrong: entry.wrong,
      total: entry.total,
      errorRate: entry.total === 0 ? 0 : entry.wrong / entry.total,
    }))
    .filter((item) => item.wrong > 0 && item.total >= minimumAnswers)
    .sort((a, b) => b.errorRate - a.errorRate || b.wrong - a.wrong);
}

/** Mejor porcentaje logrado en un nivel. */
export function bestPercentage(attempts: QuizAttempt[]): number {
  return attempts.reduce(
    (best, attempt) =>
      Math.max(best, attempt.total === 0 ? 0 : Math.round((attempt.score / attempt.total) * 100)),
    0,
  );
}

/** Fecha corta y legible: "9 sep, 21:30". */
export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString('es-CL', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}
