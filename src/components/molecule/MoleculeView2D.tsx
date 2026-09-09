import { useMemo } from 'react';
import { boundingBox, hydrogenPositions } from '@/engine/layout2d';
import { getFamilyColor } from '@/data/families';
import type { Atom, Element, Molecule } from '@/types/chemistry';
import { cn } from '@/utils/cn';

/**
 * Visor de estructuras en 2D (fórmula desarrollada).
 *
 * Dibuja el grafo tal cual: cada átomo con su símbolo, cada enlace con su
 * cantidad de líneas y todos los hidrógenos. No hay imágenes ni librerías:
 * es SVG generado desde el dato, así que sirve igual para una molécula del
 * catálogo que para una que arme el estudiante.
 */

const ELEMENT_COLOR: Record<Element, string> = {
  C: '#e2e8f0',
  H: '#94a3b8',
  O: '#f87171',
  N: '#818cf8',
};

/** Radio libre alrededor de cada símbolo, para que las líneas no lo toquen. */
const LABEL_RADIUS = 0.3;
const H_LABEL_RADIUS = 0.26;
const DOUBLE_GAP = 0.08;
const TRIPLE_GAP = 0.14;

interface MoleculeView2DProps {
  molecule: Molecule;
  className?: string;
  /** Resalta los átomos del grupo funcional con el color de la familia. */
  highlightFunctionalGroup?: boolean;
  /** Oculta el nombre en el texto alternativo (para el modo desafío). */
  anonymous?: boolean;
  /** Vuelve clickeables los átomos indicados (actividades de exploración). */
  clickableAtomIds?: string[];
  onAtomClick?: (atomId: string) => void;
  /** Átomos ya encontrados por el estudiante. */
  selectedAtomIds?: string[];
}

export function MoleculeView2D({
  molecule,
  className,
  highlightFunctionalGroup = true,
  anonymous = false,
  clickableAtomIds,
  onAtomClick,
  selectedAtomIds = [],
}: MoleculeView2DProps) {
  const { structure } = molecule;
  const hydrogens = useMemo(
    () => (molecule.displayHydrogens === false ? [] : hydrogenPositions(structure)),
    [structure, molecule.displayHydrogens],
  );
  const box = useMemo(() => boundingBox(structure, hydrogens), [structure, hydrogens]);
  const familyColor = getFamilyColor(molecule.family);

  const atomById = useMemo(() => {
    const map = new Map<string, Atom>();
    structure.atoms.forEach((atom) => map.set(atom.id, atom));
    return map;
  }, [structure]);

  const description = anonymous
    ? 'Estructura desarrollada de una molécula sin identificar'
    : `Estructura desarrollada de ${molecule.name}, fórmula ${molecule.condensedFormula}`;

  return (
    <svg
      viewBox={`${box.minX} ${box.minY} ${box.width} ${box.height}`}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={description}
      className={cn('h-full w-full', className)}
    >
      {/* Resalte del grupo funcional (va detrás de todo) */}
      {highlightFunctionalGroup &&
        structure.atoms
          .filter((atom) => atom.inFunctionalGroup)
          .map((atom) => (
            <circle
              key={`fg-${atom.id}`}
              cx={atom.x}
              cy={atom.y}
              r={0.42}
              fill={familyColor}
              opacity={0.18}
            />
          ))}

      {/* Enlaces entre átomos pesados */}
      {structure.bonds.map((bond, index) => {
        const from = atomById.get(bond.from);
        const to = atomById.get(bond.to);
        if (!from || !to) return null;
        return (
          <BondLines
            key={`bond-${index}`}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            order={bond.order}
            trimStart={LABEL_RADIUS}
            trimEnd={LABEL_RADIUS}
            color={bond.inFunctionalGroup && highlightFunctionalGroup ? familyColor : '#64748b'}
          />
        );
      })}

      {/* Enlaces a los hidrógenos */}
      {hydrogens.map((hydrogen) => {
        const parent = atomById.get(hydrogen.parentId);
        if (!parent) return null;
        return (
          <BondLines
            key={`hbond-${hydrogen.id}`}
            x1={parent.x}
            y1={parent.y}
            x2={hydrogen.x}
            y2={hydrogen.y}
            order={1}
            trimStart={LABEL_RADIUS}
            trimEnd={H_LABEL_RADIUS}
            color="#475569"
          />
        );
      })}

      {/* Marca de los átomos ya encontrados en una actividad */}
      {selectedAtomIds.map((id) => {
        const atom = atomById.get(id);
        if (!atom) return null;
        return (
          <circle
            key={`sel-${id}`}
            cx={atom.x}
            cy={atom.y}
            r={0.36}
            fill="none"
            stroke="#22d3ee"
            strokeWidth={0.06}
          />
        );
      })}

      {/* Símbolos */}
      {structure.atoms.map((atom) => (
        <AtomLabel
          key={atom.id}
          x={atom.x}
          y={atom.y}
          element={atom.element}
          emphasized={Boolean(atom.inFunctionalGroup) && highlightFunctionalGroup}
          color={
            atom.inFunctionalGroup && highlightFunctionalGroup
              ? familyColor
              : ELEMENT_COLOR[atom.element]
          }
        />
      ))}

      {/* Zonas clickeables (van al final para quedar por encima) */}
      {clickableAtomIds?.map((id) => {
        const atom = atomById.get(id);
        if (!atom || !onAtomClick) return null;
        return (
          <circle
            key={`hit-${id}`}
            cx={atom.x}
            cy={atom.y}
            r={0.38}
            fill="transparent"
            stroke="#22d3ee"
            strokeWidth={0.03}
            strokeDasharray="0.08 0.08"
            className="cursor-pointer focus:outline-none"
            role="button"
            tabIndex={0}
            aria-label={`Seleccionar átomo de ${atom.element}`}
            onClick={() => onAtomClick(id)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onAtomClick(id);
              }
            }}
          />
        );
      })}
      {hydrogens.map((hydrogen) => (
        <AtomLabel
          key={hydrogen.id}
          x={hydrogen.x}
          y={hydrogen.y}
          element="H"
          color={ELEMENT_COLOR.H}
        />
      ))}
    </svg>
  );
}

interface BondLinesProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  order: number;
  trimStart: number;
  trimEnd: number;
  color: string;
}

/** Dibuja 1, 2 o 3 líneas paralelas según el orden del enlace. */
function BondLines({ x1, y1, x2, y2, order, trimStart, trimEnd, color }: BondLinesProps) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.hypot(dx, dy) || 1;
  const ux = dx / length;
  const uy = dy / length;
  // Vector perpendicular, para separar las líneas de los enlaces múltiples.
  const px = -uy;
  const py = ux;

  const startX = x1 + ux * trimStart;
  const startY = y1 + uy * trimStart;
  const endX = x2 - ux * trimEnd;
  const endY = y2 - uy * trimEnd;

  const offsets =
    order === 2 ? [-DOUBLE_GAP, DOUBLE_GAP] : order === 3 ? [-TRIPLE_GAP, 0, TRIPLE_GAP] : [0];

  return (
    <g stroke={color} strokeWidth={0.05} strokeLinecap="round">
      {offsets.map((offset, index) => (
        <line
          key={index}
          x1={startX + px * offset}
          y1={startY + py * offset}
          x2={endX + px * offset}
          y2={endY + py * offset}
        />
      ))}
    </g>
  );
}

function AtomLabel({
  x,
  y,
  element,
  color,
  emphasized = false,
}: {
  x: number;
  y: number;
  element: Element;
  color: string;
  emphasized?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={0.42}
      fontWeight={emphasized ? 700 : 600}
      fill={color}
      style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
    >
      {element}
    </text>
  );
}
