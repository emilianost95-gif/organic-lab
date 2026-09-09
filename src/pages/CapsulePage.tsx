import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { ButtonLink } from '@/components/ui/Button';
import { MoleculeCard } from '@/components/molecule/MoleculeCard';
import { Formula } from '@/components/molecule/Formula';
import { ActivityRunner } from '@/components/learning/ActivityRunner';
import { CheckQuestionBox } from '@/components/learning/CheckQuestionBox';
import { locateCapsule } from '@/data/modules';
import { getMolecule } from '@/data/molecules';
import { POINTS } from '@/engine/scoring';
import { progressActions, useProgress } from '@/hooks/useProgress';
import { NotFoundPage } from './NotFoundPage';

export function CapsulePage() {
  const { moduleId, capsuleId } = useParams<{ moduleId: string; capsuleId: string }>();
  const location = moduleId && capsuleId ? locateCapsule(moduleId, capsuleId) : undefined;
  const progress = useProgress();

  const [activitySolved, setActivitySolved] = useState(false);
  const [questionAnswered, setQuestionAnswered] = useState(false);

  const alreadyCompleted = capsuleId ? progress.completedCapsules.includes(capsuleId) : false;

  // Ojo: `location` se recalcula en cada render, así que las dependencias de
  // los efectos son los ids (estables), nunca el objeto.
  const currentModuleId = location?.module.id;

  // Al abrir la cápsula queda registrada como "donde quedaste".
  useEffect(() => {
    if (currentModuleId && capsuleId) progressActions.setPosition(capsuleId, currentModuleId);
  }, [currentModuleId, capsuleId]);

  // Al resolver actividad y pregunta, la cápsula se marca completada.
  useEffect(() => {
    if (activitySolved && questionAnswered && currentModuleId && capsuleId) {
      progressActions.completeCapsule(capsuleId, currentModuleId);
    }
  }, [activitySolved, questionAnswered, currentModuleId, capsuleId]);

  // Reiniciar el estado local al cambiar de cápsula.
  useEffect(() => {
    setActivitySolved(false);
    setQuestionAnswered(false);
  }, [capsuleId]);

  if (!location) return <NotFoundPage />;

  const { module, capsule, index, previous, next } = location;
  const done = alreadyCompleted || (activitySolved && questionAnswered);

  return (
    <>
      <Link
        to={`/aprender/${module.id}`}
        className="mb-5 inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white"
      >
        <ArrowLeft size={15} aria-hidden="true" />
        {module.title}
      </Link>

      <PageHeader
        eyebrow={`Módulo ${module.order} · Tema ${index + 1} de ${module.capsules.length}`}
        title={capsule.title}
      />

      <div className="space-y-6">
        {/* Explicación */}
        <Card accent={module.color}>
          <p className="text-[15px] leading-relaxed text-slate-200">{capsule.explanation}</p>

          {capsule.generalFormula && (
            <div className="mt-4 rounded-xl border border-white/10 bg-lab-950/60 px-4 py-3">
              <p className="text-xs uppercase tracking-wider text-slate-400">Fórmula general</p>
              <Formula
                value={capsule.generalFormula}
                className="mt-1 block text-lg font-semibold text-accent"
              />
            </div>
          )}
        </Card>

        {/* Ejemplo cotidiano */}
        <Card>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            En la vida diaria
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{capsule.everydayExample}</p>
        </Card>

        {/* Moléculas de ejemplo con su estructura */}
        {capsule.moleculeIds.length > 0 && (
          <section aria-label="Moléculas de ejemplo">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">
              {capsule.moleculeIds.length === 1 ? 'Molécula de ejemplo' : 'Moléculas de ejemplo'}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {capsule.moleculeIds.map((id) => (
                <MoleculeCard key={id} molecule={getMolecule(id)} />
              ))}
            </div>
          </section>
        )}

        {/* Dato curioso */}
        {capsule.didYouKnow && (
          <Card className="border-indigo-400/25 bg-indigo-400/5">
            <div className="flex items-start gap-2.5">
              <Sparkles size={16} className="mt-0.5 shrink-0 text-indigo-300" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                  ¿Sabías que…?
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{capsule.didYouKnow}</p>
              </div>
            </div>
          </Card>
        )}

        <ActivityRunner activity={capsule.activity} onSolved={() => setActivitySolved(true)} />

        <CheckQuestionBox
          question={capsule.checkQuestion}
          onAnswered={(correct) => {
            setQuestionAnswered(true);
            if (correct) progressActions.addPoints(POINTS.checkQuestionCorrect);
          }}
        />

        {done && (
          <p className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
            <CheckCircle2 size={16} aria-hidden="true" />
            Tema completado.
          </p>
        )}

        {/* Navegación entre cápsulas */}
        <nav
          aria-label="Navegación entre temas"
          className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6"
        >
          {previous ? (
            <ButtonLink to={`/aprender/${module.id}/${previous.id}`} variant="secondary">
              <ArrowLeft size={16} aria-hidden="true" />
              Anterior
            </ButtonLink>
          ) : (
            <span />
          )}

          {next ? (
            <ButtonLink to={`/aprender/${module.id}/${next.id}`}>
              Siguiente tema
              <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
          ) : (
            <ButtonLink to={`/aprender/${module.id}#que-aprendi`}>
              Cerrar el módulo
              <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
          )}
        </nav>
      </div>
    </>
  );
}
