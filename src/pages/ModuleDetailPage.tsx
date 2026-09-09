import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { WhatILearned } from '@/components/learning/WhatILearned';
import { completedInModule, getModule } from '@/data/modules';
import { useProgress } from '@/hooks/useProgress';
import { NotFoundPage } from './NotFoundPage';

export function ModuleDetailPage() {
  const { moduleId } = useParams<{ moduleId: string }>();
  const module = moduleId ? getModule(moduleId) : undefined;
  const progress = useProgress();
  const { hash } = useLocation();

  // Al venir desde "Cerrar el módulo", bajar hasta la reflexión.
  // Con HashRouter el navegador no lo hace solo.
  useEffect(() => {
    if (hash !== '#que-aprendi') return;
    const target = document.getElementById('que-aprendi');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [hash, moduleId]);

  if (!module) return <NotFoundPage />;

  const completed = completedInModule(module, progress.completedCapsules);
  const first = module.capsules[0];
  const firstPending = module.capsules.find(
    (capsule) => !progress.completedCapsules.includes(capsule.id),
  );

  return (
    <>
      <Link
        to="/aprender"
        className="mb-5 inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white"
      >
        <ArrowLeft size={15} aria-hidden="true" />
        Ruta de aprendizaje
      </Link>

      <PageHeader
        eyebrow={`Módulo ${module.order}`}
        title={module.title}
        description={module.subtitle}
      />

      <Card accent={module.color} className="mb-6">
        <p className="text-xs uppercase tracking-wider text-slate-400">Objetivo de aprendizaje</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-200">{module.objective}</p>
        <div className="mt-5">
          <ProgressBar
            value={completed}
            max={module.capsules.length}
            color={module.color}
            label={`${completed} de ${module.capsules.length} temas completados`}
          />
        </div>
      </Card>

      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">
        Temas de este módulo
      </h2>
      <ol className="mb-6 space-y-2">
        {module.capsules.map((capsule, index) => {
          const done = progress.completedCapsules.includes(capsule.id);
          return (
            <li key={capsule.id}>
              <Link
                to={`/aprender/${module.id}/${capsule.id}`}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-lab-900/60 px-4 py-3 transition hover:border-white/25"
              >
                {done ? (
                  <CheckCircle2 size={17} className="shrink-0 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Circle size={17} className="shrink-0 text-slate-400" aria-hidden="true" />
                )}
                <span className="font-mono text-xs text-slate-400">
                  {module.order}.{index + 1}
                </span>
                <span className="flex-1 text-sm text-slate-200">{capsule.title}</span>
                <span className="sr-only">{done ? 'Completado' : 'Pendiente'}</span>
                <ArrowRight size={15} className="shrink-0 text-slate-400" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ol>

      {(firstPending ?? first) && (
        <Link
          to={`/aprender/${module.id}/${(firstPending ?? first)?.id}`}
          className="mb-8 flex items-center justify-between rounded-2xl border border-accent/40 bg-accent/10 px-5 py-4 transition hover:bg-accent/15"
        >
          <span className="text-sm font-semibold text-white">
            {firstPending ? `Continuar: ${firstPending.title}` : 'Repasar desde el principio'}
          </span>
          <ArrowRight size={17} className="text-accent" aria-hidden="true" />
        </Link>
      )}

      <WhatILearned moduleId={module.id} />
    </>
  );
}
