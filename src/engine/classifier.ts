import type { BondOrder, FamilyId, FunctionalGroupId, MoleculeSpec } from '@/types/chemistry';

/**
 * Clasificación química pura: de qué familia es una estructura.
 * Vive en el motor (y no en los datos) porque es una regla de la química,
 * no contenido editable.
 */

export const FAMILY_OF_GROUP: Record<FunctionalGroupId, FamilyId> = {
  hidroxilo: 'alcohol',
  'carbonilo-terminal': 'aldehido',
  'carbonilo-interno': 'cetona',
  carboxilo: 'acido-carboxilico',
  eter: 'eter',
  ester: 'ester',
  amino: 'amina',
};

/** El grupo funcional manda; si no hay, decide el tipo de enlace. */
export function familyForSpec(spec: MoleculeSpec): FamilyId {
  if (spec.functionalGroup) return FAMILY_OF_GROUP[spec.functionalGroup];
  return hydrocarbonFamily(spec.bondOrder);
}

export function hydrocarbonFamily(order: BondOrder): FamilyId {
  if (order === 3) return 'alquino';
  if (order === 2) return 'alqueno';
  return 'alcano';
}

/** Los grupos que se insertan en la cadena principal en vez de colgar de ella. */
export function isChainGroup(group: FunctionalGroupId | null): boolean {
  return group === 'eter' || group === 'ester';
}

/** Los grupos que sólo pueden ir en un carbono del extremo. */
export function isTerminalGroup(group: FunctionalGroupId | null): boolean {
  return group === 'carbonilo-terminal' || group === 'carboxilo';
}
