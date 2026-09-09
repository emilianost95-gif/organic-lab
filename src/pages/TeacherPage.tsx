import { Printer } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { ALL_CAPSULES, MODULES, TOTAL_CAPSULES } from '@/data/modules';
import { MOLECULES } from '@/data/molecules';
import { FAMILIES } from '@/data/families';
import { QUIZ_QUESTIONS } from '@/data/quizQuestions';
import { CHALLENGES } from '@/data/challenges';
import { EVERYDAY_EXAMPLES } from '@/data/everydayExamples';
import { ASSISTANT_ENTRIES } from '@/data/assistantKnowledge';
import { ACTIVITY_PURPOSE, PROJECT_SUMMARY, TEACHING_TIPS } from '@/data/teacherPlan';
import { bestPercentage, weakTopics } from '@/engine/insights';
import { percentage } from '@/engine/scoring';
import { useProgress } from '@/hooks/useProgress';
import { LEVELS } from '@/types/assessment';

export function TeacherPage() {
  const progress = useProgress();
  const weak = weakTopics(progress.quizAttempts, QUIZ_QUESTIONS);
  const completed = progress.completedCapsules.length;

  const inventory = [
    { label: 'Módulos', value: MODULES.length },
    { label: 'Temas (cápsulas)', value: TOTAL_CAPSULES },
    { label: 'Moléculas', value: MOLECULES.length },
    { label: 'Familias químicas', value: FAMILIES.length },
    { label: 'Preguntas de quiz', value: QUIZ_QUESTIONS.length },
    { label: 'Moléculas del desafío', value: CHALLENGES.length },
    { label: 'Ejemplos cotidianos', value: EVERYDAY_EXAMPLES.length },
    { label: 'Respuestas del asistente', value: ASSISTANT_ENTRIES.length },
  ];

  const activityCounts = ACTIVITY_PURPOSE.map((activity) => ({
    ...activity,
    count: ALL_CAPSULES.filter((capsule) => capsule.activity.kind === activity.kind).length,
  }));

  return (
    <>
      <PageHeader
        eyebrow="Modo Profesor"
        title="Contenidos, objetivos y resultados"
        description="Vista para acompañar la presentación en clase: qué enseña la aplicación, qué actividades ofrece y qué resultados registró este dispositivo."
      >
        <Button variant="secondary" onClick={() => window.print()} className="print:hidden">
          <Printer size={16} aria-hidden="true" />
          Imprimir esta vista
        </Button>
      </PageHeader>

      <Card className="mb-6 border-accent/25 bg-accent/5">
        <p className="text-sm leading-relaxed text-slate-300">
          {PROJECT_SUMMARY.privacy} No hay nombres, RUT, cursos ni notas. Los resultados que
          aparecen más abajo corresponden únicamente al uso de la aplicación en este dispositivo.
        </p>
      </Card>

      {/* Ficha del proyecto */}
      <section aria-labelledby="ficha" className="mb-6">
        <h2 id="ficha" className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">
          Ficha del proyecto
        </h2>
        <Card>
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-slate-400">Asignatura</dt>
              <dd className="mt-0.5 text-sm text-slate-200">{PROJECT_SUMMARY.subject}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Nivel</dt>
              <dd className="mt-0.5 text-sm text-slate-200">{PROJECT_SUMMARY.level}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-slate-400">Objetivo</dt>
              <dd className="mt-0.5 text-sm leading-relaxed text-slate-200">
                {PROJECT_SUMMARY.objective}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-slate-400">Uso sin conexión</dt>
              <dd className="mt-0.5 text-sm text-slate-200">{PROJECT_SUMMARY.offline}</dd>
            </div>
          </dl>
        </Card>
      </section>

      {/* Inventario */}
      <section aria-labelledby="inventario" className="mb-6">
        <h2
          id="inventario"
          className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400"
        >
          Contenidos disponibles
        </h2>
        <Card>
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {inventory.map((item) => (
              <div key={item.label}>
                <dt className="text-xs text-slate-400">{item.label}</dt>
                <dd className="mt-0.5 font-mono text-xl font-bold text-white">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </section>

      {/* Objetivos y sugerencias por módulo */}
      <section aria-labelledby="objetivos" className="mb-6">
        <h2
          id="objetivos"
          className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400"
        >
          Objetivos de aprendizaje y uso en clase
        </h2>
        <ol className="space-y-3">
          {MODULES.map((module) => {
            const tip = TEACHING_TIPS.find((item) => item.moduleId === module.id);
            return (
              <li key={module.id}>
                <Card accent={module.color}>
                  <p className="text-sm font-semibold text-white">
                    {module.order}. {module.title}
                    <span className="ml-2 font-normal text-slate-400">
                      ({module.capsules.length} temas)
                    </span>
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{module.objective}</p>

                  {tip && (
                    <dl className="mt-3 space-y-2 border-t border-white/10 pt-3 text-sm">
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-slate-400">
                          Sugerencia de uso
                        </dt>
                        <dd className="mt-0.5 leading-relaxed text-slate-400">{tip.suggestion}</dd>
                      </div>
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-slate-400">
                          Error frecuente
                        </dt>
                        <dd className="mt-0.5 leading-relaxed text-slate-400">
                          {tip.commonMistake}
                        </dd>
                      </div>
                    </dl>
                  )}
                </Card>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Actividades */}
      <section aria-labelledby="actividades" className="mb-6">
        <h2
          id="actividades"
          className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400"
        >
          Tipos de actividad
        </h2>
        <Card>
          <ul className="space-y-3">
            {activityCounts.map((activity) => (
              <li key={activity.kind} className="border-b border-white/5 pb-3 last:border-0 last:pb-0">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-sm font-medium text-white">{activity.label}</p>
                  <p className="font-mono text-xs text-slate-400">
                    {activity.count} {activity.count === 1 ? 'tema' : 'temas'}
                  </p>
                </div>
                <p className="mt-0.5 text-sm text-slate-400">{activity.purpose}</p>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      {/* Resultados generales del dispositivo */}
      <section aria-labelledby="resultados" className="mb-6">
        <h2
          id="resultados"
          className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400"
        >
          Resultados en este dispositivo
        </h2>
        <Card>
          <ProgressBar
            value={completed}
            max={TOTAL_CAPSULES}
            label={`Temas completados: ${completed} de ${TOTAL_CAPSULES} (${percentage(completed, TOTAL_CAPSULES)}%)`}
          />

          <h3 className="mt-6 text-xs uppercase tracking-wider text-slate-400">Quiz por nivel</h3>
          <ul className="mt-2 space-y-2">
            {LEVELS.map((level) => {
              const attempts = progress.quizAttempts.filter((item) => item.level === level);
              const best = bestPercentage(attempts);
              return (
                <li
                  key={level}
                  className="flex items-baseline justify-between gap-3 rounded-lg border border-white/10 bg-lab-950/40 px-3 py-2 text-sm"
                >
                  <span className="capitalize text-slate-200">{level}</span>
                  <span className="font-mono text-xs text-slate-400">
                    {attempts.length === 0
                      ? 'sin intentos'
                      : `${attempts.length} ${attempts.length === 1 ? 'intento' : 'intentos'} · mejor ${best}%`}
                  </span>
                </li>
              );
            })}
          </ul>

          {weak.length > 0 && (
            <>
              <h3 className="mt-6 text-xs uppercase tracking-wider text-slate-400">
                Temas con más errores
              </h3>
              <ul className="mt-2 space-y-1.5">
                {weak.slice(0, 5).map((item) => (
                  <li
                    key={item.topic}
                    className="flex items-baseline justify-between gap-3 text-sm text-slate-300"
                  >
                    <span>{item.topic}</span>
                    <span className="font-mono text-xs text-slate-400">
                      {item.wrong}/{item.total} errores
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}

          <p className="mt-6 text-xs text-slate-400">
            Desafío Orgánico: mejor puntaje {progress.challengeBest}, {progress.challengeRuns}{' '}
            {progress.challengeRuns === 1 ? 'ronda jugada' : 'rondas jugadas'}.
          </p>
        </Card>
      </section>
    </>
  );
}
