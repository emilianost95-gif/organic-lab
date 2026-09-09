import type { BondOrder, Element, StructureGraph } from '@/types/chemistry';
import { VALENCE } from '@/types/chemistry';

/**
 * Geometría 3D de una molécula, calculada desde el mismo grafo que usa el 2D.
 *
 * No hay coordenadas escritas a mano ni archivos externos: las posiciones salen
 * de la química. Cada átomo reparte sus enlaces según cuántos tenga:
 *
 *   - 4 enlaces simples  -> tetraédrica, 109,5°  (metano)
 *   - un enlace doble    -> plana, 120°          (eteno)
 *   - un enlace triple   -> lineal, 180°         (etino)
 *
 * Por eso el metano se ve como una pirámide y no como una cruz plana, que es
 * justamente la confusión más común cuando sólo se ve la fórmula desarrollada.
 */

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface Atom3D extends Vec3 {
  id: string;
  element: Element;
  isHydrogen: boolean;
  /** Átomo pesado del que cuelga, si es un hidrógeno. */
  parentId?: string;
}

export interface Bond3D {
  from: string;
  to: string;
  order: BondOrder;
}

export interface Structure3D {
  atoms: Atom3D[];
  bonds: Bond3D[];
}

// ---------------------------------------------------------------------------
// Vectores
// ---------------------------------------------------------------------------

const v = (x: number, y: number, z: number): Vec3 => ({ x, y, z });
const add = (a: Vec3, b: Vec3): Vec3 => v(a.x + b.x, a.y + b.y, a.z + b.z);
const sub = (a: Vec3, b: Vec3): Vec3 => v(a.x - b.x, a.y - b.y, a.z - b.z);
const scale = (a: Vec3, k: number): Vec3 => v(a.x * k, a.y * k, a.z * k);
const length = (a: Vec3): number => Math.hypot(a.x, a.y, a.z);
const cross = (a: Vec3, b: Vec3): Vec3 =>
  v(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);

function normalize(a: Vec3): Vec3 {
  const len = length(a);
  return len < 1e-9 ? v(1, 0, 0) : scale(a, 1 / len);
}

/** Un vector unitario cualquiera perpendicular al dado. */
function perpendicular(a: Vec3): Vec3 {
  const reference = Math.abs(a.z) < 0.9 ? v(0, 0, 1) : v(1, 0, 0);
  return normalize(cross(a, reference));
}

// ---------------------------------------------------------------------------
// Distancias de enlace (en ångström, valores de referencia del curso)
// ---------------------------------------------------------------------------

const BOND_LENGTH: Record<string, number> = {
  'C-C-1': 1.54,
  'C-C-2': 1.34,
  'C-C-3': 1.2,
  'C-O-1': 1.43,
  'C-O-2': 1.23,
  'C-N-1': 1.47,
  'C-H-1': 1.09,
  'H-O-1': 0.96,
  'H-N-1': 1.01,
  'O-O-1': 1.48,
};

function bondLength(a: Element, b: Element, order: BondOrder): number {
  const key = [a, b].sort().join('-') + `-${order}`;
  return BOND_LENGTH[key] ?? 1.45;
}

// ---------------------------------------------------------------------------
// Geometría por hibridación
// ---------------------------------------------------------------------------

type Geometry = 'tetraedrica' | 'plana' | 'lineal';

const TETRA_COS = -1 / 3; // cos(109,47°)
const TETRA_SIN = Math.sqrt(8) / 3;
const HALF_TETRA_COS = Math.cos((109.47 / 2) * (Math.PI / 180));
const HALF_TETRA_SIN = Math.sin((109.47 / 2) * (Math.PI / 180));

/**
 * Direcciones libres que le quedan a un átomo, dadas las que ya usó.
 * Es el corazón del motor: de acá salen los ángulos reales.
 */
function freeDirections(geometry: Geometry, used: Vec3[], needed: number): Vec3[] {
  if (needed <= 0) return [];

  if (geometry === 'lineal') {
    if (used.length === 0) return [v(1, 0, 0), v(-1, 0, 0)].slice(0, needed);
    const first = used[0] as Vec3;
    return [scale(first, -1)].slice(0, needed);
  }

  if (geometry === 'plana') {
    if (used.length === 0) {
      return [v(1, 0, 0), v(-0.5, 0.866, 0), v(-0.5, -0.866, 0)].slice(0, needed);
    }
    if (used.length === 1) {
      const d = used[0] as Vec3;
      // El plano se elige perpendicular a z para que la molécula quede "acostada".
      const n = normalize(cross(d, v(0, 0, 1)));
      const safeN = length(cross(d, v(0, 0, 1))) < 1e-6 ? perpendicular(d) : n;
      return [
        add(scale(d, -0.5), scale(safeN, 0.866)),
        add(scale(d, -0.5), scale(safeN, -0.866)),
      ].slice(0, needed);
    }
    const [d1, d2] = used as [Vec3, Vec3];
    return [normalize(scale(add(d1, d2), -1))].slice(0, needed);
  }

  // Tetraédrica
  if (used.length === 0) {
    return [
      normalize(v(1, 1, 1)),
      normalize(v(1, -1, -1)),
      normalize(v(-1, 1, -1)),
      normalize(v(-1, -1, 1)),
    ].slice(0, needed);
  }

  if (used.length === 1) {
    const d = used[0] as Vec3;
    const n1 = perpendicular(d);
    const n2 = normalize(cross(d, n1));
    return [0, 1, 2]
      .map((k) => {
        const angle = (2 * Math.PI * k) / 3;
        const radial = add(scale(n1, Math.cos(angle)), scale(n2, Math.sin(angle)));
        return normalize(add(scale(d, TETRA_COS), scale(radial, TETRA_SIN)));
      })
      .slice(0, needed);
  }

  if (used.length === 2) {
    const [d1, d2] = used as [Vec3, Vec3];
    const bisector = normalize(scale(add(d1, d2), -1));
    const normal = normalize(cross(d1, d2));
    return [
      normalize(add(scale(bisector, HALF_TETRA_COS), scale(normal, HALF_TETRA_SIN))),
      normalize(add(scale(bisector, HALF_TETRA_COS), scale(normal, -HALF_TETRA_SIN))),
    ].slice(0, needed);
  }

  const sum = used.reduce((acc, d) => add(acc, d), v(0, 0, 0));
  return [normalize(scale(sum, -1))].slice(0, needed);
}

// ---------------------------------------------------------------------------
// Construcción
// ---------------------------------------------------------------------------

export function build3D(graph: StructureGraph): Structure3D {
  const neighbors = new Map<string, { id: string; order: BondOrder }[]>();
  graph.atoms.forEach((atom) => neighbors.set(atom.id, []));
  for (const bond of graph.bonds) {
    neighbors.get(bond.from)?.push({ id: bond.to, order: bond.order });
    neighbors.get(bond.to)?.push({ id: bond.from, order: bond.order });
  }

  const geometryOf = (id: string): Geometry => {
    const orders = (neighbors.get(id) ?? []).map((n) => n.order);
    if (orders.includes(3)) return 'lineal';
    if (orders.includes(2)) return 'plana';
    return 'tetraedrica';
  };

  const positions = new Map<string, Vec3>();
  const elementOf = new Map<string, Element>(graph.atoms.map((a) => [a.id, a.element]));

  /** Direcciones ya ocupadas por vecinos pesados que ya tienen posición. */
  const usedDirections = (id: string): Vec3[] => {
    const origin = positions.get(id);
    if (!origin) return [];
    return (neighbors.get(id) ?? [])
      .map((n) => positions.get(n.id))
      .filter((p): p is Vec3 => Boolean(p))
      .map((p) => normalize(sub(p, origin)));
  };

  const isRing = graph.bonds.length >= graph.atoms.length && graph.atoms.length > 2;

  if (isRing) {
    // Ciclos: se colocan en forma de silla, que es la conformación real.
    const size = graph.atoms.length;
    const radius = bondLength('C', 'C', 1) / (2 * Math.sin(Math.PI / size));
    graph.atoms.forEach((atom, index) => {
      const angle = (index * 2 * Math.PI) / size;
      positions.set(
        atom.id,
        v(radius * Math.cos(angle), radius * Math.sin(angle), index % 2 === 0 ? 0.25 : -0.25),
      );
    });
  } else {
    // Cadenas: recorrido en anchura colocando cada vecino en una dirección libre.
    const first = graph.atoms[0];
    if (first) positions.set(first.id, v(0, 0, 0));

    const queue: string[] = first ? [first.id] : [];
    while (queue.length > 0) {
      const currentId = queue.shift() as string;
      const origin = positions.get(currentId);
      if (!origin) continue;

      const pending = (neighbors.get(currentId) ?? []).filter((n) => !positions.has(n.id));
      if (pending.length === 0) continue;

      const directions = freeDirections(
        geometryOf(currentId),
        usedDirections(currentId),
        pending.length,
      );

      const available = [...directions];
      pending.forEach((neighbor) => {
        const distance = bondLength(
          elementOf.get(currentId) ?? 'C',
          elementOf.get(neighbor.id) ?? 'C',
          neighbor.order,
        );
        // De las direcciones libres se elige la que deja la molécula más
        // abierta: si no, una cadena larga puede plegarse sobre sí misma.
        const index = bestDirection(available, origin, distance, positions);
        const direction = available[index];
        if (!direction) return;
        available.splice(index, 1);
        positions.set(neighbor.id, add(origin, scale(direction, distance)));
        queue.push(neighbor.id);
      });
    }
  }

  // Átomos pesados
  const atoms: Atom3D[] = graph.atoms.map((atom) => {
    const position = positions.get(atom.id) ?? v(0, 0, 0);
    return { id: atom.id, element: atom.element, isHydrogen: false, ...position };
  });

  const bonds: Bond3D[] = graph.bonds.map((bond) => ({
    from: bond.from,
    to: bond.to,
    order: bond.order,
  }));

  // Hidrógenos: ocupan las direcciones que quedaron libres en cada átomo.
  for (const atom of graph.atoms) {
    if (atom.implicitH === 0) continue;
    const origin = positions.get(atom.id);
    if (!origin) continue;

    const directions = freeDirections(
      geometryOf(atom.id),
      usedDirections(atom.id),
      atom.implicitH,
    );
    const distance = bondLength(atom.element, 'H', 1);
    const available = [...directions];

    for (let index = 0; index < atom.implicitH; index += 1) {
      const best = bestDirection(available, origin, distance, positions);
      const direction = available[best];
      if (!direction) break;
      available.splice(best, 1);

      const id = `${atom.id}H${index}`;
      const position = add(origin, scale(direction, distance));
      positions.set(id, position);
      atoms.push({ id, element: 'H', isHydrogen: true, parentId: atom.id, ...position });
      bonds.push({ from: atom.id, to: id, order: 1 });
    }
  }

  return center(relaxTorsions({ atoms, bonds }));
}

// ---------------------------------------------------------------------------
// Relajación por torsión
// ---------------------------------------------------------------------------

/**
 * Gira cada enlace simple buscando la posición más "abierta".
 *
 * Colocar los átomos uno por uno deja cadenas plegadas: el algoritmo no puede
 * prever lo que todavía no existe. Girar alrededor de los enlaces simples
 * arregla eso sin tocar ninguna distancia ni ningún ángulo, que es exactamente
 * lo que hacen las moléculas reales: los enlaces simples giran.
 */
function relaxTorsions(structure: Structure3D, passes = 3): Structure3D {
  const { atoms, bonds } = structure;
  const positions = new Map<string, Vec3>(atoms.map((a) => [a.id, v(a.x, a.y, a.z)]));

  const neighbors = new Map<string, string[]>();
  atoms.forEach((atom) => neighbors.set(atom.id, []));
  bonds.forEach((bond) => {
    neighbors.get(bond.from)?.push(bond.to);
    neighbors.get(bond.to)?.push(bond.from);
  });

  const bondedPairs = new Set(bonds.flatMap((b) => [`${b.from}|${b.to}`, `${b.to}|${b.from}`]));

  /** Átomos que cuelgan de `to` sin volver a pasar por `from`. */
  const branchFrom = (from: string, to: string): string[] | null => {
    const seen = new Set([from, to]);
    const stack = [to];
    const collected: string[] = [to];
    while (stack.length > 0) {
      const current = stack.pop() as string;
      for (const next of neighbors.get(current) ?? []) {
        if (next === from) {
          // Se volvió al otro extremo: es un anillo, no se puede girar.
          if (current !== to) return null;
          continue;
        }
        if (seen.has(next)) continue;
        seen.add(next);
        collected.push(next);
        stack.push(next);
      }
    }
    return collected;
  };

  const energy = (): number => {
    let total = 0;
    for (let i = 0; i < atoms.length; i += 1) {
      for (let j = i + 1; j < atoms.length; j += 1) {
        const a = atoms[i] as Atom3D;
        const b = atoms[j] as Atom3D;
        if (bondedPairs.has(`${a.id}|${b.id}`)) continue;
        const pa = positions.get(a.id);
        const pb = positions.get(b.id);
        if (!pa || !pb) continue;
        const d = length(sub(pa, pb));
        total += 1 / (d * d * d);
      }
    }
    return total;
  };

  const rotatable = bonds.filter((bond) => {
    if (bond.order !== 1) return false;
    const a = neighbors.get(bond.from)?.length ?? 0;
    const b = neighbors.get(bond.to)?.length ?? 0;
    return a > 1 && b > 1;
  });

  for (let pass = 0; pass < passes; pass += 1) {
    for (const bond of rotatable) {
      const moving = branchFrom(bond.from, bond.to);
      if (!moving) continue;

      const origin = positions.get(bond.from);
      const target = positions.get(bond.to);
      if (!origin || !target) continue;
      const axis = normalize(sub(target, origin));

      const original = new Map(moving.map((id) => [id, positions.get(id) as Vec3]));
      let bestAngle = 0;
      let bestEnergy = energy();

      for (let step = 1; step < 12; step += 1) {
        const angle = (step * Math.PI) / 6; // de a 30°
        moving.forEach((id) => {
          const start = original.get(id);
          if (start) positions.set(id, rotateAround(start, origin, axis, angle));
        });
        const current = energy();
        if (current < bestEnergy - 1e-9) {
          bestEnergy = current;
          bestAngle = angle;
        }
      }

      moving.forEach((id) => {
        const start = original.get(id);
        if (start) positions.set(id, rotateAround(start, origin, axis, bestAngle));
      });
    }
  }

  return {
    bonds,
    atoms: atoms.map((atom) => {
      const position = positions.get(atom.id) ?? atom;
      return { ...atom, x: position.x, y: position.y, z: position.z };
    }),
  };
}

/** Rotación de un punto alrededor de un eje (fórmula de Rodrigues). */
function rotateAround(point: Vec3, origin: Vec3, axis: Vec3, angle: number): Vec3 {
  const p = sub(point, origin);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const dot = p.x * axis.x + p.y * axis.y + p.z * axis.z;
  const rotated = add(
    add(scale(p, cos), scale(cross(axis, p), sin)),
    scale(axis, dot * (1 - cos)),
  );
  return add(rotated, origin);
}

/**
 * Entre varias direcciones libres, elige la que deja el átomo nuevo lo más
 * lejos posible de todo lo que ya está colocado.
 */
function bestDirection(
  directions: Vec3[],
  origin: Vec3,
  distance: number,
  positions: Map<string, Vec3>,
): number {
  if (directions.length <= 1) return 0;

  const placed = [...positions.values()];
  let bestIndex = 0;
  let bestEnergy = Infinity;

  directions.forEach((direction, index) => {
    const candidate = add(origin, scale(direction, distance));
    // Energía de repulsión: cada átomo ya colocado "empuja" con 1/d².
    // Mirar todo el conjunto (y no sólo al vecino más cercano) es lo que
    // hace que las cadenas queden estiradas en vez de plegadas.
    let energy = 0;
    for (const other of placed) {
      const d = length(sub(candidate, other));
      if (d < 1e-6 || Math.abs(d - distance) < 1e-6) continue; // el propio origen
      energy += 1 / (d * d);
    }
    if (energy < bestEnergy) {
      bestEnergy = energy;
      bestIndex = index;
    }
  });

  return bestIndex;
}

/** Deja la molécula centrada en el origen, para que gire sobre sí misma. */
function center(structure: Structure3D): Structure3D {
  const { atoms } = structure;
  if (atoms.length === 0) return structure;

  const sum = atoms.reduce((acc, atom) => add(acc, atom), v(0, 0, 0));
  const middle = scale(sum, 1 / atoms.length);

  return {
    ...structure,
    atoms: atoms.map((atom) => ({
      ...atom,
      x: atom.x - middle.x,
      y: atom.y - middle.y,
      z: atom.z - middle.z,
    })),
  };
}

/** Radio de cada átomo en el modelo de esferas y varillas. */
export const ATOM_RADIUS: Record<Element, number> = {
  C: 0.34,
  H: 0.22,
  O: 0.32,
  N: 0.33,
};

/** Cuántos enlaces le quedan libres a un átomo (se usa en el panel de datos). */
export function usedValence(element: Element): number {
  return VALENCE[element];
}
