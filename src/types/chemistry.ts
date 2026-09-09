/**
 * Modelo químico del proyecto.
 *
 * Idea central: una molécula NO es un dibujo, es un GRAFO de átomos y enlaces.
 * De ese grafo salen el visor 2D, el constructor, el quiz y el desafío,
 * así que el dato químico se escribe una sola vez.
 */

/** Elementos que cubre el curso de enseñanza media. */
export type Element = 'C' | 'H' | 'O' | 'N';

/** Orden de enlace: 1 = simple, 2 = doble, 3 = triple. */
export type BondOrder = 1 | 2 | 3;

/** Valencia (cantidad de enlaces que forma cada elemento). */
export const VALENCE: Record<Element, number> = {
  C: 4,
  H: 1,
  O: 2,
  N: 3,
};

export type ChainType = 'lineal' | 'ramificada' | 'ciclica';

/** Familia química a la que pertenece una molécula. */
export type FamilyId =
  | 'alcano'
  | 'alqueno'
  | 'alquino'
  | 'alcohol'
  | 'aldehido'
  | 'cetona'
  | 'acido-carboxilico'
  | 'eter'
  | 'ester'
  | 'amina';

/** Grupo funcional: el "átomo o conjunto de átomos" que define el comportamiento. */
export type FunctionalGroupId =
  | 'hidroxilo'
  | 'carbonilo-terminal'
  | 'carbonilo-interno'
  | 'carboxilo'
  | 'eter'
  | 'ester'
  | 'amino';

// ---------------------------------------------------------------------------
// Estructura
// ---------------------------------------------------------------------------

export interface Atom {
  id: string;
  element: Element;
  /** Coordenadas 2D en unidades arbitrarias; el visor las escala. */
  x: number;
  y: number;
  /** Hidrógenos que existen pero no se dibujan (notación esqueletal). */
  implicitH: number;
  /** Marca los átomos que forman el grupo funcional, para resaltarlos. */
  inFunctionalGroup?: boolean;
}

export interface Bond {
  from: string;
  to: string;
  order: BondOrder;
  inFunctionalGroup?: boolean;
}

export interface StructureGraph {
  atoms: Atom[];
  bonds: Bond[];
}

// ---------------------------------------------------------------------------
// Molécula
// ---------------------------------------------------------------------------

export interface Molecule {
  id: string;
  /** Nombre IUPAC o el de uso más común en el curso. */
  name: string;
  /** Nombre popular, si tiene (ej. "alcohol etílico"). */
  commonName?: string;
  /** Fórmula molecular: C2H6O */
  molecularFormula: string;
  /** Fórmula semidesarrollada: CH3-CH2-OH */
  condensedFormula: string;
  carbonCount: number;
  family: FamilyId;
  functionalGroup: FunctionalGroupId | null;
  /** Órdenes de enlace presentes entre carbonos, para filtrar y preguntar. */
  bondTypes: BondOrder[];
  chainType: ChainType;
  /** Una frase: dónde aparece en la vida diaria. */
  everydayUse: string;
  /** Nota de seguridad/manipulación cuando corresponde. Nunca instrucciones de experimentos. */
  safetyNote?: string;
  structure: StructureGraph;
  /**
   * Dibujar los hidrógenos en el visor 2D. Se apaga en las estructuras
   * cíclicas, donde la fórmula semidesarrollada se lee mejor sin ellos.
   */
  displayHydrogens?: boolean;
  /** Archivo .mol en /public/molfiles para la vista 3D opcional (Fase 4). */
  mol3dFile?: string;
}

// ---------------------------------------------------------------------------
// Catálogos
// ---------------------------------------------------------------------------

/**
 * Pregunta de opción múltiple con explicación obligatoria.
 * Es la base de las preguntas rápidas de la tabla y de las de comprensión.
 */
export interface QuickQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  /** Nunca decimos sólo "incorrecto": siempre explicamos el porqué. */
  explanation: string;
}

export interface Family {
  id: FamilyId;
  name: string;
  plural: string;
  /** Color semántico de la familia; se usa como variable CSS, no como clase. */
  color: string;
  generalFormula: string;
  shortDescription: string;
  functionalGroup: FunctionalGroupId | null;
  /** Notación que la identifica: "-OH", "C=C", "sólo enlaces simples". */
  notation: string;
  /** Terminación del nombre: -ano, -ol, -ona… */
  suffix: string;
  exampleMoleculeId: string;
  /** Dónde se la encuentra en la vida diaria, en una frase. */
  everydayExample: string;
  /** Pregunta rápida que aparece al abrir la fila en la tabla. */
  quickQuestion: QuickQuestion;
}

export interface FunctionalGroup {
  id: FunctionalGroupId;
  name: string;
  /** Notación del grupo: -OH, -CHO, -COOH ... */
  notation: string;
  family: FamilyId;
  characteristic: string;
  exampleMoleculeId: string;
  everydayExample: string;
}

// ---------------------------------------------------------------------------
// Constructor de moléculas (Fase 5)
// ---------------------------------------------------------------------------

/** Lo que el estudiante elige en "Construye tu molécula". */
export interface MoleculeSpec {
  carbonCount: number;
  bondOrder: BondOrder;
  /** Posición del enlace múltiple (1 = entre C1 y C2). */
  bondPosition: number;
  functionalGroup: FunctionalGroupId | null;
  /** Posición del grupo funcional en la cadena. */
  groupPosition: number;
}

/** Resultado de validar una construcción: o sale bien, o explica por qué no. */
export type BuildResult =
  | { ok: true; molecule: Molecule }
  | { ok: false; reason: string; explanation: string };
