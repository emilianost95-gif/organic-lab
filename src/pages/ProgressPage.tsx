import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { CapsuleMap } from '@/components/progress/CapsuleMap';
import { QuizHistory } from '@/components/progress/QuizHistory';
import { MODULES, TOTAL_CAPSULES } from '@/data/modules';
import { MOLECULES } from '@/data/molecules';
import { QUIZ_QUESTIONS } from '@/data/quizQuestions';
import { levelForPoints, percentage, pointsToNextLevel } from '@/engine/scoring';
import { formatDate, weakTopics } from '@/engine/insights';
import { progressActions, useProgress } from '@/hooks/useProgress';

export function ProgressPage() {
  const progress = useProgress();
  const [confirming, setConfirming] = useState(false);

  const level = levelForPoints(progress.totalPoints);
  const next = pointsToNextLevel(progress.totalPoints);
  const completed = progress.completedCapsules.length;
  const weak = weakTopics(progress.quizAttempts, QUIZ_QUESTIONS);

  const stats = [
    { label: 'Puntos totales', value: progress.totalPoints },
    { label: 'Temas completados', value: `${completed}/${TOTAL_CAPSULES}` },
    { label: 'Quiz realizados', value: progress.quizAttempts.length },
    { label: 'Mejor desafío', value: progress.challengeBest },
    {
      label: 'Moléculas exploradas',
      value: `${progress.exploredMolecules.length}/${MOLECULES.length}`,
    },
    {
      label: 'Reflexiones escritas',
      value: `${Object.keys(progress.reflections).length}/${MODULES.length}`,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Mi progreso"
        title={level.level}
        description={
          next
            ? `${level.description} Te faltan ${next.needed} puntos para llegar a ${next.next}.`
            : level.description
        }
      />

      {/* Resumen */}
      <Card className="mb-6">
        <ProgressBar
          value={completed}
          max={TOTAL_CAPSULES}
          label={`Avance general del curso (${percentage(completed, TOTAL_CAPSULES)}% de los temas)`}
        />
        <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-xs text-slate-400">{stat.label}</dt>
              <dd className="mt-0.5 font-mono text-xl font-bold text-white">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-xs text-slate-400">
          Empezaste a usar la aplicación el {formatDate(progress.startedAt)}
        </p>
      </Card>

      {/* Mapa de temas */}
      <section aria-labelledby="mapa-temas" className="mb-6">
        <h2 id="mapa-temas" className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">
          Mapa de temas
        </h2>
        <Card>
          <CapsuleMap completed={progress.completedCapsules} />
          <p className="mt-4 text-xs text-slate-400">
            Cada número es un tema. Los llenos están completados; tocá cualquiera para ir directo.
          </p>
        </Card>
      </section>

      {/* Para repasar */}
      {weak.length > 0 && (
        <section aria-labelledby="para-repasar" className="mb-6">
          <h2
            id="para-repasar"
            className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400"
          >
            Lo que conviene repasar
          </h2>
          <Card>
            <p className="mb-4 text-sm text-slate-400">
              Estos son los temas donde más te equivocaste en los quiz, ordenados de peor a mejor.
            </p>
            <ul className="space-y-3">
              {weak.slice(0, 5).map((item) => (
                <li key={item.topic}>
                  <div className="mb-1 flex items-baseline justify-between gap-3">
                    <span className="text-sm text-slate-200">{item.topic}</span>
                    <span className="font-mono text-xs text-slate-400">
                      {item.wrong} {item.wrong === 1 ? 'error' : 'errores'} en {item.total}
                    </span>
                  </div>
                  <div
                    className="h-1.5 w-full overflow-hidden rounded-full bg-white/10"
                    role="img"
                    aria-label={`${Math.round(item.errorRate * 100)} por ciento de error`}
                  >
                    <div
                      className="h-full rounded-full bg-red-400"
                      style={{ width: `${Math.round(item.errorRate * 100)}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <Link
              to="/aprender"
              className="mt-4 inline-block text-sm text-accent hover:underline"
            >
              Volver a la ruta de aprendizaje
            </Link>
          </Card>
        </section>
      )}

      {/* Historial de quiz */}
      <section aria-labelledby="historial" className="mb-6">
        <h2 id="historial" className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">
          Historial de quiz
        </h2>
        <QuizHistory attempts={progress.quizAttempts} />
      </section>

      {/* Reflexiones */}
      {Object.keys(progress.reflections).length > 0 && (
        <section aria-labelledby="reflexiones" className="mb-6">
          <h2
            id="reflexiones"
            className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400"
          >
            Mis reflexiones
          </h2>
          <div className="space-y-3">
            {MODULES.filter((module) => progress.reflections[module.id]).map((module) => {
              const reflection = progress.reflections[module.id];
              if (!reflection) return null;
              return (
                <Card key={module.id} accent={module.color}>
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-sm font-semibold text-white">{module.title}</p>
                    <p className="text-xs text-slate-400">{formatDate(reflection.savedAt)}</p>
                  </div>
                  <dl className="mt-3 space-y-2 text-sm">
                    <div>
                      <dt className="text-xs text-slate-400">Qué entendí</dt>
                      <dd className="text-slate-300">{reflection.entendi}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-400">Qué me costó</dt>
                      <dd className="text-slate-300">{reflection.costo}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-400">Dónde lo encuentro</dt>
                      <dd className="text-slate-300">{reflection.vidaReal}</dd>
                    </div>
                  </dl>
                </Card>
              );
            })}
          </div>
        </section>
      )}

      {/* Borrar */}
      <Card>
        <h2 className="text-sm font-semibold text-white">Borrar mi progreso</h2>
        <p className="mt-1.5 text-sm text-slate-400">
          Esto elimina el progreso guardado en este navegador. No afecta a ningún otro dispositivo
          porque no existe ninguna cuenta ni servidor.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {confirming ? (
            <>
              <Button
                variant="danger"
                onClick={() => {
                  progressActions.reset();
                  setConfirming(false);
                }}
              >
                Sí, borrar todo
              </Button>
              <Button variant="ghost" onClick={() => setConfirming(false)}>
                Cancelar
              </Button>
            </>
          ) : (
            <Button variant="secondary" onClick={() => setConfirming(true)}>
              Borrar progreso
            </Button>
          )}
        </div>
      </Card>
    </>
  );
}
