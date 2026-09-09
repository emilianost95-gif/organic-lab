import { MOLECULES } from './molecules';
import { POINTS } from '@/engine/scoring';
import type { Challenge, Level } from '@/types/assessment';
import type { Molecule } from '@/types/chemistry';

/**
 * Desafíos del "Desafío Orgánico".
 *
 * Las respuestas NO se escriben: se leen de la molécula del catálogo. Así es
 * imposible que un desafío pida algo distinto de lo que el laboratorio enseña.
 */

/** De más simple a más difícil de identificar. */
const LEVEL_OF_MOLECULE: Record<string, Level> = {
  metano: 'principiante',
  etano: 'principiante',
  propano: 'principiante',
  butano: 'principiante',
  eteno: 'principiante',
  etino: 'principiante',

  metanol: 'intermedio',
  etanol: 'intermedio',
  metanal: 'intermedio',
  propanona: 'intermedio',
  metilpropano: 'intermedio',
  ciclohexano: 'intermedio',

  'acido-metanoico': 'avanzado',
  'acido-etanoico': 'avanzado',
  dimetileter: 'avanzado',
  'acetato-de-etilo': 'avanzado',
  metilamina: 'avanzado',
};

function bondTypeOf(molecule: Molecule): 'simple' | 'doble' | 'triple' {
  if (molecule.bondTypes.includes(3)) return 'triple';
  if (molecule.bondTypes.includes(2)) return 'doble';
  return 'simple';
}

function toChallenge(molecule: Molecule, level: Level): Challenge {
  return {
    id: `desafio-${molecule.id}`,
    level,
    moleculeId: molecule.id,
    points: 5 * POINTS.challengeFieldCorrect,
    answers: {
      carbonCount: molecule.carbonCount,
      chainType: molecule.chainType,
      bondType: bondTypeOf(molecule),
      functionalGroup: molecule.functionalGroup,
      family: molecule.family,
    },
  };
}

export const CHALLENGES: Challenge[] = MOLECULES.map((molecule) =>
  toChallenge(molecule, LEVEL_OF_MOLECULE[molecule.id] ?? 'avanzado'),
);

export function challengesForLevel(level: Level): Challenge[] {
  return CHALLENGES.filter((challenge) => challenge.level === level);
}
