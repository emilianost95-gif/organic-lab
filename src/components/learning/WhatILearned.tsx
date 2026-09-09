import { useState } from 'react';
import { NotebookPen } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { progressActions, useProgress } from '@/hooks/useProgress';
import type { ModuleId } from '@/types/learning';

const FIELDS = [
  { key: 'entendi', label: '¿Qué entendí?', placeholder: 'Con mis palabras, lo que me quedó claro…' },
  { key: 'costo', label: '¿Qué me costó?', placeholder: 'La parte que tuve que releer o que todavía no me cierra…' },
  {
    key: 'vidaReal',
    label: '¿Dónde puedo encontrar esto en la vida cotidiana?',
    placeholder: 'Un ejemplo que se me ocurra a mí, no el del módulo…',
  },
] as const;

type FieldKey = (typeof FIELDS)[number]['key'];

/**
 * Cierre de módulo. No se corrige ni se puntúa por "estar bien": la idea es
 * que el estudiante ponga en palabras propias lo que entendió.
 */
export function WhatILearned({ moduleId }: { moduleId: ModuleId }) {
  const progress = useProgress();
  const saved = progress.reflections[moduleId];
  const [draft, setDraft] = useState<Record<FieldKey, string>>({
    entendi: saved?.entendi ?? '',
    costo: saved?.costo ?? '',
    vidaReal: saved?.vidaReal ?? '',
  });
  const [justSaved, setJustSaved] = useState(false);

  const complete = FIELDS.every((field) => draft[field.key].trim().length > 0);

  const handleSave = () => {
    progressActions.saveReflection(moduleId, {
      entendi: draft.entendi.trim(),
      costo: draft.costo.trim(),
      vidaReal: draft.vidaReal.trim(),
    });
    setJustSaved(true);
  };

  return (
    <section
      aria-labelledby="que-aprendi"
      className="rounded-2xl border border-white/10 bg-lab-900/70 p-5"
    >
      <div className="flex items-start gap-2.5">
        <NotebookPen size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
        <div>
          <h2 id="que-aprendi" className="text-base font-semibold text-white">
            ¿Qué aprendí?
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Escribilo con tus palabras. Esto queda guardado sólo en este dispositivo.
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {FIELDS.map((field) => (
          <div key={field.key}>
            <label
              htmlFor={`reflexion-${field.key}`}
              className="mb-1.5 block text-sm font-medium text-slate-300"
            >
              {field.label}
            </label>
            <textarea
              id={`reflexion-${field.key}`}
              rows={2}
              value={draft[field.key]}
              placeholder={field.placeholder}
              onChange={(event) => {
                setJustSaved(false);
                setDraft((prev) => ({ ...prev, [field.key]: event.target.value }));
              }}
              className="w-full resize-y rounded-xl border border-white/10 bg-lab-950/60 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-400"
            />
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button onClick={handleSave} disabled={!complete}>
          {saved ? 'Actualizar reflexión' : 'Guardar reflexión'}
        </Button>
        {!complete && (
          <span className="text-xs text-slate-400">Completá las tres preguntas para guardar.</span>
        )}
        {justSaved && (
          <span role="status" className="text-xs text-emerald-300">
            Guardado. Podés verlo después en «Mi progreso».
          </span>
        )}
      </div>
    </section>
  );
}
