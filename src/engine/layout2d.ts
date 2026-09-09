import { implicitHydrogens } from './valence';
import type { Atom, Bond, BondOrder, Element, StructureGraph } from '@/types/chemistry';

/**
 * Construcción y geometría de estructuras en 2D.
 *
 * Se dibuja la FÓRMULA DESARROLLADA (la del libro de enseñanza media): cadena
 * horizontal, sustituyentes arriba o abajo y todos los hidrógenos a la vista.
 * Las coordenadas están en "largos de enlace"; el visor las escala.
 *
 * Nada de esto se escribe a mano molécula por molécula: se declara una cadena
 * y el motor calcula posiciones, hidrógenos y fórmula.
 */

export type Slot =
  | 'up'
  | 'down'
  | 'left'
  | 'right'
  | 'up-left'
  | 'up-right'
  | 'down-left'
  | 'down-right';

/** Las diagonales sólo se usan como salida de emergencia en carbonos ramificados. */
const DIAGONAL: Slot[] = ['up-right', 'up-left', 'down-right', 'down-left'];
const D = 0.71;

const SLOT_OFFSET: Record<Slot, { dx: number; dy: number }> = {
  up: { dx: 0, dy: -1 },
  down: { dx: 0, dy: 1 },
  left: { dx: -1, dy: 0 },
  right: { dx: 1, dy: 0 },
  'up-left': { dx: -D, dy: -D },
  'up-right': { dx: D, dy: -D },
  'down-left': { dx: -D, dy: D },
  'down-right': { dx: D, dy: D },
};

/** Sustituyente colgado de un átomo de la cadena principal. */
export interface BranchSpec {
  /** Índice del átomo de la cadena al que se une. */
  at: number;
  element: Element;
  order?: BondOrder;
  /** Forma parte del grupo funcional (se resalta en el visor). */
  fg?: boolean;
}

export interface StructureSpec {
  /** Cadena principal. Puede incluir oxígeno (éteres y ésteres). */
  backbone: Element[];
  /** Enlaces múltiples: `at` es el enlace entre backbone[at] y backbone[at+1]. */
  bonds?: { at: number; order: BondOrder }[];
  branches?: BranchSpec[];
  /** Índices de la cadena principal que forman parte del grupo funcional. */
  fgBackbone?: number[];
}

/** Construye el grafo con coordenadas a partir de una descripción compacta. */
export function buildStructure(spec: StructureSpec): StructureGraph {
  const { backbone, bonds = [], branches = [], fgBackbone = [] } = spec;

  const atoms: Atom[] = [];
  const graphBonds: Bond[] = [];

  // 1. Cadena principal en línea horizontal.
  backbone.forEach((element, index) => {
    atoms.push({
      id: `a${index}`,
      element,
      x: index,
      y: 0,
      implicitH: 0,
      inFunctionalGroup: fgBackbone.includes(index),
    });
  });

  for (let i = 0; i < backbone.length - 1; i += 1) {
    const custom = bonds.find((bond) => bond.at === i);
    graphBonds.push({
      from: `a${i}`,
      to: `a${i + 1}`,
      order: custom?.order ?? 1,
      inFunctionalGroup: fgBackbone.includes(i) && fgBackbone.includes(i + 1),
    });
  }

  // 2. Sustituyentes, en los huecos libres del átomo al que se unen.
  const usedSlots = new Map<number, Set<Slot>>();
  branches.forEach((branch, index) => {
    const taken = usedSlots.get(branch.at) ?? new Set<Slot>();
    const slot = firstFreeSlot(branchSlotOrder(branch.at, backbone.length), taken);
    taken.add(slot);
    usedSlots.set(branch.at, taken);

    const parent = atoms[branch.at];
    if (!parent) throw new Error(`Sustituyente sobre un átomo inexistente: ${branch.at}`);

    const offset = SLOT_OFFSET[slot];
    const id = `b${index}`;
    atoms.push({
      id,
      element: branch.element,
      x: parent.x + offset.dx,
      y: parent.y + offset.dy,
      implicitH: 0,
      inFunctionalGroup: branch.fg ?? false,
    });
    graphBonds.push({
      from: parent.id,
      to: id,
      order: branch.order ?? 1,
      inFunctionalGroup: (branch.fg ?? false) && (parent.inFunctionalGroup ?? false),
    });
  });

  // 3. Hidrógenos implícitos: los que le faltan a cada átomo para su valencia.
  const withHydrogens = atoms.map((atom) => {
    const used = graphBonds
      .filter((bond) => bond.from === atom.id || bond.to === atom.id)
      .reduce((sum, bond) => sum + bond.order, 0);
    return { ...atom, implicitH: implicitHydrogens(atom.element, used) };
  });

  return { atoms: withHydrogens, bonds: graphBonds };
}

/** Cadena cerrada: n carbonos en un polígono regular (ciclohexano y compañía). */
export function buildRing(size: number): StructureGraph {
  const radius = 1 / (2 * Math.sin(Math.PI / size));
  const atoms: Atom[] = Array.from({ length: size }, (_, index) => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / size;
    return {
      id: `r${index}`,
      element: 'C' as Element,
      x: Number((radius * Math.cos(angle)).toFixed(4)),
      y: Number((radius * Math.sin(angle)).toFixed(4)),
      implicitH: 2,
    };
  });

  const bonds: Bond[] = atoms.map((atom, index) => ({
    from: atom.id,
    to: (atoms[(index + 1) % size] as Atom).id,
    order: 1 as BondOrder,
  }));

  return { atoms, bonds };
}

function branchSlotOrder(index: number, length: number): Slot[] {
  if (index === length - 1 && length > 1) return ['up', 'right', 'down'];
  if (index === 0 && length > 1) return ['up', 'left', 'down'];
  if (length === 1) return ['up', 'right', 'down', 'left'];
  return ['up', 'down'];
}

function firstFreeSlot(order: Slot[], taken: Set<Slot>): Slot {
  const free = order.find((slot) => !taken.has(slot));
  if (!free) throw new Error('No quedan posiciones libres alrededor del átomo');
  return free;
}

// ---------------------------------------------------------------------------
// Hidrógenos para la vista desarrollada
// ---------------------------------------------------------------------------

export interface HydrogenPosition {
  id: string;
  parentId: string;
  x: number;
  y: number;
}

/**
 * Calcula dónde dibujar los hidrógenos de cada átomo, ocupando las direcciones
 * que quedaron libres. Se deriva de la geometría, así que también funciona con
 * las moléculas que arme el estudiante en el constructor.
 */
export function hydrogenPositions(graph: StructureGraph): HydrogenPosition[] {
  const positions: HydrogenPosition[] = [];
  // Ningún hidrógeno puede caer donde ya hay algo dibujado.
  const taken = new Set(graph.atoms.map((atom) => pointKey(atom.x, atom.y)));

  for (const atom of graph.atoms) {
    if (atom.implicitH === 0) continue;

    const usedDirections = new Set<Slot>();
    for (const bond of graph.bonds) {
      const otherId = bond.from === atom.id ? bond.to : bond.to === atom.id ? bond.from : null;
      if (!otherId) continue;
      const other = graph.atoms.find((candidate) => candidate.id === otherId);
      if (!other) continue;
      const slot = slotBetween(atom, other);
      if (slot) usedDirections.add(slot);
    }

    // Con 2 o más hidrógenos quedan mejor arriba y abajo (H3C-, -NH2).
    // Con uno solo, en línea con la cadena (H-C≡C-H, -OH).
    const order: Slot[] = [
      ...(atom.implicitH >= 2
        ? (['up', 'down', 'left', 'right'] as Slot[])
        : (['left', 'right', 'up', 'down'] as Slot[])),
      ...DIAGONAL,
    ];

    let placed = 0;
    for (const slot of order) {
      if (placed === atom.implicitH) break;
      if (usedDirections.has(slot)) continue;

      const offset = SLOT_OFFSET[slot];
      const x = atom.x + offset.dx;
      const y = atom.y + offset.dy;
      const key = pointKey(x, y);
      if (taken.has(key)) continue;

      taken.add(key);
      positions.push({ id: `${atom.id}h${placed}`, parentId: atom.id, x, y });
      placed += 1;
    }
  }

  return positions;
}

function pointKey(x: number, y: number): string {
  return `${x.toFixed(2)},${y.toFixed(2)}`;
}

function slotBetween(from: Atom, to: Atom): Slot | null {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? 'right' : 'left';
  if (Math.abs(dy) > 0) return dy > 0 ? 'down' : 'up';
  return null;
}

/** Caja que contiene toda la estructura, con margen, para el viewBox del SVG. */
export function boundingBox(graph: StructureGraph, hydrogens: HydrogenPosition[], margin = 0.9) {
  const xs = [...graph.atoms.map((a) => a.x), ...hydrogens.map((h) => h.x)];
  const ys = [...graph.atoms.map((a) => a.y), ...hydrogens.map((h) => h.y)];
  const minX = Math.min(...xs) - margin;
  const maxX = Math.max(...xs) + margin;
  const minY = Math.min(...ys) - margin;
  const maxY = Math.max(...ys) + margin;
  return { minX, minY, width: maxX - minX, height: maxY - minY };
}
