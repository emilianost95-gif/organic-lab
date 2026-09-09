/**
 * Evaluación: quiz por niveles y Desafío Orgánico.
 *
 * Regla del proyecto: toda respuesta —correcta o incorrecta— viene con
 * explicación. El campo `explanation` es obligatorio en todos los tipos.
 */

import type { ChainType, FamilyId, FunctionalGroupId } from './chemistry';

export type Level = 'principiante' | 'intermedio' | 'avanzado';

export const LEVELS: Level[] = ['principiante', 'intermedio', 'avanzado'];

// ---------------------------------------------------------------------------
// Preguntas de quiz (unión discriminada por tipo)
// ---------------------------------------------------------------------------

export type QuizQuestion =
  | MultipleChoiceQuestion
  | TrueFalseQuestion
  | IdentifyGroupQuestion
  | IdentifyMoleculeQuestion
  | MatchQuestion;

interface QuestionBase {
  id: string;
  level: Level;
  /** Tema al que pertenece, para el reporte del Modo Profesor. */
  topic: string;
  /** Explicación que se muestra siempre, acierte o no. */
  explanation: string;
}

export interface MultipleChoiceQuestion extends QuestionBase {
  type: 'alternativas';
  question: string;
  options: string[];
  correctIndex: number;
}

export interface TrueFalseQuestion extends QuestionBase {
  type: 'verdadero-falso';
  statement: string;
  answer: boolean;
}

export interface IdentifyGroupQuestion extends QuestionBase {
  type: 'identificar-grupo';
  moleculeId: string;
  options: FunctionalGroupId[];
  answer: FunctionalGroupId;
}

export interface IdentifyMoleculeQuestion extends QuestionBase {
  type: 'identificar-molecula';
  moleculeId: string;
  options: string[];
  correctIndex: number;
}

export interface MatchQuestion extends QuestionBase {
  type: 'relacionar';
  question: string;
  pairs: { concept: string; example: string }[];
}

// ---------------------------------------------------------------------------
// Desafío Orgánico
// ---------------------------------------------------------------------------

/** El estudiante recibe una molécula y responde las 5 dimensiones. */
export interface Challenge {
  id: string;
  level: Level;
  moleculeId: string;
  points: number;
  answers: {
    carbonCount: number;
    chainType: ChainType;
    bondType: 'simple' | 'doble' | 'triple';
    functionalGroup: FunctionalGroupId | null;
    family: FamilyId;
  };
}

export type ChallengeField = keyof Challenge['answers'];

// ---------------------------------------------------------------------------
// Resultados
// ---------------------------------------------------------------------------

export interface AnsweredQuestion {
  questionId: string;
  correct: boolean;
  /** Índice, booleano o id elegido, según el tipo de pregunta. */
  given: string | number | boolean | null;
}

export interface QuizAttempt {
  level: Level;
  score: number;
  total: number;
  /** ISO date. */
  date: string;
  answers: AnsweredQuestion[];
}
