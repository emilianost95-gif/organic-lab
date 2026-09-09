import { useCallback, useEffect, useRef, useState } from 'react';
import { Minus, Pause, Play, Plus, RotateCcw } from 'lucide-react';
import { MoleculeView2D } from './MoleculeView2D';
import { MoleculeView3D } from './MoleculeView3D';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { elementName } from '@/engine/valence';
import { VALENCE } from '@/types/chemistry';
import type { Molecule } from '@/types/chemistry';
import { cn } from '@/utils/cn';

type Mode = '2d' | '3d';

const MIN_ZOOM = 0.6;
const MAX_ZOOM = 3;

interface MoleculeViewerProps {
  molecule: Molecule;
  className?: string;
}

/**
 * Visor completo: 2D desarrollada y 3D de esferas y varillas.
 *
 * En 2D se puede acercar, alejar y desplazar; en 3D, además, girar.
 * Todo funciona con mouse, con dedo y con teclado.
 */
export function MoleculeViewer({ molecule, className }: MoleculeViewerProps) {
  const [mode, setMode] = useState<Mode>('2d');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState({ x: -0.35, y: 0.6 });
  const [autoRotate, setAutoRotate] = useState(false);
  const [selectedAtomId, setSelectedAtomId] = useState<string | null>(null);

  const dragging = useRef<{ x: number; y: number } | null>(null);

  const reset = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setRotation({ x: -0.35, y: 0.6 });
    setSelectedAtomId(null);
  }, []);

  // Al cambiar de molécula se vuelve a la vista inicial.
  useEffect(() => {
    reset();
    setAutoRotate(false);
  }, [molecule.id, reset]);

  // Giro automático
  useEffect(() => {
    if (!autoRotate || mode !== '3d') return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const delta = (now - last) / 1000;
      last = now;
      setRotation((prev) => ({ ...prev, y: prev.y + delta * 0.6 }));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [autoRotate, mode]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('[role="button"]')) return;
    dragging.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = dragging.current;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    dragging.current = { x: event.clientX, y: event.clientY };

    if (mode === '3d') {
      setRotation((prev) => ({ x: prev.x + dy * 0.01, y: prev.y + dx * 0.01 }));
    } else {
      setPan((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
    }
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = 0.18;
    const keys: Record<string, () => void> = {
      ArrowLeft: () =>
        mode === '3d'
          ? setRotation((p) => ({ ...p, y: p.y - step }))
          : setPan((p) => ({ ...p, x: p.x + 20 })),
      ArrowRight: () =>
        mode === '3d'
          ? setRotation((p) => ({ ...p, y: p.y + step }))
          : setPan((p) => ({ ...p, x: p.x - 20 })),
      ArrowUp: () =>
        mode === '3d'
          ? setRotation((p) => ({ ...p, x: p.x - step }))
          : setPan((p) => ({ ...p, y: p.y + 20 })),
      ArrowDown: () =>
        mode === '3d'
          ? setRotation((p) => ({ ...p, x: p.x + step }))
          : setPan((p) => ({ ...p, y: p.y - 20 })),
      '+': () => setZoom((z) => Math.min(MAX_ZOOM, z + 0.2)),
      '-': () => setZoom((z) => Math.max(MIN_ZOOM, z - 0.2)),
    };

    const action = keys[event.key];
    if (action) {
      event.preventDefault();
      action();
    }
  };

  const info = selectedAtomId ? describeAtom(molecule, selectedAtomId) : null;

  return (
    <div className={cn('space-y-3', className)}>
      {/* Pestañas 2D / 3D */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Tipo de representación" className="flex gap-1.5">
          {(
            [
              { id: '2d' as Mode, label: 'Fórmula desarrollada' },
              { id: '3d' as Mode, label: 'Modelo 3D' },
            ]
          ).map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={mode === option.id}
              onClick={() => {
                setMode(option.id);
                setSelectedAtomId(null);
              }}
              className={cn(
                'rounded-xl border px-3 py-1.5 text-sm transition',
                mode === option.id
                  ? 'border-accent/50 bg-accent/15 text-accent'
                  : 'border-white/10 bg-lab-900/60 text-slate-300 hover:border-white/25',
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          {mode === '3d' && (
            <IconButton
              label={autoRotate ? 'Detener el giro' : 'Girar automáticamente'}
              onClick={() => setAutoRotate((value) => !value)}
              active={autoRotate}
            >
              {autoRotate ? <Pause size={16} /> : <Play size={16} />}
            </IconButton>
          )}
          <IconButton
            label="Alejar"
            onClick={() => setZoom((z) => Math.max(MIN_ZOOM, z - 0.2))}
            disabled={zoom <= MIN_ZOOM}
          >
            <Minus size={16} />
          </IconButton>
          <IconButton
            label="Acercar"
            onClick={() => setZoom((z) => Math.min(MAX_ZOOM, z + 0.2))}
            disabled={zoom >= MAX_ZOOM}
          >
            <Plus size={16} />
          </IconButton>
          <IconButton label="Volver a la vista inicial" onClick={reset}>
            <RotateCcw size={16} />
          </IconButton>
        </div>
      </div>

      {/* Escenario */}
      <div
        tabIndex={0}
        role="application"
        aria-label={
          mode === '3d'
            ? 'Modelo 3D. Arrastrá o usá las flechas para girar; + y - para acercar.'
            : 'Estructura 2D. Arrastrá o usá las flechas para mover; + y - para acercar.'
        }
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative h-72 cursor-grab touch-none overflow-hidden rounded-2xl border border-white/10 bg-lab-950/60 active:cursor-grabbing sm:h-96"
      >
        <div
          className="h-full w-full"
          style={
            mode === '2d'
              ? { transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }
              : undefined
          }
        >
          {mode === '2d' ? (
            <MoleculeView2D
              molecule={molecule}
              clickableAtomIds={molecule.structure.atoms.map((atom) => atom.id)}
              onAtomClick={setSelectedAtomId}
              selectedAtomIds={selectedAtomId ? [selectedAtomId] : []}
            />
          ) : (
            <ErrorBoundary
              fallback={
                <div className="flex h-full items-center justify-center p-6 text-center text-sm text-slate-400">
                  No se pudo mostrar el modelo 3D en este dispositivo. La fórmula desarrollada
                  sigue disponible en la otra pestaña.
                </div>
              }
            >
              <MoleculeView3D
                molecule={molecule}
                rotationX={rotation.x}
                rotationY={rotation.y}
                zoom={zoom}
                selectedAtomId={selectedAtomId}
                onAtomClick={setSelectedAtomId}
              />
            </ErrorBoundary>
          )}
        </div>

        <p className="pointer-events-none absolute bottom-2 left-3 text-[11px] text-slate-400">
          {mode === '3d' ? 'Arrastrá para girar' : 'Arrastrá para mover'} · Tocá un átomo para ver
          sus datos
        </p>
      </div>

      {/* Datos del átomo seleccionado */}
      {info && (
        <div
          role="status"
          className="rounded-xl border border-accent/25 bg-accent/5 px-4 py-3 text-sm"
        >
          <p className="font-semibold text-white">{info.title}</p>
          <ul className="mt-1 space-y-0.5 text-slate-300">
            {info.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function IconButton({
  children,
  label,
  onClick,
  disabled,
  active,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={cn(
        'rounded-lg border p-2 transition disabled:opacity-30',
        active
          ? 'border-accent/50 bg-accent/15 text-accent'
          : 'border-white/10 bg-lab-900/60 text-slate-300 hover:border-white/25 hover:text-white',
      )}
    >
      {children}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Datos del átomo
// ---------------------------------------------------------------------------

interface AtomInfo {
  title: string;
  lines: string[];
}

/** Describe un átomo del grafo (o uno de sus hidrógenos, en la vista 3D). */
function describeAtom(molecule: Molecule, atomId: string): AtomInfo | null {
  const hydrogenMatch = /^(.*)H\d+$/.exec(atomId);
  if (hydrogenMatch) {
    const parentId = hydrogenMatch[1];
    const parent = molecule.structure.atoms.find((atom) => atom.id === parentId);
    return {
      title: 'Hidrógeno (H)',
      lines: [
        'Forma 1 solo enlace: es el átomo más simple de la molécula.',
        parent ? `Está unido a un átomo de ${elementName(parent.element)}.` : '',
      ].filter(Boolean),
    };
  }

  const atom = molecule.structure.atoms.find((candidate) => candidate.id === atomId);
  if (!atom) return null;

  const bonds = molecule.structure.bonds.filter(
    (bond) => bond.from === atom.id || bond.to === atom.id,
  );
  const doubles = bonds.filter((bond) => bond.order === 2).length;
  const triples = bonds.filter((bond) => bond.order === 3).length;

  const lines = [
    `Forma ${VALENCE[atom.element]} enlaces en total.`,
    `Acá está unido a ${bonds.length} ${bonds.length === 1 ? 'átomo' : 'átomos'} de la cadena y a ${atom.implicitH} ${atom.implicitH === 1 ? 'hidrógeno' : 'hidrógenos'}.`,
  ];

  if (doubles > 0) lines.push('Tiene un enlace doble: dos líneas entre los átomos.');
  if (triples > 0) lines.push('Tiene un enlace triple: tres líneas entre los átomos.');
  if (atom.inFunctionalGroup) lines.push('Forma parte del grupo funcional de la molécula.');

  return {
    title: `${capitalize(elementName(atom.element))} (${atom.element})`,
    lines,
  };
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
