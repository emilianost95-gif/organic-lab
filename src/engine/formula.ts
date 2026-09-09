import type { Atom, Element, StructureGraph } from '@/types/chemistry';

/**
 * Fórmula molecular calculada DESDE el grafo (nunca escrita a mano).
 * Orden de Hill, que es el que se usa en química: primero C, después H y
 * después el resto en orden alfabético.
 */

const HILL_ORDER: Element[] = ['C', 'H', 'N', 'O'];

export function countAtoms(graph: StructureGraph): Record<Element, number> {
  const counts: Record<Element, number> = { C: 0, H: 0, O: 0, N: 0 };
  for (const atom of graph.atoms) {
    counts[atom.element] += 1;
    counts.H += atom.implicitH;
  }
  return counts;
}

/** Ej: "C2H6O". Los subíndices los aplica el componente <Formula>. */
export function molecularFormula(graph: StructureGraph): string {
  const counts = countAtoms(graph);
  return HILL_ORDER.filter((element) => counts[element] > 0)
    .map((element) => (counts[element] === 1 ? element : `${element}${counts[element]}`))
    .join('');
}

export function carbonCount(graph: StructureGraph): number {
  return graph.atoms.filter((atom) => atom.element === 'C').length;
}

// ---------------------------------------------------------------------------
// Fórmula semidesarrollada
// ---------------------------------------------------------------------------

const BOND_SYMBOL: Record<number, string> = { 1: '-', 2: '=', 3: '≡' };

/**
 * Arma la fórmula semidesarrollada a partir del grafo: CH3-CH2-OH, CH3-COOH…
 *
 * Se apoya en la convención de ids que genera `buildStructure`: la cadena
 * principal es a0, a1, a2… y los sustituyentes b0, b1…
 */
export function condensedFormula(graph: StructureGraph): string {
  const chain = graph.atoms.filter((atom) => atom.id.startsWith('a'));
  if (chain.length === 0) return molecularFormula(graph);

  const carriesGroup = (atom: { id: string; inFunctionalGroup?: boolean }): boolean =>
    Boolean(atom.inFunctionalGroup) ||
    graph.bonds.some((bond) => bond.from === atom.id && bond.to.startsWith('b'));

  // Se escribe con el grupo funcional a la derecha, como en los libros:
  // CH3-CH2-OH y no CH2OH-CH3.
  const first = chain[0];
  const last = chain[chain.length - 1];
  const reverse =
    chain.length > 1 && Boolean(first && carriesGroup(first)) && Boolean(last && !carriesGroup(last));
  const backbone = reverse ? [...chain].reverse() : chain;

  const hydrogens = (count: number) => (count === 0 ? '' : count === 1 ? 'H' : `H${count}`);

  interface Branch {
    order: number;
    atom: Atom;
  }

  const branchesOf = (id: string): Branch[] => {
    const found: Branch[] = [];
    for (const bond of graph.bonds) {
      if (bond.from !== id || !bond.to.startsWith('b')) continue;
      const atom = graph.atoms.find((candidate) => candidate.id === bond.to);
      if (atom) found.push({ order: bond.order, atom });
    }
    return found;
  };

  const parts: string[] = [];
  let skipNext = false;

  backbone.forEach((atom, index) => {
    if (skipNext) {
      skipNext = false;
    } else {
      const branches = branchesOf(atom.id);
      const doubleOxygen = branches.find((b) => b.atom.element === 'O' && b.order === 2);
      const singleOxygen = branches.find((b) => b.atom.element === 'O' && b.order === 1);
      const nitrogen = branches.find((b) => b.atom.element === 'N');
      const next = backbone[index + 1];

      let segment: string;
      if (atom.element === 'O') {
        segment = atom.implicitH === 1 ? 'OH' : 'O';
      } else if (doubleOxygen && singleOxygen) {
        segment = atom.implicitH === 1 ? 'HCOOH' : 'COOH';
      } else if (doubleOxygen && next && next.element === 'O' && next.implicitH === 0) {
        // Éster: el C=O y el oxígeno de la cadena se escriben juntos.
        segment = 'COO';
        skipNext = true;
      } else if (doubleOxygen && atom.implicitH === 2) {
        segment = 'HCHO';
      } else if (doubleOxygen && atom.implicitH === 1) {
        segment = 'CHO';
      } else if (doubleOxygen) {
        segment = 'CO';
      } else {
        segment = `${atom.element}${hydrogens(atom.implicitH)}`;
      }

      parts.push(segment);
      if (singleOxygen && !doubleOxygen) parts.push('-OH');
      if (nitrogen) parts.push(`-N${hydrogens(nitrogen.atom.implicitH)}`);
    }

    // Separador hacia el próximo eslabón de la cadena.
    const next = backbone[index + 1];
    if (!next || skipNext) return;
    const bond = graph.bonds.find(
      (candidate) =>
        (candidate.from === atom.id && candidate.to === next.id) ||
        (candidate.from === next.id && candidate.to === atom.id),
    );
    parts.push(BOND_SYMBOL[bond?.order ?? 1] ?? '-');
  });

  return parts.join('').replace(/-$/, '');
}
