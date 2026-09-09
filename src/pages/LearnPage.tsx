import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { MODULES, TOTAL_CAPSULES, completedInModule } from '@/data/modules';
import { percentage } from '@/engine/scoring';
import { useProgress } from '@/hooks/useProgress';

export function LearnPage() {
  const progress = useProgress();
  const totalCompleted = progress.completedCapsules.length;

  return (
    <>
      <PageHeader
        eyebrow="Ruta de aprendizaje"
        title="Aprender química orgánica paso a paso"
        description="Seis módulos en orden. Cada tema es una cápsula corta: explicación, ejemplo cotidiano, estructura, una actividad y una pregunta para comprobar que entendiste."
      />

      <Card className="mb-6">
        <ProgressBar
          value={totalCompleted}
          max={TOTAL_CAPSULES}
          label={`Avance general: ${totalCompleted} de ${TOTAL_CAPSULES} temas (${percentage(totalCompleted, TOTAL_CAPSULES)}%)`}
        />
      </Card>

      <ol className="space-y-3">
        {MODULES.map((module) => {
          const completed = completedInModule(module, progress.completedCapsules);
          const finished = completed === module.capsules.length;

          return (
            <li key={module.id}>
              <Link to={`/aprender/${module.id}`} className="block">
                <Card interactive accent={module.color}>
                  <div className="flex items-start gap-4">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold"
                      style={{ backgroundColor: `${module.color}22`, color: module.color }}
                    >
                      {finished ? (
                        <CheckCircle2 size={17} aria-hidden="true" />
                      ) : (
                        module.order
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <h2 className="text-base font-semibold text-white">{module.title}</h2>
                        <ArrowRight
                          size={16}
                          className="shrink-0 text-slate-400"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-0.5 text-sm text-slate-400">{module.subtitle}</p>

                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {module.capsules.map((capsule) => {
                          const done = progress.completedCapsules.includes(capsule.id);
                          return (
                            <li
                              key={capsule.id}
                              className={
                                done
                                  ? 'rounded-lg bg-emerald-400/10 px-2 py-1 text-[11px] text-emerald-300'
                                  : 'rounded-lg bg-white/5 px-2 py-1 text-[11px] text-slate-400'
                              }
                            >
                              {capsule.title}
                            </li>
                          );
                        })}
                      </ul>

                      <div className="mt-3">
                        <ProgressBar
                          value={completed}
                          max={module.capsules.length}
                          color={module.color}
                          showValue={false}
                          label={`${completed}/${module.capsules.length} temas`}
                        />
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}
