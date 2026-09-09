import { M1_FUNDAMENTOS } from './m1-fundamentos';
import { M2_ENLACES } from './m2-enlaces';
import { M3_CADENAS } from './m3-cadenas';
import { M4_HIDROCARBUROS } from './m4-hidrocarburos';
import { M5_OXIGENADOS } from './m5-oxigenados';
import { M6_NITROGENADOS } from './m6-nitrogenados';
import type { Capsule, LearningModule, ModuleId } from '@/types/learning';
import type { FamilyId } from '@/types/chemistry';

/** Dónde se enseña cada familia, para enlazar la tabla con la ruta de aprendizaje. */
export const FAMILY_CAPSULE: Record<FamilyId, { moduleId: ModuleId; capsuleId: string }> = {
  alcano: { moduleId: 'hidrocarburos', capsuleId: 'alcanos' },
  alqueno: { moduleId: 'hidrocarburos', capsuleId: 'alquenos' },
  alquino: { moduleId: 'hidrocarburos', capsuleId: 'alquinos' },
  alcohol: { moduleId: 'oxigenados', capsuleId: 'alcoholes' },
  aldehido: { moduleId: 'oxigenados', capsuleId: 'aldehidos' },
  cetona: { moduleId: 'oxigenados', capsuleId: 'cetonas' },
  'acido-carboxilico': { moduleId: 'oxigenados', capsuleId: 'acidos-carboxilicos' },
  eter: { moduleId: 'oxigenados', capsuleId: 'eteres' },
  ester: { moduleId: 'oxigenados', capsuleId: 'esteres' },
  amina: { moduleId: 'nitrogenados', capsuleId: 'aminas' },
};

/** Ruta de aprendizaje completa, en orden. */
export const MODULES: LearningModule[] = [
  M1_FUNDAMENTOS,
  M2_ENLACES,
  M3_CADENAS,
  M4_HIDROCARBUROS,
  M5_OXIGENADOS,
  M6_NITROGENADOS,
];

export const ALL_CAPSULES: Capsule[] = MODULES.flatMap((module) => module.capsules);

export const TOTAL_CAPSULES = ALL_CAPSULES.length;

export function getModule(id: string): LearningModule | undefined {
  return MODULES.find((module) => module.id === id);
}

export interface CapsuleLocation {
  module: LearningModule;
  capsule: Capsule;
  index: number;
  previous: Capsule | undefined;
  next: Capsule | undefined;
}

/** Ubica una cápsula dentro de su módulo, con sus vecinas para navegar. */
export function locateCapsule(moduleId: string, capsuleId: string): CapsuleLocation | undefined {
  const module = getModule(moduleId);
  if (!module) return undefined;

  const index = module.capsules.findIndex((capsule) => capsule.id === capsuleId);
  const capsule = module.capsules[index];
  if (index < 0 || !capsule) return undefined;

  return {
    module,
    capsule,
    index,
    previous: module.capsules[index - 1],
    next: module.capsules[index + 1],
  };
}

/** Cuántas cápsulas de un módulo están completadas. */
export function completedInModule(module: LearningModule, completed: string[]): number {
  return module.capsules.filter((capsule) => completed.includes(capsule.id)).length;
}

/** Primera cápsula sin completar de todo el recorrido, para "continuar". */
export function nextPendingCapsule(
  completed: string[],
): { moduleId: ModuleId; capsuleId: string } | undefined {
  for (const module of MODULES) {
    const pending = module.capsules.find((capsule) => !completed.includes(capsule.id));
    if (pending) return { moduleId: module.id, capsuleId: pending.id };
  }
  return undefined;
}
