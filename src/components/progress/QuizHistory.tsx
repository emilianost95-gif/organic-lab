import { formatDate } from '@/engine/insights';
import type { QuizAttempt, Level } from '@/types/assessment';

const LEVEL_COLOR: Record<Level, string> = {
  principiante: '#4ade80',
  intermedio: '#fbbf24',
  avanzado: '#f87171',
};

/**
 * Historial de intentos, del más reciente al más antiguo.
 *
 * Cada fila lleva el nombre del nivel y el porcentaje escritos: el color es un
 * apoyo, nunca la única forma de saber de qué nivel se trata.
 */
export function QuizHistory({ attempts }: { attempts: QuizAttempt[] }) {
  if (attempts.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-white/10 px-4 py-3 text-sm text-slate-400">
        Todavía no hiciste ningún quiz. Cuando hagas el primero vas a ver acá tu historial
        completo.
      </p>
    );
  }

  const recent = [...attempts].reverse();

  return (
    <ol className="space-y-2">
      {recent.map((attempt, index) => {
        const percentage =
          attempt.total === 0 ? 0 : Math.round((attempt.score / attempt.total) * 100);
        const color = LEVEL_COLOR[attempt.level];

        return (
          <li
            key={`${attempt.date}-${index}`}
            className="rounded-xl border border-white/10 bg-lab-900/60 px-4 py-3"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <span className="text-sm font-medium capitalize text-white">{attempt.level}</span>
              <span className="font-mono text-sm text-slate-300">
                {attempt.score}/{attempt.total} · {percentage}%
              </span>
            </div>

            <div
              className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10"
              role="img"
              aria-label={`${percentage} por ciento de acierto`}
            >
              <div
                className="h-full rounded-full"
                style={{ width: `${percentage}%`, backgroundColor: color }}
              />
            </div>

            <p className="mt-1.5 text-xs text-slate-400">{formatDate(attempt.date)}</p>
          </li>
        );
      })}
    </ol>
  );
}
