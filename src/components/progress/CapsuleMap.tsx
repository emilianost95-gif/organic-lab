import { Link } from 'react-router-dom';
import { MODULES, completedInModule } from '@/data/modules';
import { cn } from '@/utils/cn';

/**
 * Mapa de temas: un punto por cápsula, lleno si está completada.
 *
 * No es un gráfico de datos: es un mapa de estado. Cada punto es un enlace al
 * tema, así que sirve para ver el avance y para volver a lo que falta.
 * El estado nunca se transmite sólo por color: cada punto lleva su número y su
 * texto alternativo dice si está completado o pendiente.
 */
export function CapsuleMap({ completed }: { completed: string[] }) {
  return (
    <div className="space-y-4">
      {MODULES.map((module) => {
        const done = completedInModule(module, completed);
        return (
          <div key={module.id}>
            <div className="mb-2 flex items-baseline justify-between gap-3">
              <Link
                to={`/aprender/${module.id}`}
                className="text-sm font-medium text-slate-200 hover:text-white"
              >
                {module.order}. {module.title}
              </Link>
              <span className="font-mono text-xs text-slate-400">
                {done}/{module.capsules.length}
              </span>
            </div>

            <ol className="flex flex-wrap gap-1.5">
              {module.capsules.map((capsule, index) => {
                const isDone = completed.includes(capsule.id);
                return (
                  <li key={capsule.id}>
                    <Link
                      to={`/aprender/${module.id}/${capsule.id}`}
                      title={`${capsule.title} — ${isDone ? 'completado' : 'pendiente'}`}
                      aria-label={`${capsule.title}: ${isDone ? 'completado' : 'pendiente'}`}
                      className={cn(
                        'flex h-8 w-8 items-center justify-center rounded-lg border font-mono text-xs transition',
                        isDone
                          ? 'border-transparent font-semibold text-lab-950'
                          : 'border-white/15 bg-lab-900 text-slate-400 hover:border-white/40',
                      )}
                      style={isDone ? { backgroundColor: module.color } : undefined}
                    >
                      {index + 1}
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        );
      })}
    </div>
  );
}
