import { useMemo, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { MoleculeView2D } from '@/components/molecule/MoleculeView2D';
import { getMolecule } from '@/data/molecules';
import { functionalGroupLabel } from '@/data/functionalGroups';
import { shuffle } from '@/engine/quiz';
import type { AnsweredQuestion, QuizQuestion } from '@/types/assessment';
import { cn } from '@/utils/cn';

interface QuestionCardProps {
  question: QuizQuestion;
  onAnswer: (correct: boolean, given: AnsweredQuestion['given']) => void;
}

const TYPE_LABEL: Record<QuizQuestion['type'], string> = {
  alternativas: 'Alternativas',
  'verdadero-falso': 'Verdadero o falso',
  'identificar-grupo': 'Identificar el grupo funcional',
  'identificar-molecula': 'Identificar la molécula',
  relacionar: 'Relacionar',
};

/**
 * Una pregunta del quiz, del tipo que sea.
 * Al responder muestra siempre la explicación, se haya acertado o no.
 */
export function QuestionCard({ question, onAnswer }: QuestionCardProps) {
  const [answered, setAnswered] = useState(false);
  const [correct, setCorrect] = useState(false);

  const resolve = (isCorrect: boolean, given: AnsweredQuestion['given']) => {
    if (answered) return;
    setAnswered(true);
    setCorrect(isCorrect);
    onAnswer(isCorrect, given);
  };

  return (
    <section
      aria-label="Pregunta"
      className="rounded-2xl border border-white/10 bg-lab-900/70 p-5 sm:p-6"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
        {TYPE_LABEL[question.type]} · {question.topic}
      </p>

      {question.type === 'alternativas' && (
        <MultipleChoice question={question} answered={answered} onResolve={resolve} />
      )}
      {question.type === 'verdadero-falso' && (
        <TrueFalse question={question} answered={answered} onResolve={resolve} />
      )}
      {question.type === 'identificar-grupo' && (
        <IdentifyGroup question={question} answered={answered} onResolve={resolve} />
      )}
      {question.type === 'identificar-molecula' && (
        <IdentifyMolecule question={question} answered={answered} onResolve={resolve} />
      )}
      {question.type === 'relacionar' && (
        <MatchPairs question={question} answered={answered} onResolve={resolve} />
      )}

      {answered && (
        <div
          role="status"
          className={cn(
            'mt-5 rounded-xl border px-4 py-3',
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
            {correct ? 'Correcto.' : 'Incorrecto.'}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-300">{question.explanation}</p>
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------

function optionClasses(state: 'idle' | 'correct' | 'wrong' | 'muted'): string {
  switch (state) {
    case 'correct':
      return 'border-emerald-400/50 bg-emerald-400/10 text-emerald-100';
    case 'wrong':
      return 'border-red-400/50 bg-red-400/10 text-red-100';
    case 'muted':
      return 'border-white/5 bg-lab-800/40 text-slate-400';
    default:
      return 'border-white/10 bg-lab-800 text-slate-200 hover:border-white/30';
  }
}

function OptionList({
  options,
  correctIndex,
  answered,
  chosen,
  onChoose,
}: {
  options: string[];
  correctIndex: number;
  answered: boolean;
  chosen: number | null;
  onChoose: (index: number) => void;
}) {
  return (
    <ul className="mt-4 space-y-2">
      {options.map((option, index) => {
        const state = !answered
          ? 'idle'
          : index === correctIndex
            ? 'correct'
            : index === chosen
              ? 'wrong'
              : 'muted';
        return (
          <li key={option}>
            <button
              type="button"
              disabled={answered}
              onClick={() => onChoose(index)}
              className={cn(
                'w-full rounded-xl border px-4 py-3 text-left text-sm transition',
                optionClasses(state),
              )}
            >
              {option}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function Stage({ moleculeId }: { moleculeId: string }) {
  return (
    <div className="mt-4 flex h-40 items-center justify-center rounded-xl border border-white/10 bg-lab-950/60 p-3">
      <MoleculeView2D molecule={getMolecule(moleculeId)} />
    </div>
  );
}

// ---------------------------------------------------------------------------

type Resolver = (correct: boolean, given: AnsweredQuestion['given']) => void;

/**
 * Mezcla las alternativas en cada intento.
 *
 * Sin esto, la respuesta correcta queda siempre en el mismo lugar y el
 * estudiante aprende a apretar la primera opción en vez de a razonar.
 */
function useShuffledOptions(options: string[], correctIndex: number) {
  return useMemo(() => {
    const mixed = shuffle(options.map((label, index) => ({ label, index })));
    return {
      labels: mixed.map((item) => item.label),
      correctIndex: mixed.findIndex((item) => item.index === correctIndex),
      /** Del índice mezclado al índice original, para guardar la respuesta. */
      toOriginal: (index: number) => mixed[index]?.index ?? -1,
    };
    // Las opciones vienen de datos estáticos: se mezclan una vez por pregunta.
  }, [options, correctIndex]);
}

function MultipleChoice({
  question,
  answered,
  onResolve,
}: {
  question: Extract<QuizQuestion, { type: 'alternativas' }>;
  answered: boolean;
  onResolve: Resolver;
}) {
  const [chosen, setChosen] = useState<number | null>(null);
  const mixed = useShuffledOptions(question.options, question.correctIndex);

  return (
    <>
      <h2 className="mt-2 text-base font-semibold leading-snug text-white sm:text-lg">
        {question.question}
      </h2>
      <OptionList
        options={mixed.labels}
        correctIndex={mixed.correctIndex}
        answered={answered}
        chosen={chosen}
        onChoose={(index) => {
          setChosen(index);
          onResolve(index === mixed.correctIndex, mixed.toOriginal(index));
        }}
      />
    </>
  );
}

function TrueFalse({
  question,
  answered,
  onResolve,
}: {
  question: Extract<QuizQuestion, { type: 'verdadero-falso' }>;
  answered: boolean;
  onResolve: Resolver;
}) {
  const [chosen, setChosen] = useState<boolean | null>(null);
  const options: { value: boolean; label: string }[] = [
    { value: true, label: 'Verdadero' },
    { value: false, label: 'Falso' },
  ];

  return (
    <>
      <h2 className="mt-2 text-base font-semibold leading-snug text-white sm:text-lg">
        {question.statement}
      </h2>
      <div className="mt-4 flex gap-2">
        {options.map((option) => {
          const state = !answered
            ? 'idle'
            : option.value === question.answer
              ? 'correct'
              : option.value === chosen
                ? 'wrong'
                : 'muted';
          return (
            <button
              key={option.label}
              type="button"
              disabled={answered}
              onClick={() => {
                setChosen(option.value);
                onResolve(option.value === question.answer, option.value);
              }}
              className={cn(
                'flex-1 rounded-xl border px-4 py-3 text-sm font-medium transition',
                optionClasses(state),
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </>
  );
}

function IdentifyGroup({
  question,
  answered,
  onResolve,
}: {
  question: Extract<QuizQuestion, { type: 'identificar-grupo' }>;
  answered: boolean;
  onResolve: Resolver;
}) {
  const [chosen, setChosen] = useState<number | null>(null);
  const mixed = useShuffledOptions(
    question.options.map(functionalGroupLabel),
    question.options.indexOf(question.answer),
  );

  return (
    <>
      <h2 className="mt-2 text-base font-semibold leading-snug text-white sm:text-lg">
        ¿Qué grupo funcional tiene esta molécula?
      </h2>
      <Stage moleculeId={question.moleculeId} />
      <OptionList
        options={mixed.labels}
        correctIndex={mixed.correctIndex}
        answered={answered}
        chosen={chosen}
        onChoose={(index) => {
          const option = question.options[mixed.toOriginal(index)];
          if (!option) return;
          setChosen(index);
          onResolve(index === mixed.correctIndex, option);
        }}
      />
    </>
  );
}

function IdentifyMolecule({
  question,
  answered,
  onResolve,
}: {
  question: Extract<QuizQuestion, { type: 'identificar-molecula' }>;
  answered: boolean;
  onResolve: Resolver;
}) {
  const [chosen, setChosen] = useState<number | null>(null);
  const mixed = useShuffledOptions(question.options, question.correctIndex);

  return (
    <>
      <h2 className="mt-2 text-base font-semibold leading-snug text-white sm:text-lg">
        ¿Qué molécula es esta?
      </h2>
      <Stage moleculeId={question.moleculeId} />
      <OptionList
        options={mixed.labels}
        correctIndex={mixed.correctIndex}
        answered={answered}
        chosen={chosen}
        onChoose={(index) => {
          setChosen(index);
          onResolve(index === mixed.correctIndex, mixed.toOriginal(index));
        }}
      />
    </>
  );
}

function MatchPairs({
  question,
  answered,
  onResolve,
}: {
  question: Extract<QuizQuestion, { type: 'relacionar' }>;
  answered: boolean;
  onResolve: Resolver;
}) {
  const examples = useMemo(() => shuffle(question.pairs.map((pair) => pair.example)), [question]);
  const [choices, setChoices] = useState<Record<string, string>>({});

  const complete = question.pairs.every((pair) => choices[pair.concept]);
  const allCorrect = question.pairs.every((pair) => choices[pair.concept] === pair.example);

  return (
    <>
      <h2 className="mt-2 text-base font-semibold leading-snug text-white sm:text-lg">
        {question.question}
      </h2>

      <ul className="mt-4 space-y-2">
        {question.pairs.map((pair) => {
          const chosen = choices[pair.concept];
          const state = !answered
            ? 'idle'
            : chosen === pair.example
              ? 'correct'
              : 'wrong';
          return (
            <li
              key={pair.concept}
              className={cn(
                'flex flex-wrap items-center gap-3 rounded-xl border px-4 py-3',
                optionClasses(state),
              )}
            >
              <span className="min-w-32 text-sm font-medium">{pair.concept}</span>
              <label className="sr-only" htmlFor={`par-${pair.concept}`}>
                Elegí la opción que corresponde a {pair.concept}
              </label>
              <select
                id={`par-${pair.concept}`}
                disabled={answered}
                value={chosen ?? ''}
                onChange={(event) =>
                  setChoices((prev) => ({ ...prev, [pair.concept]: event.target.value }))
                }
                className="flex-1 rounded-lg border border-white/10 bg-lab-950/70 px-3 py-2 text-sm text-slate-100"
              >
                <option value="">Elegí una opción…</option>
                {examples.map((example) => (
                  <option key={example} value={example}>
                    {example}
                  </option>
                ))}
              </select>
              {answered && chosen !== pair.example && (
                <span className="w-full text-xs text-slate-400">
                  Correcto: {pair.example}
                </span>
              )}
            </li>
          );
        })}
      </ul>

      {!answered && (
        <button
          type="button"
          disabled={!complete}
          onClick={() => onResolve(allCorrect, allCorrect)}
          className="mt-3 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-lab-950 transition hover:bg-accent-soft disabled:opacity-40"
        >
          Comprobar
        </button>
      )}
    </>
  );
}
