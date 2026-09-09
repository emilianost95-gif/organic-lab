import { useMemo } from 'react';
import { ATOM_RADIUS, build3D } from '@/engine/layout3d';
import type { Atom3D } from '@/engine/layout3d';
import type { Element, Molecule } from '@/types/chemistry';
import { cn } from '@/utils/cn';

/**
 * Visor 3D de esferas y varillas, dibujado en SVG.
 *
 * No usa ninguna librería 3D: proyecta las coordenadas que calcula el motor,
 * ordena lo que está más lejos primero (algoritmo del pintor) y lo dibuja.
 * Así funciona sin internet, pesa cero y no puede fallar en la presentación.
 */

/** Colores CPK, los mismos que usan los libros y los modelos de plástico. */
const SPHERE_COLOR: Record<Element, { fill: string; light: string; text: string }> = {
  C: { fill: '#334155', light: '#64748b', text: '#f8fafc' },
  H: { fill: '#cbd5e1', light: '#f1f5f9', text: '#0f172a' },
  O: { fill: '#dc2626', light: '#f87171', text: '#fff7ed' },
  N: { fill: '#4f46e5', light: '#818cf8', text: '#eef2ff' },
};

interface MoleculeView3DProps {
  molecule: Molecule;
  /** Rotación en radianes. */
  rotationX: number;
  rotationY: number;
  zoom?: number;
  selectedAtomId?: string | null;
  onAtomClick?: (atomId: string) => void;
  className?: string;
}

interface Projected {
  atom: Atom3D;
  x: number;
  y: number;
  z: number;
  scale: number;
}

export function MoleculeView3D({
  molecule,
  rotationX,
  rotationY,
  zoom = 1,
  selectedAtomId,
  onAtomClick,
  className,
}: MoleculeView3DProps) {
  const structure = useMemo(() => build3D(molecule.structure), [molecule.structure]);

  /** Distancia del átomo más lejano al centro: define el encuadre. */
  const extent = useMemo(
    () => Math.max(...structure.atoms.map((a) => Math.hypot(a.x, a.y, a.z))),
    [structure],
  );
  const radius = extent + 0.8;

  const projected = useMemo(() => {
    const cosY = Math.cos(rotationY);
    const sinY = Math.sin(rotationY);
    const cosX = Math.cos(rotationX);
    const sinX = Math.sin(rotationX);
    const focal = radius * 4;

    const map = new Map<string, Projected>();
    for (const atom of structure.atoms) {
      const x1 = atom.x * cosY + atom.z * sinY;
      const z1 = -atom.x * sinY + atom.z * cosY;
      const y2 = atom.y * cosX - z1 * sinX;
      const z2 = atom.y * sinX + z1 * cosX;
      const scale = (focal / (focal - z2)) * zoom;
      map.set(atom.id, { atom, x: x1 * scale, y: y2 * scale, z: z2, scale });
    }
    return map;
  }, [structure, rotationX, rotationY, zoom, radius]);

  // Algoritmo del pintor: lo más lejano se dibuja primero.
  const drawables = useMemo(() => {
    const items: { key: string; z: number; node: 'bond' | 'atom'; data: unknown }[] = [];

    structure.bonds.forEach((bond, index) => {
      const from = projected.get(bond.from);
      const to = projected.get(bond.to);
      if (!from || !to) return;
      items.push({
        key: `b${index}`,
        z: (from.z + to.z) / 2 - 0.01,
        node: 'bond',
        data: { from, to, order: bond.order },
      });
    });

    projected.forEach((item, id) => {
      items.push({ key: `a${id}`, z: item.z, node: 'atom', data: item });
    });

    return items.sort((a, b) => a.z - b.z);
  }, [structure, projected]);

  // Encuadre ajustado: el radio del átomo más grande alcanza como margen.
  const view = extent + 0.55;

  return (
    <svg
      viewBox={`${-view} ${-view} ${view * 2} ${view * 2}`}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={`Modelo tridimensional de ${molecule.name}. Se puede girar con el mouse o con las flechas del teclado.`}
      className={cn('h-full w-full touch-none select-none', className)}
    >
      <defs>
        {(Object.keys(SPHERE_COLOR) as Element[]).map((element) => {
          const colors = SPHERE_COLOR[element];
          return (
            <radialGradient key={element} id={`esfera-${element}`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor={colors.light} />
              <stop offset="100%" stopColor={colors.fill} />
            </radialGradient>
          );
        })}
      </defs>

      {drawables.map((item) => {
        if (item.node === 'bond') {
          const { from, to, order } = item.data as {
            from: Projected;
            to: Projected;
            order: number;
          };
          const width = 0.13 * ((from.scale + to.scale) / 2);
          const dx = to.x - from.x;
          const dy = to.y - from.y;
          const len = Math.hypot(dx, dy) || 1;
          const ux = dx / len;
          const uy = dy / len;
          const px = -uy * 0.11;
          const py = ux * 0.11;

          // La varilla arranca y termina en la superficie de cada esfera:
          // así no se dibuja por encima del átomo ni le roba el clic.
          const trimFrom = ATOM_RADIUS[from.atom.element] * from.scale * 0.85;
          const trimTo = ATOM_RADIUS[to.atom.element] * to.scale * 0.85;
          const x1 = from.x + ux * trimFrom;
          const y1 = from.y + uy * trimFrom;
          const x2 = to.x - ux * trimTo;
          const y2 = to.y - uy * trimTo;

          const offsets = order === 2 ? [-1, 1] : order === 3 ? [-1, 0, 1] : [0];

          return (
            <g
              key={item.key}
              stroke="#94a3b8"
              strokeWidth={width}
              strokeLinecap="round"
              pointerEvents="none"
            >
              {offsets.map((offset, index) => (
                <line
                  key={index}
                  x1={x1 + px * offset}
                  y1={y1 + py * offset}
                  x2={x2 + px * offset}
                  y2={y2 + py * offset}
                />
              ))}
            </g>
          );
        }

        const { atom, x, y, scale } = item.data as Projected;
        const colors = SPHERE_COLOR[atom.element];
        const r = ATOM_RADIUS[atom.element] * scale;
        const selected = selectedAtomId === atom.id;

        return (
          <g key={item.key}>
            {selected && (
              <circle cx={x} cy={y} r={r * 1.35} fill="none" stroke="#22d3ee" strokeWidth={0.05} />
            )}
            <circle
              cx={x}
              cy={y}
              r={r}
              fill={`url(#esfera-${atom.element})`}
              stroke="rgba(2,6,23,0.55)"
              strokeWidth={0.02}
              className={onAtomClick ? 'cursor-pointer' : undefined}
              role={onAtomClick ? 'button' : undefined}
              tabIndex={onAtomClick ? 0 : undefined}
              aria-label={onAtomClick ? `Ver datos del átomo de ${atom.element}` : undefined}
              onClick={onAtomClick ? () => onAtomClick(atom.id) : undefined}
              onKeyDown={
                onAtomClick
                  ? (event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        onAtomClick(atom.id);
                      }
                    }
                  : undefined
              }
            />
            {r > 0.15 && (
              <text
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={r * 1.05}
                fontWeight={700}
                fill={colors.text}
                pointerEvents="none"
                style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
              >
                {atom.element}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
