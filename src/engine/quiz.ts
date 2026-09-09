import type { AnsweredQuestion, Level, QuizQuestion } from '@/types/assessment';

/**
 * Selección y corrección de preguntas. Lógica pura, sin React.
 */

/** Mezcla sin modificar el arreglo original (Fisher-Yates). */
export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const a = copy[i] as T;
    const b = copy[j] as T;
    copy[i] = b;
    copy[j] = a;
  }
  return copy;
}

export function questionsForLevel(
  questions: QuizQuestion[],
  level: Level,
  count?: number,
): QuizQuestion[] {
  const pool = shuffle(questions.filter((question) => question.level === level));
  return count ? pool.slice(0, count) : pool;
}

/** ¿La respuesta dada es la correcta? Cada tipo se corrige a su manera. */
export function isCorrect(question: QuizQuestion, given: AnsweredQuestion['given']): boolean {
  switch (question.type) {
    case 'alternativas':
    case 'identificar-molecula':
      return given === question.correctIndex;
    case 'verdadero-falso':
      return given === question.answer;
    case 'identificar-grupo':
      return given === question.answer;
    case 'relacionar':
      // Las relaciones se corrigen enteras en el componente y llegan ya resueltas.
      return given === true;
    default:
      return false;
  }
}

export interface QuizSummary {
  score: number;
  total: number;
  percentage: number;
  correct: AnsweredQuestion[];
  wrong: AnsweredQuestion[];
  /** Temas donde hubo más errores, para sugerir repaso. */
  weakTopics: string[];
}

export function summarize(questions: QuizQuestion[], answers: AnsweredQuestion[]): QuizSummary {
  const correct = answers.filter((answer) => answer.correct);
  const wrong = answers.filter((answer) => !answer.correct);

  const topicErrors = new Map<string, number>();
  for (const answer of wrong) {
    const question = questions.find((item) => item.id === answer.questionId);
    if (!question) continue;
    topicErrors.set(question.topic, (topicErrors.get(question.topic) ?? 0) + 1);
  }

  return {
    score: correct.length,
    total: questions.length,
    percentage: questions.length === 0 ? 0 : Math.round((correct.length / questions.length) * 100),
    correct,
    wrong,
    weakTopics: [...topicErrors.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([topic]) => topic)
      .slice(0, 3),
  };
}

/** Mensaje de cierre según el porcentaje. Ni humillante ni falsamente elogioso. */
export function feedbackFor(percentage: number): string {
  if (percentage === 100) return 'Perfecto: no se te escapó ninguna.';
  if (percentage >= 80) return 'Muy bien. Repasá sólo lo que fallaste y queda listo.';
  if (percentage >= 60) return 'Vas bien, pero hay temas para repasar antes de la prueba.';
  if (percentage >= 40) return 'Se entiende la idea general, pero conviene volver a los módulos.';
  return 'Todavía no. Volvé a la ruta de aprendizaje y después probá de nuevo.';
}
