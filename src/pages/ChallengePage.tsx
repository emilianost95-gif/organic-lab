import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Button, ButtonLink } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { MoleculeView2D } from '@/components/molecule/MoleculeView2D';
import { challengesForLevel } from '@/data/challenges';
import { getMolecule } from '@/data/molecules';
import { FAMILIES, getFamily } from '@/data/families';
import { FUNCTIONAL_GROUPS, functionalGroupLabel } from '@/data/functionalGroups';
import { POINTS } from '@/engine/scoring';
import { shuffle } from '@/engine/quiz';
import { progressActions, useProgress } from '@/hooks/useProgress';
import { LEVELS } from '@/types/assessment';
import type { Challenge, Level } from '@/types/assessment';
import type { ChainType, FunctionalGroupId } from '@/types/chemistry';
import { cn } from '@/utils/cn';

const LEVEL_COLOR: Record<Level, string> = {
  principiante: '#4ade80',
  intermedio: '#fbbf24',
  avanzado: '#f87171',
};

const CHAIN_LABEL: Record<ChainType, string> = {
  lineal: 'Lineal',
  ramificada: 'Ramificada',
  ciclica: 'Cíclica',
};

/** Sólo dos familias del curso son femeninas. */
function articleFor(family: string): string {
  return family === 'cetona' || family === 'amina' ? 'una' : 'un';
}

interface Step {
  key: string;
  question: string;
  options: { value: string; label: string }[];
  answer: string;
  explanation: string;
}

/** Las 5 preguntas de cada molécula, armadas desde sus datos reales. */
function stepsFor(challenge: Challenge): Step[] {
  const molecule = getMolecule(challenge.moleculeId);
  const { answers } = challenge;
  const family = getFamily(answers.family);
  const group = answers.functionalGroup
    ? FUNCTIONAL_GROUPS.find((item) => item.id === answers.functionalGroup)
    : null;

  return [
    {
      key: 'carbonos',
      question: '¿Cuántos carbonos tiene?',
      options: [1, 2, 3, 4, 5, 6].map((n) => ({ value: String(n), label: String(n) })),
      answer: String(answers.carbonCount),
      explanation: `Contando las letras C de la estructura son ${answers.carbonCount}. Los hidrógenos no cuentan.`,
    },
    {
      key: 'cadena',
      question: '¿Qué tipo de cadena es?',
      options: (['lineal', 'ramificada', 'ciclica'] as ChainType[]).map((value) => ({
        value,
        label: CHAIN_LABEL[value],
      })),
      answer: answers.chainType,
      explanation:
        answers.chainType === 'lineal'
          ? 'Los carbonos van uno atrás del otro, sin desvíos ni anillos: es lineal.'
          : answers.chainType === 'ramificada'
            ? 'Hay un carbono del que sale otra cadena hacia un costado: es ramificada.'
            : 'La cadena se cierra sobre sí misma formando un anillo: es cíclica.',
    },
    {
      key: 'enlace',
      question: '¿Qué tipo de enlace hay entre los carbonos?',
      options: [
        { value: 'simple', label: 'Sólo simples' },
        { value: 'doble', label: 'Hay uno doble' },
        { value: 'triple', label: 'Hay uno triple' },
      ],
      answer: answers.bondType,
      explanation:
        answers.bondType === 'simple'
          ? 'Entre los carbonos hay una sola línea en todos los casos: todos los enlaces son simples.'
          : answers.bondType === 'doble'
            ? 'Entre dos carbonos hay dos líneas paralelas: ese es el enlace doble.'
            : 'Entre dos carbonos hay tres líneas paralelas: ese es el enlace triple.',
    },
    {
      key: 'grupo',
      question: '¿Qué grupo funcional tiene?',
      options: [
        { value: 'ninguno', label: 'No tiene: es un hidrocarburo' },
        ...FUNCTIONAL_GROUPS.map((item) => ({
          value: item.id as string,
          label: functionalGroupLabel(item.id as FunctionalGroupId),
        })),
      ],
      answer: answers.functionalGroup ?? 'ninguno',
      explanation: group
        ? `${group.characteristic} Por eso el grupo es el ${group.name} (${group.notation}).`
        : 'La molécula tiene solamente carbono e hidrógeno, así que no hay grupo funcional: es un hidrocarburo.',
    },
    {
      key: 'familia',
      question: '¿A qué familia pertenece?',
      options: FAMILIES.map((item) => ({ value: item.id, label: item.plural })),
      answer: answers.family,
      explanation: `${family.shortDescription} Por eso ${molecule.name} es ${articleFor(answers.family)} ${family.name.toLowerCase()}.`,
    },
  ];
}

export function ChallengePage() {
  const progress = useProgress();
  const [level, setLevel] = useState<Level | null>(null);
  const [rounds, setRounds] = useState<Challenge[]>([]);
  const [roundIndex, setRoundIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [given, setGiven] = useState<Record<string, string>>({});
  const [points, setPoints] = useState(0);
  const [finished, setFinished] = useState(false);

  const start = (chosen: Level) => {
    setLevel(chosen);
    setRounds(shuffle(challengesForLevel(chosen)));
    setRoundIndex(0);
    setStepIndex(0);
    setGiven({});
    setPoints(0);
    setFinished(false);
  };

  const reset = () => {
    setLevel(null);
    setRounds([]);
    setFinished(false);
  };

  const challenge = rounds[roundIndex];
  const steps = useMemo(() => (challenge ? stepsFor(challenge) : []), [challenge]);

  // --- Selección de nivel -------------------------------------------------
  if (!level || !challenge) {
    return (
      <>
        <PageHeader
          eyebrow="Desafío Orgánico"
          title="Identificá la molécula en 5 pasos"
          description="Te aparece una estructura sin nombre y tenés que descifrarla: carbonos, tipo de cadena, tipo de enlace, grupo funcional y familia."
        />

        <Card className="mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400">Tu mejor puntaje</p>
              <p className="mt-1 font-mono text-2xl font-bold text-accent">
                {progress.challengeBest}
              </p>
            </div>
            <p className="text-sm text-slate-400">
              {progress.challengeRuns === 0
                ? 'Todavía no jugaste ninguna ronda.'
                : `Rondas jugadas: ${progress.challengeRuns}`}
            </p>
          </div>
        </Card>

        <div className="grid gap-3 sm:grid-cols-3">
          {LEVELS.map((item) => {
            const count = challengesForLevel(item).length;
            return (
              <Card key={item} accent={LEVEL_COLOR[item]} className="flex flex-col">
                <h2 className="text-base font-semibold capitalize text-white">{item}</h2>
                <p className="mt-1.5 flex-1 text-sm text-slate-400">
                  {count} moléculas · hasta {count * 5 * POINTS.challengeFieldCorrect} puntos
                </p>
                <Button className="mt-4" onClick={() => start(item)}>
                  Jugar
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
              </Card>
            );
          })}
        </div>
      </>
    );
  }

  // --- Resultados ---------------------------------------------------------
  if (finished) {
    const maxPoints = rounds.length * 5 * POINTS.challengeFieldCorrect;
    return (
      <>
        <PageHeader
          eyebrow={`Desafío ${level}`}
          title={`${points} puntos`}
          description={`Sobre un máximo de ${maxPoints} puntos en ${rounds.length} moléculas.`}
        />

        <Card className="mb-6">
          <ProgressBar
            value={points}
            max={maxPoints}
            color={LEVEL_COLOR[level]}
            label="Aciertos de la ronda"
          />
          {points > progress.challengeBest && (
            <p className="mt-4 flex items-center gap-2 text-sm text-amber-300">
              <Trophy size={16} aria-hidden="true" />
              ¡Nuevo mejor puntaje!
            </p>
          )}
        </Card>

        <div className="flex flex-wrap gap-2">
          <Button onClick={() => start(level)}>
            <RotateCcw size={16} aria-hidden="true" />
            Jugar de nuevo
          </Button>
          <Button variant="secondary" onClick={reset}>
            Elegir otro nivel
          </Button>
          <ButtonLink to="/laboratorio" variant="ghost">
            Ir al laboratorio
          </ButtonLink>
        </div>
      </>
    );
  }

  // --- Ronda en curso -----------------------------------------------------
  const molecule = getMolecule(challenge.moleculeId);
  const step = steps[stepIndex];
  if (!step) return null;

  const answer = given[step.key];
  const answered = answer !== undefined;
  const correct = answer === step.answer;
  const lastStep = stepIndex === steps.length - 1;
  const lastRound = roundIndex === rounds.length - 1;

  const choose = (value: string) => {
    if (answered) return;
    setGiven((prev) => ({ ...prev, [step.key]: value }));
    if (value === step.answer) setPoints((prev) => prev + POINTS.challengeFieldCorrect);
  };

  const advance = () => {
    if (!lastStep) {
      setStepIndex((value) => value + 1);
      return;
    }
    if (!lastRound) {
      setRoundIndex((value) => value + 1);
      setStepIndex(0);
      setGiven({});
      return;
    }
    progressActions.recordChallenge(points);
    setFinished(true);
  };

  return (
    <>
      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="text-sm text-slate-400">
          Molécula {roundIndex + 1} de {rounds.length} · paso {stepIndex + 1} de {steps.length}
        </p>
        <p className="font-mono text-sm text-accent">{points} pts</p>
      </div>

      <ProgressBar
        value={roundIndex * steps.length + stepIndex}
        max={rounds.length * steps.length}
        color={LEVEL_COLOR[level]}
        showValue={false}
        className="mb-5"
      />

      <Card className="mb-5">
        <div className="flex h-44 items-center justify-center rounded-xl border border-white/10 bg-lab-950/60 p-3">
          <MoleculeView2D molecule={molecule} anonymous highlightFunctionalGroup={false} />
        </div>
        <p className="mt-3 text-center text-xs text-slate-400">
          Molécula sin identificar · se revela al final de los 5 pasos
        </p>
      </Card>

      <section aria-label="Pregunta del desafío" className="rounded-2xl border border-white/10 bg-lab-900/70 p-5">
        <h2 className="text-base font-semibold text-white sm:text-lg">{step.question}</h2>

        <div className="mt-4 flex flex-wrap gap-2">
          {step.options.map((option) => {
            const state = !answered
              ? 'idle'
              : option.value === step.answer
                ? 'correct'
                : option.value === answer
                  ? 'wrong'
                  : 'muted';
            return (
              <button
                key={option.value}
                type="button"
                disabled={answered}
                onClick={() => choose(option.value)}
                className={cn(
                  'rounded-xl border px-3.5 py-2.5 text-sm transition',
                  state === 'correct' && 'border-emerald-400/50 bg-emerald-400/10 text-emerald-100',
                  state === 'wrong' && 'border-red-400/50 bg-red-400/10 text-red-100',
                  state === 'muted' && 'border-white/5 bg-lab-800/40 text-slate-400',
                  state === 'idle' && 'border-white/10 bg-lab-800 text-slate-200 hover:border-white/30',
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {answered && (
          <div
            role="status"
            className={cn(
              'mt-4 rounded-xl border px-4 py-3',
              correct ? 'border-emerald-400/30 bg-emerald-400/5' : 'border-red-400/30 bg-red-400/5',
            )}
          >
            <p
              className={cn(
                'flex items-center gap-2 text-sm font-semibold',
                correct ? 'text-emerald-300' : 'text-red-300',
              )}
            >
              {correct ? <CheckCircle2 size={16} aria-hidden="true" /> : <XCircle size={16} aria-hidden="true" />}
              {correct ? `Correcto. +${POINTS.challengeFieldCorrect} puntos` : 'Incorrecto.'}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-300">{step.explanation}</p>
          </div>
        )}

        {answered && lastStep && (
          <div className="mt-4 rounded-xl border border-accent/30 bg-accent/5 px-4 py-3">
            <p className="text-sm text-slate-300">
              La molécula era <span className="font-semibold text-white">{molecule.name}</span>
              {molecule.commonName ? ` (${molecule.commonName})` : ''}. {molecule.everydayUse}
            </p>
          </div>
        )}

        {answered && (
          <div className="mt-4 flex justify-end">
            <Button onClick={advance}>
              {!lastStep
                ? 'Siguiente paso'
                : !lastRound
                  ? 'Siguiente molécula'
                  : 'Ver resultado'}
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
        )}
      </section>

      <div className="mt-5 text-center">
        <button
          type="button"
          onClick={reset}
          className="text-xs text-slate-400 underline hover:text-slate-300"
        >
          Salir del desafío
        </button>
      </div>
    </>
  );
}
