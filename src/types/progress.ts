/**
 * Progreso local del estudiante.
 *
 * IMPORTANTE: cero datos personales. No hay nombre, curso, RUT ni nota real.
 * Todo vive en localStorage del navegador y se puede borrar desde la app.
 */

import type { QuizAttempt } from './assessment';
import type { ModuleId, Reflection } from './learning';

export const PROGRESS_KEY = 'organic-lab:progress:v1';
export const PROGRESS_VERSION = 1 as const;

/** Nivel del estudiante según puntos acumulados. */
export type StudentLevel =
  | 'Aprendiz de laboratorio'
  | 'Explorador molecular'
  | 'Analista orgánico'
  | 'Químico orgánico';

export interface ProgressState {
  version: typeof PROGRESS_VERSION;
  /** ids de cápsulas completadas. */
  completedCapsules: string[];
  /** Reflexión "¿Qué aprendí?" por módulo. */
  reflections: Partial<Record<ModuleId, Reflection>>;
  quizAttempts: QuizAttempt[];
  /** Mejor puntaje del Desafío Orgánico. */
  challengeBest: number;
  challengeRuns: number;
  totalPoints: number;
  /** ids de moléculas abiertas en el Laboratorio. */
  exploredMolecules: string[];
  /** Últimas rutas visitadas, para "continuar donde quedaste". */
  lastCapsuleId: string | null;
  lastModuleId: ModuleId | null;
  /** ISO date de la primera vez que se usó la app. */
  startedAt: string;
}

export const EMPTY_PROGRESS: ProgressState = {
  version: PROGRESS_VERSION,
  completedCapsules: [],
  reflections: {},
  quizAttempts: [],
  challengeBest: 0,
  challengeRuns: 0,
  totalPoints: 0,
  exploredMolecules: [],
  lastCapsuleId: null,
  lastModuleId: null,
  startedAt: new Date().toISOString(),
};
