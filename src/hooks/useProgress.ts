import { useSyncExternalStore } from 'react';
import { POINTS } from '@/engine/scoring';
import type { QuizAttempt } from '@/types/assessment';
import type { ModuleId, Reflection } from '@/types/learning';
import { EMPTY_PROGRESS, PROGRESS_KEY, PROGRESS_VERSION } from '@/types/progress';
import type { ProgressState } from '@/types/progress';

/**
 * Store de progreso.
 *
 * Es un store externo mínimo (patrón useSyncExternalStore) en vez de un
 * Context: así cualquier componente lee el mismo estado sin envolver el árbol
 * y sin renders de más. Todo se persiste en localStorage y no guarda ningún
 * dato personal.
 */

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return { ...EMPTY_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    // Si la versión no coincide, empezamos limpio en vez de romper la app.
    if (parsed.version !== PROGRESS_VERSION) return { ...EMPTY_PROGRESS };
    return { ...EMPTY_PROGRESS, ...parsed, version: PROGRESS_VERSION };
  } catch {
    // Modo incógnito o almacenamiento bloqueado: la app sigue funcionando.
    return { ...EMPTY_PROGRESS };
  }
}

let state: ProgressState = load();
const listeners = new Set<() => void>();

function persist(): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(state));
  } catch {
    /* sin almacenamiento: el progreso vive sólo en memoria */
  }
}

function update(mutator: (prev: ProgressState) => ProgressState): void {
  state = mutator(state);
  persist();
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): ProgressState {
  return state;
}

function addUnique(list: string[], value: string): string[] {
  return list.includes(value) ? list : [...list, value];
}

export const progressActions = {
  completeCapsule(capsuleId: string, moduleId: ModuleId): void {
    if (
      state.completedCapsules.includes(capsuleId) &&
      state.lastCapsuleId === capsuleId &&
      state.lastModuleId === moduleId
    ) {
      return;
    }
    update((prev) =>
      prev.completedCapsules.includes(capsuleId)
        ? { ...prev, lastCapsuleId: capsuleId, lastModuleId: moduleId }
        : {
            ...prev,
            completedCapsules: [...prev.completedCapsules, capsuleId],
            totalPoints: prev.totalPoints + POINTS.capsuleCompleted,
            lastCapsuleId: capsuleId,
            lastModuleId: moduleId,
          },
    );
  },

  setPosition(capsuleId: string | null, moduleId: ModuleId | null): void {
    // Si no cambió nada no tocamos el estado: evita renders en cadena.
    if (state.lastCapsuleId === capsuleId && state.lastModuleId === moduleId) return;
    update((prev) => ({ ...prev, lastCapsuleId: capsuleId, lastModuleId: moduleId }));
  },

  addPoints(points: number): void {
    update((prev) => ({ ...prev, totalPoints: prev.totalPoints + points }));
  },

  exploreMolecule(moleculeId: string): void {
    update((prev) =>
      prev.exploredMolecules.includes(moleculeId)
        ? prev
        : {
            ...prev,
            exploredMolecules: addUnique(prev.exploredMolecules, moleculeId),
            totalPoints: prev.totalPoints + POINTS.moleculeExplored,
          },
    );
  },

  saveReflection(moduleId: ModuleId, reflection: Omit<Reflection, 'savedAt'>): void {
    update((prev) => {
      const isNew = !prev.reflections[moduleId];
      return {
        ...prev,
        reflections: {
          ...prev.reflections,
          [moduleId]: { ...reflection, savedAt: new Date().toISOString() },
        },
        totalPoints: prev.totalPoints + (isNew ? POINTS.reflectionSaved : 0),
      };
    });
  },

  recordQuizAttempt(attempt: QuizAttempt): void {
    update((prev) => ({
      ...prev,
      quizAttempts: [...prev.quizAttempts, attempt],
      totalPoints: prev.totalPoints + attempt.score * POINTS.quizCorrect,
    }));
  },

  recordChallenge(score: number): void {
    update((prev) => ({
      ...prev,
      challengeRuns: prev.challengeRuns + 1,
      challengeBest: Math.max(prev.challengeBest, score),
      totalPoints: prev.totalPoints + score,
    }));
  },

  reset(): void {
    update(() => ({ ...EMPTY_PROGRESS, startedAt: new Date().toISOString() }));
  },
};

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
