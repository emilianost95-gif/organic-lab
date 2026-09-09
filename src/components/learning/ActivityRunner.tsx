import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, Lightbulb } from 'lucide-react';
import { MoleculeView2D } from '@/components/molecule/MoleculeView2D';
import { Formula } from '@/components/molecule/Formula';
import { Button } from '@/components/ui/Button';
import { getMolecule } from '@/data/molecules';
import { getFamily } from '@/data/families';
import { functionalGroupLabel } from '@/data/functionalGroups';
import type {
  Activity,
  ClassifyActivity,
  CountCarbonsActivity,
  ExploreMoleculeActivity,
  IdentifyGroupActivity,
  OrderActivity,
} from '@/types/learning';
import type { FamilyId } from '@/types/chemistry';
import { cn } from '@/utils/cn';

interface ActivityRunnerProps {
  activity: Activity;
  onSolved: () => void;
}

/** Despacha la actividad según su tipo. Cada una avisa cuando se resolvió. */
export function ActivityRunner({ activity, onSolved }: ActivityRunnerProps) {
  return (
    <section
      aria-label="Actividad interactiva"
      className="rounded-2xl border border-accent/25 bg-accent/5 p-5"
    >
      <div className="mb-4 flex items-start gap-2.5">
        <Lightbulb size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">Actividad</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-200">{activity.prompt}</p>
        </div>
      </div>

      {activity.kind === 'contar-carbonos' && (
        <CountCarbons activity={activity} onSolved={onSolved} />
      )}
      {activity.kind === 'identificar-grupo' && (
        <IdentifyGroup activity={activity} onSolved={onSolved} />
      )}
      {activity.kind === 'clasificar' && <Classify activity={activity} onSolved={onSolved} />}
      {activity.kind === 'explorar-molecula' && (
        <ExploreMolecule activity={activity} onSolved={onSolved} />
      )}
      {activity.kind === 'ordenar' && <OrderItems activity={activity} onSolved={onSolved} />}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Piezas compartidas
// ---------------------------------------------------------------------------

function SuccessNote({ message }: { message: string }) {
  return (
    <p
      role="status"
      className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm leading-relaxed text-emerald-200"
    >
      <CheckCircle2 size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

function RetryNote({ message }: { message: string }) {
  return (
    <p
      role="status"
      className="mt-4 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm leading-relaxed text-amber-200"
    >
      {message}
    </p>
  );
}

function MoleculeStage({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 flex h-40 items-center justify-center rounded-xl border border-white/10 bg-lab-950/60 p-3">
      {children}
    </div>
  );
}

/** Marca la actividad como resuelta una sola vez. */
function useSolvedOnce(solved: boolean, onSolved: () => void) {
  useEffect(() => {
    if (solved) onSolved();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [solved]);
}

// ---------------------------------------------------------------------------
// 1. Contar carbonos
// ---------------------------------------------------------------------------

function CountCarbons({
  activity,
  onSolved,
}: {
  activity: CountCarbonsActivity;
  onSolved: () => void;
}) {
  const molecule = getMolecule(activity.moleculeId);
  const [choice, setChoice] = useState<number | null>(null);
  const solved = choice === activity.answer;
  useSolvedOnce(solved, onSolved);

  return (
    <div>
      <MoleculeStage>
        <MoleculeView2D molecule={molecule} />
      </MoleculeStage>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Cantidad de carbonos">
        {[1, 2, 3, 4, 5, 6].map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setChoice(value)}
            aria-pressed={choice === value}
            className={cn(
              'h-11 w-11 rounded-xl border font-mono text-base transition',
              choice === value && value === activity.answer
                ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-200'
                : choice === value
                  ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                  : 'border-white/10 bg-lab-800 text-slate-200 hover:border-white/30',
            )}
          >
            {value}
          </button>
        ))}
      </div>

      {solved && <SuccessNote message={activity.successMessage} />}
      {choice !== null && !solved && (
        <RetryNote
          message={`No es ${choice}. Contá sólo las letras C de la estructura: los hidrógenos no cuentan.`}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. Identificar el grupo funcional
// ---------------------------------------------------------------------------

function IdentifyGroup({
  activity,
  onSolved,
}: {
  activity: IdentifyGroupActivity;
  onSolved: () => void;
}) {
  const molecule = getMolecule(activity.moleculeId);
  const [choice, setChoice] = useState<string | null>(null);
  const solved = choice === activity.answer;
  useSolvedOnce(solved, onSolved);

  return (
    <div>
      <MoleculeStage>
        <MoleculeView2D molecule={molecule} />
      </MoleculeStage>

      <div className="flex flex-col gap-2">
        {activity.options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setChoice(option)}
            aria-pressed={choice === option}
            className={cn(
              'rounded-xl border px-4 py-2.5 text-left text-sm transition',
              choice === option && option === activity.answer
                ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-200'
                : choice === option
                  ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                  : 'border-white/10 bg-lab-800 text-slate-200 hover:border-white/30',
            )}
          >
            {functionalGroupLabel(option)}
          </button>
        ))}
      </div>

      {solved && <SuccessNote message={activity.successMessage} />}
      {choice !== null && !solved && (
        <RetryNote message="Ese no es. Fijate qué átomos están resaltados en la estructura y qué forma tienen." />
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. Clasificar por familia
// ---------------------------------------------------------------------------

function Classify({ activity, onSolved }: { activity: ClassifyActivity; onSolved: () => void }) {
  const [answers, setAnswers] = useState<Record<string, FamilyId>>({});
  const solved = activity.items.every((item) => answers[item.moleculeId] === item.family);
  useSolvedOnce(solved, onSolved);

  return (
    <div className="space-y-3">
      {activity.items.map((item) => {
        const molecule = getMolecule(item.moleculeId);
        const chosen = answers[item.moleculeId];
        const correct = chosen === item.family;

        return (
          <div
            key={item.moleculeId}
            className="rounded-xl border border-white/10 bg-lab-900/60 p-3 sm:flex sm:items-center sm:gap-4"
          >
            <div className="h-24 w-full shrink-0 sm:w-40">
              <MoleculeView2D molecule={molecule} highlightFunctionalGroup={false} />
            </div>
            <div className="mt-2 min-w-0 flex-1 sm:mt-0">
              <p className="text-sm font-medium text-white">
                {molecule.name}{' '}
                <Formula value={molecule.condensedFormula} className="text-xs text-slate-400" />
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {activity.families.map((familyId) => {
                  const family = getFamily(familyId);
                  const isChosen = chosen === familyId;
                  return (
                    <button
                      key={familyId}
                      type="button"
                      aria-pressed={isChosen}
                      aria-label={`${molecule.name}: ${family.name}`}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [item.moleculeId]: familyId }))
                      }
                      className={cn(
                        'rounded-lg border px-2.5 py-1.5 text-xs transition',
                        isChosen && correct
                          ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-200'
                          : isChosen
                            ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                            : 'border-white/10 bg-lab-800 text-slate-300 hover:border-white/30',
                      )}
                    >
                      {family.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}

      {solved && <SuccessNote message={activity.successMessage} />}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. Explorar la molécula haciendo clic
// ---------------------------------------------------------------------------

function ExploreMolecule({
  activity,
  onSolved,
}: {
  activity: ExploreMoleculeActivity;
  onSolved: () => void;
}) {
  const molecule = getMolecule(activity.moleculeId);
  const [found, setFound] = useState<string[]>([]);
  const [wrong, setWrong] = useState(false);
  const solved = found.length === activity.targets.length;
  useSolvedOnce(solved, onSolved);

  const clickable = useMemo(() => molecule.structure.atoms.map((atom) => atom.id), [molecule]);
  const current = activity.targets[found.length];

  const handleClick = (atomId: string) => {
    if (solved) return;
    if (current && atomId === current.atomId) {
      setWrong(false);
      setFound((prev) => [...prev, atomId]);
    } else {
      setWrong(true);
    }
  };

  return (
    <div>
      <MoleculeStage>
        <MoleculeView2D
          molecule={molecule}
          clickableAtomIds={solved ? [] : clickable}
          onAtomClick={handleClick}
          selectedAtomIds={found}
        />
      </MoleculeStage>

      {!solved && current && (
        <p className="text-sm text-slate-400">
          <span className="font-mono text-xs text-accent">
            {found.length + 1}/{activity.targets.length}
          </span>{' '}
          Pista: {current.hint}
        </p>
      )}

      {solved && <SuccessNote message={activity.successMessage} />}
      {wrong && !solved && (
        <RetryNote message="Ese átomo no es. Volvé a leer la pista y probá con otro." />
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 5. Ordenar
// ---------------------------------------------------------------------------

function OrderItems({ activity, onSolved }: { activity: OrderActivity; onSolved: () => void }) {
  const [order, setOrder] = useState<number[]>(() => activity.items.map((_, index) => index));
  const [checked, setChecked] = useState(false);
  const solved =
    checked && order.length === activity.correctOrder.length &&
    order.every((value, index) => value === activity.correctOrder[index]);
  useSolvedOnce(solved, onSolved);

  const move = (position: number, direction: -1 | 1) => {
    const target = position + direction;
    if (target < 0 || target >= order.length) return;
    setChecked(false);
    setOrder((prev) => {
      const next = [...prev];
      const a = next[position];
      const b = next[target];
      if (a === undefined || b === undefined) return prev;
      next[position] = b;
      next[target] = a;
      return next;
    });
  };

  return (
    <div>
      <ol className="space-y-2">
        {order.map((itemIndex, position) => (
          <li
            key={itemIndex}
            className={cn(
              'flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm transition',
              solved
                ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-100'
                : 'border-white/10 bg-lab-800 text-slate-200',
            )}
          >
            <span className="font-mono text-xs text-slate-400">{position + 1}</span>
            <span className="flex-1">{activity.items[itemIndex]}</span>
            <button
              type="button"
              onClick={() => move(position, -1)}
              disabled={position === 0}
              aria-label={`Subir ${activity.items[itemIndex]}`}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/5 hover:text-white disabled:opacity-30"
            >
              <ArrowUp size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => move(position, 1)}
              disabled={position === order.length - 1}
              aria-label={`Bajar ${activity.items[itemIndex]}`}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/5 hover:text-white disabled:opacity-30"
            >
              <ArrowDown size={15} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>

      {!solved && (
        <Button variant="secondary" size="sm" className="mt-3" onClick={() => setChecked(true)}>
          Comprobar orden
        </Button>
      )}

      {solved && <SuccessNote message={activity.successMessage} />}
      {checked && !solved && (
        <RetryNote message="Todavía no está en el orden correcto. Movelos con las flechas y volvé a comprobar." />
      )}
    </div>
  );
}
