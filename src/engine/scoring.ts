import type { StudentLevel } from '@/types/progress';

/**
 * Reglas de puntaje y niveles. Lógica pura: sin React, fácil de testear.
 */

export const POINTS = {
  capsuleCompleted: 10,
  checkQuestionCorrect: 5,
  quizCorrect: 10,
  challengeFieldCorrect: 8,
  moleculeExplored: 3,
  reflectionSaved: 15,
} as const;

interface LevelThreshold {
  level: StudentLevel;
  min: number;
  description: string;
}

export const LEVEL_THRESHOLDS: LevelThreshold[] = [
  {
    level: 'Aprendiz de laboratorio',
    min: 0,
    description: 'Estás empezando a reconocer las moléculas.',
  },
  {
    level: 'Explorador molecular',
    min: 150,
    description: 'Ya distinguís cadenas y tipos de enlace.',
  },
  {
    level: 'Analista orgánico',
    min: 400,
    description: 'Identificás grupos funcionales con seguridad.',
  },
  {
    level: 'Químico orgánico',
    min: 800,
    description: 'Dominás las familias y sus ejemplos cotidianos.',
  },
];

export function levelForPoints(points: number): LevelThreshold {
  let current = LEVEL_THRESHOLDS[0] as LevelThreshold;
  for (const threshold of LEVEL_THRESHOLDS) {
    if (points >= threshold.min) current = threshold;
  }
  return current;
}

/** Puntos que faltan para el próximo nivel, o null si ya está en el máximo. */
export function pointsToNextLevel(points: number): { needed: number; next: StudentLevel } | null {
  const next = LEVEL_THRESHOLDS.find((t) => t.min > points);
  return next ? { needed: next.min - points, next: next.level } : null;
}

export function percentage(part: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((part / total) * 100);
}
