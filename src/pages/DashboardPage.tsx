import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { DASHBOARD_ACTIONS } from '@/data/navigation';
import { MODULES, TOTAL_CAPSULES, getModule } from '@/data/modules';
import { levelForPoints, percentage, pointsToNextLevel } from '@/engine/scoring';
import { useProgress } from '@/hooks/useProgress';

export function DashboardPage() {
  const progress = useProgress();
  const level = levelForPoints(progress.totalPoints);
  const next = pointsToNextLevel(progress.totalPoints);
  const completed = progress.completedCapsules.length;
  const pct = percentage(completed, TOTAL_CAPSULES);
  const lastModule = progress.lastModuleId ? getModule(progress.lastModuleId) : undefined;
  const resumePath = lastModule
    ? `/aprender/${lastModule.id}${progress.lastCapsuleId ? `/${progress.lastCapsuleId}` : ''}`
    : '/aprender';

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="animate-fade-up">
        <Badge color="#22d3ee">
          <Sparkles size={12} aria-hidden="true" />
          Proyecto de Ciencias Naturales
        </Badge>
        <h1 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
          ORGANIC <span className="text-accent">LAB</span>
        </h1>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-400">
          Explora el mundo invisible de las moléculas. Aprendé química orgánica viendo, tocando y
          construyendo, no sólo leyendo.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink to="/aprender" size="lg">
            Comenzar aprendizaje
            <ArrowRight size={18} aria-hidden="true" />
          </ButtonLink>
          <ButtonLink to="/laboratorio" variant="secondary" size="lg">
            Ir al laboratorio
          </ButtonLink>
        </div>
      </section>

      {/* Estado del estudiante */}
      <section aria-labelledby="tu-avance">
        <h2 id="tu-avance" className="sr-only">
          Tu avance
        </h2>
        <Card>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400">Tu nivel</p>
              <p className="mt-1 text-lg font-semibold text-white">{level.level}</p>
              <p className="mt-0.5 text-sm text-slate-400">{level.description}</p>
            </div>
            <div className="text-left sm:text-right">
              <p className="font-mono text-3xl font-bold text-accent">{progress.totalPoints}</p>
              <p className="text-xs text-slate-400">
                {next ? `${next.needed} puntos para ${next.next}` : 'Nivel máximo alcanzado'}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <ProgressBar
              value={completed}
              max={TOTAL_CAPSULES}
              label={`Temas completados: ${completed} de ${TOTAL_CAPSULES}`}
            />
          </div>

          {lastModule && (
            <Link
              to={resumePath}
              className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-lab-800/60 px-4 py-3 transition hover:border-accent/40"
            >
              <span className="text-sm text-slate-300">
                Continuar donde quedaste:{' '}
                <span className="font-semibold text-white">{lastModule.title}</span>
              </span>
              <ArrowRight size={16} className="text-accent" aria-hidden="true" />
            </Link>
          )}

          {pct === 0 && !lastModule && (
            <p className="mt-5 rounded-xl border border-dashed border-white/10 px-4 py-3 text-sm text-slate-400">
              Todavía no empezaste. El módulo 1 arranca por lo más básico: qué estudia la química
              orgánica y por qué el carbono es tan especial.
            </p>
          )}
        </Card>
      </section>

      {/* Los 8 accesos */}
      <section aria-labelledby="secciones">
        <h2 id="secciones" className="mb-4 text-lg font-semibold text-white">
          ¿Qué querés hacer?
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {DASHBOARD_ACTIONS.map(({ path, label, icon: Icon, featured }) => (
            <Link
              key={path}
              to={path}
              className={[
                'group flex flex-col gap-3 rounded-2xl border p-4 transition duration-200',
                featured
                  ? 'border-accent/40 bg-accent/10 hover:bg-accent/15'
                  : 'border-white/10 bg-lab-900/70 hover:-translate-y-0.5 hover:border-white/25',
              ].join(' ')}
            >
              <span
                className={[
                  'flex h-10 w-10 items-center justify-center rounded-xl',
                  featured ? 'bg-accent text-lab-950' : 'bg-white/5 text-accent',
                ].join(' ')}
              >
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className="text-sm font-medium leading-snug text-slate-200 group-hover:text-white">
                {label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Ruta de aprendizaje */}
      <section aria-labelledby="ruta">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 id="ruta" className="text-lg font-semibold text-white">
            La ruta completa
          </h2>
          <Link to="/aprender" className="text-sm text-accent hover:underline">
            Ver todo
          </Link>
        </div>
        <ol className="grid gap-3 sm:grid-cols-2">
          {MODULES.map((module) => (
            <li key={module.id}>
              <Link to={`/aprender/${module.id}`} className="block">
                <Card interactive accent={module.color} className="h-full">
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold"
                      style={{ backgroundColor: `${module.color}22`, color: module.color }}
                    >
                      {module.order}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white">{module.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                        {module.subtitle}
                      </p>
                      <p className="mt-2 font-mono text-[11px] text-slate-400">
                        {module.capsules.length} temas
                      </p>
                    </div>
                  </div>
                </Card>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
