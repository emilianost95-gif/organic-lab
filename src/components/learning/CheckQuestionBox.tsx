import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { CheckQuestion } from '@/types/learning';
import { cn } from '@/utils/cn';

interface CheckQuestionBoxProps {
  question: CheckQuestion;
  onAnswered: (correct: boolean) => void;
  /** Encabezado del bloque. Cambia según dónde se use. */
  title?: string;
  className?: string;
}

/**
 * Pregunta de comprensión.
 * Regla del proyecto: la explicación se muestra siempre, se acierte o no.
 */
export function CheckQuestionBox({
  question,
  onAnswered,
  title = 'Comprobá que entendiste',
  className,
}: CheckQuestionBoxProps) {
  const [choice, setChoice] = useState<number | null>(null);
  const answered = choice !== null;
  const correct = choice === question.correctIndex;

  const handleChoice = (index: number) => {
    if (answered) return;
    setChoice(index);
    onAnswered(index === question.correctIndex);
  };

  return (
    <section
      aria-label="Pregunta de comprensión"
      className={cn('rounded-2xl border border-white/10 bg-lab-900/70 p-5', className)}
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{title}</p>
      <h3 className="mt-2 text-base font-semibold leading-snug text-white">{question.question}</h3>

      <ul className="mt-4 space-y-2">
        {question.options.map((option, index) => {
          const isChoice = choice === index;
          const isCorrect = index === question.correctIndex;
          return (
            <li key={option}>
              <button
                type="button"
                onClick={() => handleChoice(index)}
                disabled={answered}
                className={cn(
                  'flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition',
                  !answered && 'border-white/10 bg-lab-800 text-slate-200 hover:border-white/30',
                  answered && isCorrect && 'border-emerald-400/50 bg-emerald-400/10 text-emerald-100',
                  answered &&
                    isChoice &&
                    !isCorrect &&
                    'border-red-400/50 bg-red-400/10 text-red-100',
                  answered && !isCorrect && !isChoice && 'border-white/5 bg-lab-800/40 text-slate-400',
                )}
              >
                {answered && isCorrect && (
                  <CheckCircle2 size={16} className="shrink-0" aria-hidden="true" />
                )}
                {answered && isChoice && !isCorrect && (
                  <XCircle size={16} className="shrink-0" aria-hidden="true" />
                )}
                <span>{option}</span>
              </button>
            </li>
          );
        })}
      </ul>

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
              'text-sm font-semibold',
              correct ? 'text-emerald-300' : 'text-red-300',
            )}
          >
            {correct ? 'Correcto.' : 'Incorrecto.'}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-300">{question.explanation}</p>
        </div>
      )}
    </section>
  );
}
