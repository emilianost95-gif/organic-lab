import { VALENCE } from '@/types/chemistry';
import type { Bond, Element, StructureGraph } from '@/types/chemistry';

/**
 * Reglas de valencia.
 *
 * El carbono forma exactamente 4 enlaces, el nitrógeno 3, el oxígeno 2 y el
 * hidrógeno 1. Todo lo demás del proyecto se apoya en esto: los hidrógenos que
 * no se dibujan se DEDUCEN de acá, no se escriben a mano, así que es imposible
 * que un dato químico se contradiga con su estructura.
 */

/** Suma de los órdenes de enlace que salen de un átomo. */
export function bondOrderSum(atomId: string, bonds: Bond[]): number {
  return bonds
    .filter((bond) => bond.from === atomId || bond.to === atomId)
    .reduce((sum, bond) => sum + bond.order, 0);
}

/** Hidrógenos implícitos de un átomo: los que le faltan para completar su valencia. */
export function implicitHydrogens(element: Element, usedBonds: number): number {
  return Math.max(0, VALENCE[element] - usedBonds);
}

export interface ValenceError {
  atomId: string;
  element: Element;
  used: number;
  allowed: number;
  /** Explicación pensada para el estudiante, no para el programador. */
  message: string;
}

/**
 * Revisa que ningún átomo se pase de su valencia.
 * Lo usa el constructor de moléculas para explicar POR QUÉ algo no se puede.
 */
export function validateValences(graph: StructureGraph): ValenceError[] {
  const errors: ValenceError[] = [];

  for (const atom of graph.atoms) {
    const used = bondOrderSum(atom.id, graph.bonds) + atom.implicitH;
    const allowed = VALENCE[atom.element];
    if (used > allowed) {
      errors.push({
        atomId: atom.id,
        element: atom.element,
        used,
        allowed,
        message: `El ${elementName(atom.element)} forma ${allowed} ${
          allowed === 1 ? 'enlace' : 'enlaces'
        }. En esta estructura le estás pidiendo ${used}, y eso no puede existir.`,
      });
    }
  }

  return errors;
}

export function elementName(element: Element): string {
  switch (element) {
    case 'C':
      return 'carbono';
    case 'H':
      return 'hidrógeno';
    case 'O':
      return 'oxígeno';
    case 'N':
      return 'nitrógeno';
  }
}
