import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, Lightbulb, Sparkles } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { MoleculeView2D } from '@/components/molecule/MoleculeView2D';
import { Formula } from '@/components/molecule/Formula';
import { buildMolecule } from '@/engine/builder';
import { isChainGroup } from '@/engine/classifier';
import { MAX_CARBONS, suffixExplanation } from '@/engine/nomenclature';
import { MOLECULES } from '@/data/molecules';
import { getFamily } from '@/data/families';
import { functionalGroupLabel } from '@/data/functionalGroups';
import { progressActions } from '@/hooks/useProgress';
import type { BondOrder, FunctionalGroupId, Molecule, MoleculeSpec } from '@/types/chemistry';
import { cn } from '@/utils/cn';

const GROUPS: (FunctionalGroupId | null)[] = [
  null,
  'hidroxilo',
  'carbonilo-terminal',
  'carbonilo-interno',
  'carboxilo',
  'eter',
  'ester',
  'amino',
];

const BOND_OPTIONS: { value: BondOrder; label: string }[] = [
  { value: 1, label: 'Simple' },
  { value: 2, label: 'Doble' },
  { value: 3, label: 'Triple' },
];

/** Retos para que el estudiante tenga a dónde apuntar. */
const CHALLENGES: { moleculeId: string; hint: string }[] = [
  { moleculeId: 'etanol', hint: 'El alcohol de los geles desinfectantes' },
  { moleculeId: 'acido-etanoico', hint: 'Lo que hace ácido al vinagre' },
  { moleculeId: 'propanona', hint: 'El componente del quitaesmalte' },
  { moleculeId: 'butano', hint: 'El gas de los encendedores' },
];

export function BuilderPage() {
  const [carbonCount, setCarbonCount] = useState(2);
  const [bondOrder, setBondOrder] = useState<BondOrder>(1);
  const [bondPosition, setBondPosition] = useState(1);
  const [functionalGroup, setFunctionalGroup] = useState<FunctionalGroupId | null>(null);
  const [groupPosition, setGroupPosition] = useState(1);
  const [discovered, setDiscovered] = useState<string[]>([]);

  // Si se acorta la cadena, las posiciones elegidas pueden quedar fuera de rango.
  useEffect(() => {
    setBondPosition((value) => Math.min(value, Math.max(1, carbonCount - 1)));
    setGroupPosition((value) => Math.min(value, Math.max(1, carbonCount)));
  }, [carbonCount]);

  const spec: MoleculeSpec = {
    carbonCount,
    bondOrder,
    bondPosition,
    functionalGroup,
    groupPosition,
  };

  const result = useMemo(() => buildMolecule(spec), [
    carbonCount,
    bondOrder,
    bondPosition,
    functionalGroup,
    groupPosition,
  ]);

  const match = result.ok ? findCatalogMatch(result.molecule) : undefined;

  // Descubrir una molécula real suma puntos, una sola vez.
  useEffect(() => {
    if (!match) return;
    progressActions.exploreMolecule(match.id);
    setDiscovered((prev) => (prev.includes(match.id) ? prev : [...prev, match.id]));
  }, [match]);

  const chainGroup = isChainGroup(functionalGroup);
  const maxGroupPosition = chainGroup ? Math.max(1, carbonCount - 1) : carbonCount;

  return (
    <>
      <PageHeader
        eyebrow="Construye tu molécula"
        title="Armala vos y comprobá si puede existir"
        description="Elegí los carbonos, el tipo de enlace y el grupo funcional. Si la estructura no puede existir, la aplicación te explica por qué."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        {/* Controles */}
        <div className="space-y-4">
          <Card>
            <ControlGroup label={`Cantidad de carbonos: ${carbonCount}`}>
              <div className="flex flex-wrap gap-1.5">
                {Array.from({ length: MAX_CARBONS }, (_, index) => index + 1).map((value) => (
                  <Chip
                    key={value}
                    active={carbonCount === value}
                    onClick={() => setCarbonCount(value)}
                    ariaLabel={`${value} ${value === 1 ? 'carbono' : 'carbonos'}`}
                  >
                    {value}
                  </Chip>
                ))}
              </div>
            </ControlGroup>
          </Card>

          <Card>
            <ControlGroup label="Tipo de enlace entre carbonos">
              <div className="flex flex-wrap gap-1.5">
                {BOND_OPTIONS.map((option) => (
                  <Chip
                    key={option.value}
                    active={bondOrder === option.value}
                    onClick={() => setBondOrder(option.value)}
                  >
                    {option.label}
                  </Chip>
                ))}
              </div>
            </ControlGroup>

            {bondOrder > 1 && (
              <div className="mt-4">
                <ControlGroup label={`El enlace múltiple va entre el carbono ${bondPosition} y el ${bondPosition + 1}`}>
                  <div className="flex flex-wrap gap-1.5">
                    {Array.from({ length: Math.max(1, carbonCount - 1) }, (_, i) => i + 1).map(
                      (value) => (
                        <Chip
                          key={value}
                          active={bondPosition === value}
                          onClick={() => setBondPosition(value)}
                          ariaLabel={`Enlace entre el carbono ${value} y el ${value + 1}`}
                        >
                          {value}–{value + 1}
                        </Chip>
                      ),
                    )}
                  </div>
                </ControlGroup>
              </div>
            )}
          </Card>

          <Card>
            <ControlGroup label="Grupo funcional">
              <div className="flex flex-wrap gap-1.5">
                {GROUPS.map((group) => (
                  <Chip
                    key={group ?? 'ninguno'}
                    active={functionalGroup === group}
                    onClick={() => setFunctionalGroup(group)}
                  >
                    {group ? functionalGroupLabel(group) : 'Ninguno'}
                  </Chip>
                ))}
              </div>
            </ControlGroup>

            {functionalGroup && (
              <div className="mt-4">
                <ControlGroup
                  label={
                    chainGroup
                      ? `El oxígeno de la cadena va después del carbono ${groupPosition}`
                      : `El grupo va en el carbono ${groupPosition}`
                  }
                >
                  <div className="flex flex-wrap gap-1.5">
                    {Array.from({ length: maxGroupPosition }, (_, i) => i + 1).map((value) => (
                      <Chip
                        key={value}
                        active={groupPosition === value}
                        onClick={() => setGroupPosition(value)}
                        ariaLabel={`Posición ${value}`}
                      >
                        {value}
                      </Chip>
                    ))}
                  </div>
                </ControlGroup>
              </div>
            )}
          </Card>

          {/* Retos */}
          <Card>
            <h2 className="text-sm font-semibold text-white">Retos</h2>
            <p className="mt-1 text-sm text-slate-400">
              Intentá armar estas moléculas usando sólo los controles de arriba.
            </p>
            <ul className="mt-3 space-y-2">
              {CHALLENGES.map((challenge) => {
                const molecule = MOLECULES.find((item) => item.id === challenge.moleculeId);
                const done = discovered.includes(challenge.moleculeId);
                if (!molecule) return null;
                return (
                  <li
                    key={challenge.moleculeId}
                    className={cn(
                      'flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm',
                      done
                        ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-100'
                        : 'border-white/10 bg-lab-800/60 text-slate-300',
                    )}
                  >
                    {done ? (
                      <CheckCircle2 size={15} className="shrink-0" aria-hidden="true" />
                    ) : (
                      <span
                        className="h-3.5 w-3.5 shrink-0 rounded-full border border-slate-600"
                        aria-hidden="true"
                      />
                    )}
                    <span className="flex-1">{challenge.hint}</span>
                    {done && <span className="text-xs">{molecule.name}</span>}
                  </li>
                );
              })}
            </ul>
          </Card>
        </div>

        {/* Resultado */}
        <div className="space-y-4 lg:sticky lg:top-6 lg:self-start">
          {result.ok ? (
            <ResultPanel molecule={result.molecule} spec={spec} match={match} />
          ) : (
            <Card className="border-red-400/35 bg-red-400/5">
              <div className="flex items-start gap-3">
                <AlertTriangle size={18} className="mt-0.5 shrink-0 text-red-300" aria-hidden="true" />
                <div>
                  <h2 className="text-base font-semibold text-red-200">{result.reason}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {result.explanation}
                  </p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------

function ResultPanel({
  molecule,
  spec,
  match,
}: {
  molecule: Molecule;
  spec: MoleculeSpec;
  match: Molecule | undefined;
}) {
  const family = getFamily(molecule.family);

  return (
    <>
      <Card accent={family.color}>
        <div className="mb-4 flex h-48 items-center justify-center rounded-xl border border-white/10 bg-lab-950/60 p-3">
          <MoleculeView2D molecule={molecule} />
        </div>

        <h2 className="text-xl font-bold text-white">
          {molecule.name.charAt(0).toUpperCase() + molecule.name.slice(1)}
        </h2>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <Badge color={family.color}>{family.name}</Badge>
          <Badge>
            <Formula value={molecule.molecularFormula} />
          </Badge>
          <Badge>
            <Formula value={molecule.condensedFormula} />
          </Badge>
        </div>

        <div className="mt-4 rounded-xl border border-white/10 bg-lab-950/40 px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Por qué se llama así
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
            El prefijo cuenta los carbonos: {molecule.carbonCount}{' '}
            {molecule.carbonCount === 1 ? 'carbono' : 'carbonos'}.{' '}
            {suffixExplanation(spec.functionalGroup, spec.bondOrder)}
          </p>
        </div>
      </Card>

      {match ? (
        <Card className="border-emerald-400/35 bg-emerald-400/5">
          <div className="flex items-start gap-3">
            <Sparkles size={18} className="mt-0.5 shrink-0 text-emerald-300" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-semibold text-emerald-200">
                ¡Esta molécula existe de verdad!
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                Armaste {match.name}
                {match.commonName ? ` (${match.commonName})` : ''}. {match.everydayUse}
              </p>
              <Link
                to={`/laboratorio/${match.id}`}
                className="mt-2 inline-block text-sm text-accent hover:underline"
              >
                Verla en el laboratorio
              </Link>
            </div>
          </div>
        </Card>
      ) : (
        <Card>
          <div className="flex items-start gap-3">
            <Lightbulb size={18} className="mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-slate-400">
              La estructura es válida: todos los átomos cumplen con su cantidad de enlaces. No está
              en el catálogo del laboratorio, pero eso no significa que no exista: hay millones de
              compuestos orgánicos.
            </p>
          </div>
        </Card>
      )}
    </>
  );
}

function ControlGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label}>
      <p className="mb-2 text-sm font-medium text-slate-300">{label}</p>
      {children}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
  ariaLabel,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  ariaLabel?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={ariaLabel}
      onClick={onClick}
      className={cn(
        'min-w-9 rounded-lg border px-2.5 py-1.5 text-xs transition',
        active
          ? 'border-accent/50 bg-accent/15 font-semibold text-accent'
          : 'border-white/10 bg-lab-800 text-slate-300 hover:border-white/30',
      )}
    >
      {children}
    </button>
  );
}

/** ¿La molécula construida coincide con alguna del catálogo? */
function findCatalogMatch(built: Molecule): Molecule | undefined {
  return MOLECULES.find(
    (candidate) =>
      candidate.molecularFormula === built.molecularFormula &&
      candidate.family === built.family &&
      candidate.carbonCount === built.carbonCount &&
      candidate.functionalGroup === built.functionalGroup &&
      candidate.chainType === 'lineal',
  );
}
