import { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { MoleculeView2D } from '@/components/molecule/MoleculeView2D';
import { Formula } from '@/components/molecule/Formula';
import { EVERYDAY_CATEGORIES, EVERYDAY_EXAMPLES } from '@/data/everydayExamples';
import { getMolecule } from '@/data/molecules';
import { getFamily } from '@/data/families';
import type { EverydayExample } from '@/types/learning';
import { cn } from '@/utils/cn';

type Filter = EverydayExample['category'] | 'todas';

export function EverydayPage() {
  const [filter, setFilter] = useState<Filter>('todas');
  const examples =
    filter === 'todas'
      ? EVERYDAY_EXAMPLES
      : EVERYDAY_EXAMPLES.filter((example) => example.category === filter);

  return (
    <>
      <PageHeader
        eyebrow="Química orgánica en la vida cotidiana"
        title="Está en todos lados, aunque no la veas"
        description="Doce situaciones de todos los días explicadas con la molécula que las produce."
      />

      <div
        role="group"
        aria-label="Filtrar por categoría"
        className="mb-6 flex flex-wrap gap-2"
      >
        {([{ id: 'todas', label: 'Todas' }, ...EVERYDAY_CATEGORIES] as const).map((category) => (
          <button
            key={category.id}
            type="button"
            aria-pressed={filter === category.id}
            onClick={() => setFilter(category.id as Filter)}
            className={cn(
              'rounded-xl border px-3 py-1.5 text-sm transition',
              filter === category.id
                ? 'border-accent/50 bg-accent/15 text-accent'
                : 'border-white/10 bg-lab-900/60 text-slate-300 hover:border-white/25',
            )}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-2">
        {examples.map((example) => {
          const molecule = getMolecule(example.moleculeId);
          const family = getFamily(molecule.family);
          return (
            <Card key={example.id} accent={family.color}>
              <div className="flex items-start gap-4">
                <div className="h-20 w-28 shrink-0 rounded-lg bg-lab-950/60 p-2">
                  <MoleculeView2D molecule={molecule} />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-semibold text-white">{example.title}</h2>
                  <p className="mt-0.5 text-xs text-slate-400">{example.where}</p>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-400">{example.explanation}</p>

              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <Badge color={family.color}>{molecule.name}</Badge>
                <Badge>
                  <Formula value={molecule.molecularFormula} />
                </Badge>
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="border-amber-400/25 bg-amber-400/5">
        <p className="text-sm leading-relaxed text-amber-200/90">
          Esta sección es informativa. No propone ni describe experimentos, mezclas ni
          manipulaciones: sólo muestra dónde aparecen estas sustancias en productos de uso diario.
        </p>
      </Card>
    </>
  );
}
