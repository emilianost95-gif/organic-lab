import type { FunctionalGroup, FunctionalGroupId } from '@/types/chemistry';

/**
 * Tabla de grupos funcionales.
 * En la Fase 3 esta misma tabla se muestra con buscador y filtros.
 */
export const FUNCTIONAL_GROUPS: FunctionalGroup[] = [
  {
    id: 'hidroxilo',
    name: 'Hidroxilo',
    notation: '-OH',
    family: 'alcohol',
    characteristic: 'Un oxígeno unido a un carbono y a un hidrógeno. Hace que la molécula se mezcle bien con agua.',
    exampleMoleculeId: 'etanol',
    everydayExample: 'Geles desinfectantes y bebidas fermentadas.',
  },
  {
    id: 'carbonilo-terminal',
    name: 'Carbonilo terminal',
    notation: '-CHO',
    family: 'aldehido',
    characteristic: 'Un oxígeno con enlace doble sobre un carbono del extremo de la cadena.',
    exampleMoleculeId: 'metanal',
    everydayExample: 'Conservación de muestras biológicas; aromas de vainilla y canela.',
  },
  {
    id: 'carbonilo-interno',
    name: 'Carbonilo interno',
    notation: '-CO-',
    family: 'cetona',
    characteristic: 'El mismo oxígeno con enlace doble, pero sobre un carbono del medio de la cadena.',
    exampleMoleculeId: 'propanona',
    everydayExample: 'Quitaesmalte de uñas.',
  },
  {
    id: 'carboxilo',
    name: 'Carboxilo',
    notation: '-COOH',
    family: 'acido-carboxilico',
    characteristic: 'Un mismo carbono con un oxígeno doble y un grupo -OH. Da el sabor ácido.',
    exampleMoleculeId: 'acido-etanoico',
    everydayExample: 'Vinagre y picadura de hormiga.',
  },
  {
    id: 'eter',
    name: 'Éter',
    notation: '-O-',
    family: 'eter',
    characteristic: 'Un oxígeno haciendo de puente entre dos carbonos.',
    exampleMoleculeId: 'dimetileter',
    everydayExample: 'Propelente de aerosoles y disolventes industriales.',
  },
  {
    id: 'ester',
    name: 'Éster',
    notation: '-COO-',
    family: 'ester',
    characteristic: 'Como el carboxilo, pero el segundo oxígeno sigue hacia otra cadena.',
    exampleMoleculeId: 'acetato-de-etilo',
    everydayExample: 'Aroma frutal de caramelos y bebidas.',
  },
  {
    id: 'amino',
    name: 'Amino',
    notation: '-NH₂',
    family: 'amina',
    characteristic: 'Un nitrógeno unido a la cadena. El nitrógeno forma tres enlaces, no cuatro.',
    exampleMoleculeId: 'metilamina',
    everydayExample: 'Olor del pescado que perdió frescura.',
  },
];

const GROUP_MAP = new Map<FunctionalGroupId, FunctionalGroup>(
  FUNCTIONAL_GROUPS.map((group) => [group.id, group]),
);

export function getFunctionalGroup(id: FunctionalGroupId): FunctionalGroup {
  const group = GROUP_MAP.get(id);
  if (!group) throw new Error(`Grupo funcional desconocido: ${id}`);
  return group;
}

/** Etiqueta corta para mostrar en botones: "Hidroxilo (-OH)". */
export function functionalGroupLabel(id: FunctionalGroupId): string {
  const group = getFunctionalGroup(id);
  return `${group.name} (${group.notation})`;
}
