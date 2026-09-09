import { buildRing, buildStructure } from '@/engine/layout2d';
import type { StructureSpec } from '@/engine/layout2d';
import { carbonCount, molecularFormula } from '@/engine/formula';
import type { Molecule, StructureGraph } from '@/types/chemistry';

/**
 * Catálogo de moléculas del curso.
 *
 * La fórmula molecular y la cantidad de carbonos NO se escriben: se calculan
 * desde la estructura. Si la estructura está mal, la fórmula sale mal y salta
 * en la verificación; es imposible que el dato y el dibujo se contradigan.
 */

type MoleculeInput = Omit<Molecule, 'molecularFormula' | 'carbonCount' | 'structure'> &
  ({ spec: StructureSpec; graph?: never } | { graph: StructureGraph; spec?: never });

function createMolecule({ spec, graph, ...meta }: MoleculeInput): Molecule {
  const structure = graph ?? buildStructure(spec);
  return {
    ...meta,
    structure,
    molecularFormula: molecularFormula(structure),
    carbonCount: carbonCount(structure),
  };
}

export const MOLECULES: Molecule[] = [
  // --- Alcanos ------------------------------------------------------------
  createMolecule({
    id: 'metano',
    name: 'Metano',
    commonName: 'Gas natural (componente principal)',
    condensedFormula: 'CH4',
    family: 'alcano',
    functionalGroup: null,
    bondTypes: [1],
    chainType: 'lineal',
    everydayUse:
      'Es el componente principal del gas natural que llega a las cocinas y calefones.',
    spec: { backbone: ['C'] },
  }),
  createMolecule({
    id: 'etano',
    name: 'Etano',
    condensedFormula: 'CH3-CH3',
    family: 'alcano',
    functionalGroup: null,
    bondTypes: [1],
    chainType: 'lineal',
    everydayUse: 'Aparece junto al metano en el gas natural, en menor cantidad.',
    spec: { backbone: ['C', 'C'] },
  }),
  createMolecule({
    id: 'propano',
    name: 'Propano',
    condensedFormula: 'CH3-CH2-CH3',
    family: 'alcano',
    functionalGroup: null,
    bondTypes: [1],
    chainType: 'lineal',
    everydayUse: 'Es uno de los gases de los balones que se usan para cocinar y calefaccionar.',
    spec: { backbone: ['C', 'C', 'C'] },
  }),
  createMolecule({
    id: 'butano',
    name: 'Butano',
    condensedFormula: 'CH3-CH2-CH2-CH3',
    family: 'alcano',
    functionalGroup: null,
    bondTypes: [1],
    chainType: 'lineal',
    everydayUse: 'Es el gas de los encendedores y también viene en balones para cocinar.',
    spec: { backbone: ['C', 'C', 'C', 'C'] },
  }),

  createMolecule({
    id: 'metilpropano',
    name: '2-metilpropano',
    commonName: 'Isobutano',
    condensedFormula: 'CH3-CH(CH3)-CH3',
    family: 'alcano',
    functionalGroup: null,
    bondTypes: [1],
    chainType: 'ramificada',
    everydayUse:
      'Se usa como gas refrigerante en heladeras modernas y como propelente en aerosoles.',
    spec: { backbone: ['C', 'C', 'C'], branches: [{ at: 1, element: 'C' }] },
  }),
  createMolecule({
    id: 'ciclohexano',
    name: 'Ciclohexano',
    condensedFormula: 'C6H12 (anillo de 6 carbonos)',
    family: 'alcano',
    functionalGroup: null,
    bondTypes: [1],
    chainType: 'ciclica',
    everydayUse:
      'Se usa como disolvente industrial y es la base de muchos plásticos, entre ellos el nylon.',
    displayHydrogens: false,
    graph: buildRing(6),
  }),

  // --- Alqueno y alquino --------------------------------------------------
  createMolecule({
    id: 'eteno',
    name: 'Eteno',
    commonName: 'Etileno',
    condensedFormula: 'CH2=CH2',
    family: 'alqueno',
    functionalGroup: null,
    bondTypes: [1, 2],
    chainType: 'lineal',
    everydayUse:
      'Las frutas lo liberan naturalmente cuando maduran: por eso un plátano maduro apura la maduración de los que están al lado.',
    spec: { backbone: ['C', 'C'], bonds: [{ at: 0, order: 2 }] },
  }),
  createMolecule({
    id: 'etino',
    name: 'Etino',
    commonName: 'Acetileno',
    condensedFormula: 'CH≡CH',
    family: 'alquino',
    functionalGroup: null,
    bondTypes: [1, 3],
    chainType: 'lineal',
    everydayUse:
      'Es el gas que usan los sopletes de soldadura oxiacetilénica porque su llama alcanza temperaturas muy altas.',
    spec: { backbone: ['C', 'C'], bonds: [{ at: 0, order: 3 }] },
  }),

  // --- Alcoholes ----------------------------------------------------------
  createMolecule({
    id: 'metanol',
    name: 'Metanol',
    commonName: 'Alcohol metílico',
    condensedFormula: 'CH3-OH',
    family: 'alcohol',
    functionalGroup: 'hidroxilo',
    bondTypes: [1],
    chainType: 'lineal',
    everydayUse: 'Se usa como disolvente industrial y como combustible.',
    safetyNote:
      'Es tóxico: no es el alcohol de las bebidas ni sirve para uso doméstico, aunque se parezca al etanol.',
    spec: { backbone: ['C', 'O'], fgBackbone: [1] },
  }),
  createMolecule({
    id: 'etanol',
    name: 'Etanol',
    commonName: 'Alcohol etílico',
    condensedFormula: 'CH3-CH2-OH',
    family: 'alcohol',
    functionalGroup: 'hidroxilo',
    bondTypes: [1],
    chainType: 'lineal',
    everydayUse:
      'Es el alcohol de los geles desinfectantes y el que se forma en la fermentación de las bebidas alcohólicas.',
    spec: { backbone: ['C', 'C', 'O'], fgBackbone: [2] },
  }),

  // --- Aldehído y cetona --------------------------------------------------
  createMolecule({
    id: 'metanal',
    name: 'Metanal',
    commonName: 'Formaldehído',
    condensedFormula: 'H-CHO',
    family: 'aldehido',
    functionalGroup: 'carbonilo-terminal',
    bondTypes: [1, 2],
    chainType: 'lineal',
    everydayUse:
      'Disuelto en agua se usa para conservar muestras biológicas, como las de los laboratorios del colegio.',
    safetyNote: 'Es irritante: en los laboratorios se manipula siempre en lugares ventilados.',
    spec: {
      backbone: ['C'],
      branches: [{ at: 0, element: 'O', order: 2, fg: true }],
      fgBackbone: [0],
    },
  }),
  createMolecule({
    id: 'propanona',
    name: 'Propanona',
    commonName: 'Acetona',
    condensedFormula: 'CH3-CO-CH3',
    family: 'cetona',
    functionalGroup: 'carbonilo-interno',
    bondTypes: [1, 2],
    chainType: 'lineal',
    everydayUse: 'Es el principal componente del quitaesmalte de uñas.',
    spec: {
      backbone: ['C', 'C', 'C'],
      branches: [{ at: 1, element: 'O', order: 2, fg: true }],
      fgBackbone: [1],
    },
  }),

  // --- Ácidos carboxílicos ------------------------------------------------
  createMolecule({
    id: 'acido-metanoico',
    name: 'Ácido metanoico',
    commonName: 'Ácido fórmico',
    condensedFormula: 'H-COOH',
    family: 'acido-carboxilico',
    functionalGroup: 'carboxilo',
    bondTypes: [1, 2],
    chainType: 'lineal',
    everydayUse:
      'Es la sustancia que inyectan las hormigas cuando pican, y de ahí viene su nombre: formica es "hormiga" en latín.',
    spec: {
      backbone: ['C', 'O'],
      branches: [{ at: 0, element: 'O', order: 2, fg: true }],
      fgBackbone: [0, 1],
    },
  }),
  createMolecule({
    id: 'acido-etanoico',
    name: 'Ácido etanoico',
    commonName: 'Ácido acético',
    condensedFormula: 'CH3-COOH',
    family: 'acido-carboxilico',
    functionalGroup: 'carboxilo',
    bondTypes: [1, 2],
    chainType: 'lineal',
    everydayUse: 'Disuelto en agua es el vinagre: el sabor ácido de la ensalada viene de acá.',
    spec: {
      backbone: ['C', 'C', 'O'],
      branches: [{ at: 1, element: 'O', order: 2, fg: true }],
      fgBackbone: [1, 2],
    },
  }),

  // --- Éter y éster -------------------------------------------------------
  createMolecule({
    id: 'dimetileter',
    name: 'Dimetiléter',
    condensedFormula: 'CH3-O-CH3',
    family: 'eter',
    functionalGroup: 'eter',
    bondTypes: [1],
    chainType: 'lineal',
    everydayUse: 'Se usa como propelente en aerosoles y como combustible alternativo.',
    spec: { backbone: ['C', 'O', 'C'], fgBackbone: [1] },
  }),
  createMolecule({
    id: 'acetato-de-etilo',
    name: 'Acetato de etilo',
    condensedFormula: 'CH3-COO-CH2-CH3',
    family: 'ester',
    functionalGroup: 'ester',
    bondTypes: [1, 2],
    chainType: 'lineal',
    everydayUse:
      'Da olor a fruta: está presente en el aroma de la manzana y el plátano, y también en quitaesmaltes.',
    spec: {
      backbone: ['C', 'C', 'O', 'C', 'C'],
      branches: [{ at: 1, element: 'O', order: 2, fg: true }],
      fgBackbone: [1, 2],
    },
  }),

  // --- Amina --------------------------------------------------------------
  createMolecule({
    id: 'metilamina',
    name: 'Metilamina',
    condensedFormula: 'CH3-NH2',
    family: 'amina',
    functionalGroup: 'amino',
    bondTypes: [1],
    chainType: 'lineal',
    everydayUse:
      'Las aminas son las responsables del olor característico del pescado cuando no está fresco.',
    spec: { backbone: ['C', 'N'], fgBackbone: [1] },
  }),
];

const MOLECULE_MAP = new Map<string, Molecule>(MOLECULES.map((m) => [m.id, m]));

export function getMolecule(id: string): Molecule {
  const molecule = MOLECULE_MAP.get(id);
  if (!molecule) throw new Error(`Molécula desconocida: ${id}`);
  return molecule;
}

export function findMolecule(id: string): Molecule | undefined {
  return MOLECULE_MAP.get(id);
}
