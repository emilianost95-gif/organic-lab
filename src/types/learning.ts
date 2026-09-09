/**
 * Contenido educativo: módulos, cápsulas y actividades.
 *
 * El tipo Capsule obliga a que cada concepto traiga los bloques pedagógicos
 * pedidos (explicación, ejemplo cotidiano, fórmula, moléculas, actividad y
 * pregunta de comprensión). Si falta uno, TypeScript no compila.
 */

import type { FamilyId, FunctionalGroupId, QuickQuestion } from './chemistry';

export type ModuleId =
  | 'fundamentos'
  | 'enlaces'
  | 'cadenas'
  | 'hidrocarburos'
  | 'oxigenados'
  | 'nitrogenados';

export interface LearningModule {
  id: ModuleId;
  order: number;
  title: string;
  subtitle: string;
  /** Qué va a poder hacer el estudiante al terminar. */
  objective: string;
  /** Color de acento del módulo (variable CSS). */
  color: string;
  capsules: Capsule[];
}

export interface Capsule {
  id: string;
  title: string;
  /** 1) Explicación sencilla, 2 a 4 frases. Nada de muros de texto. */
  explanation: string;
  /** 2) Ejemplo cotidiano concreto. */
  everydayExample: string;
  /** 3) Fórmula general, cuando el concepto la tiene. */
  generalFormula?: string;
  /** 4) y 5) Ejemplos de moléculas: se muestran con su estructura. */
  moleculeIds: string[];
  /** 6) Actividad interactiva. */
  activity: Activity;
  /** 7) Pregunta para comprobar comprensión. */
  checkQuestion: CheckQuestion;
  /** Dato al margen para enganchar ("¿Sabías que...?"). */
  didYouKnow?: string;
}

// ---------------------------------------------------------------------------
// Actividades interactivas (unión discriminada)
// ---------------------------------------------------------------------------

export type Activity =
  | CountCarbonsActivity
  | IdentifyGroupActivity
  | ClassifyActivity
  | ExploreMoleculeActivity
  | OrderActivity;

interface ActivityBase {
  prompt: string;
  /** Se muestra al resolver bien, para consolidar el concepto. */
  successMessage: string;
}

export interface CountCarbonsActivity extends ActivityBase {
  kind: 'contar-carbonos';
  moleculeId: string;
  answer: number;
}

export interface IdentifyGroupActivity extends ActivityBase {
  kind: 'identificar-grupo';
  moleculeId: string;
  answer: FunctionalGroupId;
  options: FunctionalGroupId[];
}

export interface ClassifyActivity extends ActivityBase {
  kind: 'clasificar';
  items: { moleculeId: string; family: FamilyId }[];
  families: FamilyId[];
}

export interface ExploreMoleculeActivity extends ActivityBase {
  kind: 'explorar-molecula';
  moleculeId: string;
  /** Átomos que el estudiante tiene que encontrar haciendo clic. */
  targets: { atomId: string; hint: string }[];
}

export interface OrderActivity extends ActivityBase {
  kind: 'ordenar';
  items: string[];
  /** Orden correcto expresado como índices de `items`. */
  correctOrder: number[];
}

// ---------------------------------------------------------------------------
// Comprobación de comprensión
// ---------------------------------------------------------------------------

/** Misma forma que la pregunta rápida de la tabla de grupos funcionales. */
export type CheckQuestion = QuickQuestion;

// ---------------------------------------------------------------------------
// "¿Qué aprendí?" — reflexión de cierre de módulo
// ---------------------------------------------------------------------------

export interface Reflection {
  entendi: string;
  costo: string;
  vidaReal: string;
  /** ISO date. */
  savedAt: string;
}

// ---------------------------------------------------------------------------
// Asistente educativo
// ---------------------------------------------------------------------------

export interface AssistantEntry {
  id: string;
  /** Formas en que un estudiante podría escribir la pregunta. */
  questions: string[];
  /** Palabras que identifican el tema; pesan más que el resto del texto. */
  keywords: string[];
  answer: string;
  /** Ejemplo cotidiano, si ayuda. */
  example?: string;
  /** A dónde ir para estudiarlo en serio. */
  link?: { label: string; to: string };
  /** Para agrupar las sugerencias. */
  category: 'fundamentos' | 'enlaces' | 'familias' | 'moleculas' | 'diferencias' | 'nomenclatura';
}

// ---------------------------------------------------------------------------
// Vida cotidiana
// ---------------------------------------------------------------------------

export interface EverydayExample {
  id: string;
  title: string;
  moleculeId: string;
  where: string;
  explanation: string;
  category: 'casa' | 'alimentos' | 'salud-higiene' | 'energia' | 'materiales';
}
