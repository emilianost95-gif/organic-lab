import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MoleculeView2D } from '@/components/molecule/MoleculeView2D';
import { Formula } from '@/components/molecule/Formula';
import { CheckQuestionBox } from '@/components/learning/CheckQuestionBox';
import { getMolecule } from '@/data/molecules';
import { FAMILY_CAPSULE } from '@/data/modules';
import { POINTS } from '@/engine/scoring';
import { progressActions } from '@/hooks/useProgress';
import type { Family } from '@/types/chemistry';

/**
 * Ficha ampliada de una familia. Se muestra al abrir una fila de la tabla,
 * tanto en la versión de escritorio como en la de celular.
 */
export function FamilyDetail({ family }: { family: Family }) {
  const molecule = getMolecule(family.exampleMoleculeId);
  const route = FAMILY_CAPSULE[family.id];

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-4">
        <div className="flex h-40 items-center justify-center rounded-xl border border-white/10 bg-lab-950/60 p-3">
          <MoleculeView2D molecule={molecule} />
        </div>

        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-xs text-slate-400">Fórmula general</dt>
            <dd className="mt-0.5">
              <Formula value={family.generalFormula} className="text-accent" />
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Termina en</dt>
            <dd className="mt-0.5 text-slate-200">{family.suffix}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Ejemplo</dt>
            <dd className="mt-0.5 text-slate-200">{molecule.name}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Fórmula del ejemplo</dt>
            <dd className="mt-0.5">
              <Formula value={molecule.molecularFormula} className="text-slate-200" />
            </dd>
          </div>
        </dl>

        <div>
          <p className="text-xs text-slate-400">Dónde aparece</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-300">{family.everydayExample}</p>
        </div>

        {molecule.safetyNote && (
          <p className="rounded-lg border border-amber-400/20 bg-amber-400/5 px-3 py-2 text-xs leading-relaxed text-amber-200/90">
            {molecule.safetyNote}
          </p>
        )}

        {route && (
          <Link
            to={`/aprender/${route.moduleId}/${route.capsuleId}`}
            className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
          >
            Estudiar esta familia en la ruta de aprendizaje
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        )}
      </div>

      <CheckQuestionBox
        question={family.quickQuestion}
        title="Pregunta rápida"
        className="bg-lab-950/40"
        onAnswered={(correct) => {
          if (correct) progressActions.addPoints(POINTS.checkQuestionCorrect);
        }}
      />
    </div>
  );
}
