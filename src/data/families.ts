import type { Family, FamilyId } from '@/types/chemistry';

/**
 * Familias químicas del curso.
 *
 * Este archivo es la fuente única de la tabla de grupos funcionales: notación,
 * fórmula general, terminación del nombre, molécula de ejemplo, uso cotidiano y
 * pregunta rápida. Si hay que corregir un dato químico, se corrige acá y cambia
 * en toda la aplicación.
 *
 * El color NO es decorativo: es el mismo en el laboratorio, en la tabla, en el
 * constructor y en el quiz, para que el estudiante asocie "ámbar = alcohol".
 */
export const FAMILIES: Family[] = [
  {
    id: 'alcano',
    name: 'Alcano',
    plural: 'Alcanos',
    color: '#38bdf8',
    generalFormula: 'CₙH₂ₙ₊₂',
    shortDescription: 'Sólo enlaces simples entre carbonos. Los más sencillos de todos.',
    functionalGroup: null,
    notation: 'C-C',
    suffix: '-ano',
    exampleMoleculeId: 'metano',
    everydayExample: 'Gas de la cocina, encendedores y bencina.',
    quickQuestion: {
      question: '¿Qué tipo de enlaces tiene un alcano entre sus carbonos?',
      options: ['Sólo simples', 'Al menos uno doble', 'Al menos uno triple', 'Ninguno'],
      correctIndex: 0,
      explanation:
        'Todos simples. Por eso se dice que están saturados: cada carbono tiene la máxima cantidad posible de hidrógenos.',
    },
  },
  {
    id: 'alqueno',
    name: 'Alqueno',
    plural: 'Alquenos',
    color: '#4ade80',
    generalFormula: 'CₙH₂ₙ',
    shortDescription: 'Tienen al menos un enlace doble entre carbonos.',
    functionalGroup: null,
    notation: 'C=C',
    suffix: '-eno',
    exampleMoleculeId: 'eteno',
    everydayExample: 'Gas que largan las frutas al madurar; base del plástico de las bolsas.',
    quickQuestion: {
      question: 'Un alqueno de 4 carbonos, ¿cuántos hidrógenos tiene?',
      options: ['8', '10', '6', '4'],
      correctIndex: 0,
      explanation:
        'La fórmula general del alqueno es CₙH₂ₙ, así que con n = 4 son 2×4 = 8 hidrógenos. El alcano de 4 carbonos tendría 10.',
    },
  },
  {
    id: 'alquino',
    name: 'Alquino',
    plural: 'Alquinos',
    color: '#a78bfa',
    generalFormula: 'CₙH₂ₙ₋₂',
    shortDescription: 'Tienen al menos un enlace triple entre carbonos.',
    functionalGroup: null,
    notation: 'C≡C',
    suffix: '-ino',
    exampleMoleculeId: 'etino',
    everydayExample: 'Soplete de soldadura oxiacetilénica.',
    quickQuestion: {
      question: '¿Por qué los alquinos tienen menos hidrógenos que los alcanos del mismo tamaño?',
      options: [
        'Porque el enlace triple ocupa tres lugares de cada carbono',
        'Porque tienen menos carbonos',
        'Porque el hidrógeno se evapora',
        'Porque tienen oxígeno',
      ],
      correctIndex: 0,
      explanation:
        'Cada carbono tiene cuatro enlaces. Si tres se van en el enlace triple con el otro carbono, queda uno solo libre para hidrógeno.',
    },
  },
  {
    id: 'alcohol',
    name: 'Alcohol',
    plural: 'Alcoholes',
    color: '#fbbf24',
    generalFormula: 'R-OH',
    shortDescription: 'Llevan el grupo hidroxilo (-OH) unido a un carbono.',
    functionalGroup: 'hidroxilo',
    notation: '-OH',
    suffix: '-ol',
    exampleMoleculeId: 'etanol',
    everydayExample: 'Geles desinfectantes y bebidas fermentadas.',
    quickQuestion: {
      question: '¿Alcanza con que una molécula tenga oxígeno para ser un alcohol?',
      options: [
        'No: el oxígeno tiene que estar en un grupo -OH unido a un carbono',
        'Sí, cualquier oxígeno sirve',
        'Sí, si además tiene más de dos carbonos',
        'No: además necesita nitrógeno',
      ],
      correctIndex: 0,
      explanation:
        'La acetona y el vinagre también tienen oxígeno y no son alcoholes. Lo que define al alcohol es el grupo -OH unido a un carbono.',
    },
  },
  {
    id: 'aldehido',
    name: 'Aldehído',
    plural: 'Aldehídos',
    color: '#fb923c',
    generalFormula: 'R-CHO',
    shortDescription: 'Grupo carbonilo (C=O) en un carbono del extremo de la cadena.',
    functionalGroup: 'carbonilo-terminal',
    notation: '-CHO',
    suffix: '-al',
    exampleMoleculeId: 'metanal',
    everydayExample: 'Conservación de muestras de laboratorio; aroma de vainilla y canela.',
    quickQuestion: {
      question: '¿Qué diferencia a un aldehído de una cetona?',
      options: [
        'La posición del C=O: en el aldehído está en el extremo',
        'El aldehído no tiene oxígeno',
        'El aldehído tiene un enlace triple',
        'El aldehído siempre tiene más carbonos',
      ],
      correctIndex: 0,
      explanation:
        'Es el mismo grupo carbonilo en las dos. Lo único que cambia es dónde está: en la punta es aldehído, en el medio es cetona.',
    },
  },
  {
    id: 'cetona',
    name: 'Cetona',
    plural: 'Cetonas',
    color: '#f472b6',
    generalFormula: 'R-CO-R′',
    shortDescription: 'Grupo carbonilo (C=O) en un carbono del medio de la cadena.',
    functionalGroup: 'carbonilo-interno',
    notation: '-CO-',
    suffix: '-ona',
    exampleMoleculeId: 'propanona',
    everydayExample: 'Quitaesmalte de uñas.',
    quickQuestion: {
      question: '¿Cuál es la cetona más chica que puede existir?',
      options: [
        'La de 3 carbonos (propanona)',
        'La de 2 carbonos',
        'La de 1 carbono',
        'La de 4 carbonos',
      ],
      correctIndex: 0,
      explanation:
        'El C=O necesita un carbono a cada lado, así que hacen falta tres como mínimo. Con dos, el grupo quedaría en un extremo y sería un aldehído.',
    },
  },
  {
    id: 'acido-carboxilico',
    name: 'Ácido carboxílico',
    plural: 'Ácidos carboxílicos',
    color: '#f87171',
    generalFormula: 'R-COOH',
    shortDescription: 'Llevan el grupo carboxilo (-COOH). Son los responsables del sabor ácido.',
    functionalGroup: 'carboxilo',
    notation: '-COOH',
    suffix: 'ácido …-oico',
    exampleMoleculeId: 'acido-etanoico',
    everydayExample: 'Vinagre y picadura de hormiga.',
    quickQuestion: {
      question: '¿Qué dos cosas junta el grupo carboxilo en un mismo carbono?',
      options: [
        'Un oxígeno con enlace doble y un grupo -OH',
        'Dos grupos -OH',
        'Un oxígeno y un nitrógeno',
        'Dos oxígenos con enlace doble',
      ],
      correctIndex: 0,
      explanation:
        'Un C=O y un -OH sobre el mismo carbono. Esa combinación hace que el hidrógeno del -OH se suelte con facilidad, y de ahí viene el carácter ácido.',
    },
  },
  {
    id: 'eter',
    name: 'Éter',
    plural: 'Éteres',
    color: '#22d3ee',
    generalFormula: 'R-O-R′',
    shortDescription: 'Un oxígeno haciendo de puente entre dos carbonos.',
    functionalGroup: 'eter',
    notation: '-O-',
    suffix: '…éter',
    exampleMoleculeId: 'dimetileter',
    everydayExample: 'Propelente de aerosoles y disolventes industriales.',
    quickQuestion: {
      question: 'El etanol y el dimetiléter son los dos C₂H₆O. ¿Cómo se llaman moléculas así?',
      options: ['Isómeros', 'Isótopos', 'Polímeros', 'Iones'],
      correctIndex: 0,
      explanation:
        'Isómeros: misma fórmula molecular, distinta estructura. En el etanol el oxígeno está en la punta con un H; en el éter, en el medio uniendo dos carbonos.',
    },
  },
  {
    id: 'ester',
    name: 'Éster',
    plural: 'Ésteres',
    color: '#a3e635',
    generalFormula: 'R-COO-R′',
    shortDescription: 'Nacen de un ácido más un alcohol. Dan el aroma a muchas frutas.',
    functionalGroup: 'ester',
    notation: '-COO-',
    suffix: '…-ato de …-ilo',
    exampleMoleculeId: 'acetato-de-etilo',
    everydayExample: 'Aroma frutal de caramelos, bebidas y frutas.',
    quickQuestion: {
      question: '¿De qué dos familias nace un éster?',
      options: [
        'De un ácido carboxílico y un alcohol',
        'De dos alcoholes',
        'De un alcano y un alqueno',
        'De una amina y una cetona',
      ],
      correctIndex: 0,
      explanation:
        'Un ácido carboxílico reacciona con un alcohol y se forma el éster. Por eso su grupo -COO- se parece tanto al carboxilo del ácido.',
    },
  },
  {
    id: 'amina',
    name: 'Amina',
    plural: 'Aminas',
    color: '#818cf8',
    generalFormula: 'R-NH₂',
    shortDescription: 'Llevan nitrógeno en el grupo amino (-NH₂).',
    functionalGroup: 'amino',
    notation: '-NH₂',
    suffix: '-amina',
    exampleMoleculeId: 'metilamina',
    everydayExample: 'Olor del pescado que perdió frescura.',
    quickQuestion: {
      question: '¿Cuántos enlaces forma el nitrógeno de una amina?',
      options: ['3', '4', '2', '1'],
      correctIndex: 0,
      explanation:
        'Tres. Por eso en el grupo -NH₂ el nitrógeno se une a un carbono y a dos hidrógenos: no llega a cuatro como el carbono.',
    },
  },
];

const FAMILY_MAP = new Map<FamilyId, Family>(FAMILIES.map((f) => [f.id, f]));

export function getFamily(id: FamilyId): Family {
  const family = FAMILY_MAP.get(id);
  if (!family) throw new Error(`Familia química desconocida: ${id}`);
  return family;
}

export function getFamilyColor(id: FamilyId): string {
  return getFamily(id).color;
}

/** Familias que se identifican por un grupo funcional, y no sólo por sus enlaces. */
export const FAMILIES_WITH_GROUP = FAMILIES.filter((family) => family.functionalGroup !== null);

/** Hidrocarburos: se distinguen por el tipo de enlace, no por un grupo funcional. */
export const HYDROCARBON_FAMILIES = FAMILIES.filter((family) => family.functionalGroup === null);
