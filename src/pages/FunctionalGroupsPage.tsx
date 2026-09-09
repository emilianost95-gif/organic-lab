import { Fragment, useMemo, useState } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { MoleculeView2D } from '@/components/molecule/MoleculeView2D';
import { Formula } from '@/components/molecule/Formula';
import { FamilyDetail } from '@/components/chemistry/FamilyDetail';
import { FAMILIES } from '@/data/families';
import { getMolecule } from '@/data/molecules';
import type { Family, FamilyId } from '@/types/chemistry';
import { matchesSearch } from '@/utils/text';
import { cn } from '@/utils/cn';

type FilterId = 'todas' | 'grupo' | 'hidrocarburo' | 'oxigeno' | 'nitrogeno';

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'grupo', label: 'Con grupo funcional' },
  { id: 'hidrocarburo', label: 'Hidrocarburos' },
  { id: 'oxigeno', label: 'Con oxígeno' },
  { id: 'nitrogeno', label: 'Con nitrógeno' },
];

function passesFilter(family: Family, filter: FilterId): boolean {
  if (filter === 'todas') return true;
  if (filter === 'grupo') return family.functionalGroup !== null;
  if (filter === 'hidrocarburo') return family.functionalGroup === null;

  const formula = getMolecule(family.exampleMoleculeId).molecularFormula;
  if (filter === 'oxigeno') return formula.includes('O');
  return formula.includes('N');
}

export function FunctionalGroupsPage() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterId>('todas');
  const [openId, setOpenId] = useState<FamilyId | null>(null);

  const results = useMemo(
    () =>
      FAMILIES.filter((family) => passesFilter(family, filter)).filter((family) =>
        matchesSearch(query, [
          family.name,
          family.plural,
          family.notation,
          family.generalFormula,
          family.suffix,
          family.shortDescription,
          family.everydayExample,
          getMolecule(family.exampleMoleculeId).name,
          getMolecule(family.exampleMoleculeId).commonName,
        ]),
      ),
    [query, filter],
  );

  const toggle = (id: FamilyId) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <>
      <PageHeader
        eyebrow="Grupos funcionales"
        title="El grupo funcional decide todo"
        description="Dos moléculas con los mismos átomos pueden comportarse completamente distinto según el grupo funcional que tengan. Tocá cualquier fila para ver su estructura y una pregunta rápida."
      />

      {/* Buscador */}
      <div className="mb-4">
        <label htmlFor="buscador-grupos" className="sr-only">
          Buscar familia, grupo funcional o ejemplo
        </label>
        <div className="relative">
          <Search
            size={17}
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            id="buscador-grupos"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar: alcohol, -OH, vinagre, acetona…"
            className="w-full rounded-xl border border-white/10 bg-lab-900/70 py-2.5 pl-10 pr-10 text-sm text-slate-100 placeholder:text-slate-400"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Borrar búsqueda"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white"
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Filtros */}
      <div role="group" aria-label="Filtrar familias" className="mb-4 flex flex-wrap gap-2">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
            className={cn(
              'rounded-xl border px-3 py-1.5 text-sm transition',
              filter === item.id
                ? 'border-accent/50 bg-accent/15 text-accent'
                : 'border-white/10 bg-lab-900/60 text-slate-300 hover:border-white/25',
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="mb-4 text-xs text-slate-400">
        {results.length === FAMILIES.length
          ? `${FAMILIES.length} familias`
          : `${results.length} de ${FAMILIES.length} familias`}
      </p>

      {results.length === 0 && (
        <Card className="border-dashed">
          <p className="text-sm text-slate-400">
            No hay familias que coincidan con «{query}». Probá con el nombre de una familia
            (alcohol, cetona), con su notación (-OH, -COOH) o con un ejemplo cotidiano (vinagre,
            quitaesmalte).
          </p>
        </Card>
      )}

      {/* Tabla: escritorio */}
      {results.length > 0 && (
        <div className="hidden overflow-x-auto rounded-2xl border border-white/10 lg:block">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">
              Familias químicas con su grupo funcional, estructura, ejemplo y característica
            </caption>
            <thead>
              <tr className="border-b border-white/10 bg-lab-900/80">
                <th scope="col" className="px-4 py-3 font-semibold text-slate-300">
                  Familia
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-slate-300">
                  Grupo / notación
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-slate-300">
                  Estructura
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-slate-300">
                  Ejemplo
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-slate-300">
                  Característica
                </th>
              </tr>
            </thead>
            <tbody>
              {results.map((family) => {
                const molecule = getMolecule(family.exampleMoleculeId);
                const open = openId === family.id;
                return (
                  <Fragment key={family.id}>
                    <tr
                      onClick={() => toggle(family.id)}
                      className={cn(
                        'cursor-pointer border-b border-white/5 transition',
                        open ? 'bg-white/5' : 'hover:bg-white/[0.03]',
                      )}
                      style={{ borderLeft: `3px solid ${family.color}` }}
                    >
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          aria-expanded={open}
                          aria-controls={`detalle-${family.id}`}
                          onClick={(event) => {
                            event.stopPropagation();
                            toggle(family.id);
                          }}
                          className="flex items-center gap-2 text-left font-semibold text-white"
                        >
                          <ChevronDown
                            size={15}
                            aria-hidden="true"
                            className={cn('transition-transform', open && 'rotate-180')}
                          />
                          {family.plural}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <Badge color={family.color}>
                          <Formula value={family.notation} />
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <div className="h-20 w-44 rounded-lg bg-lab-950/40 p-1">
                          <MoleculeView2D molecule={molecule} />
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-slate-200">{molecule.name}</p>
                        <Formula
                          value={molecule.molecularFormula}
                          className="text-xs text-slate-400"
                        />
                      </td>
                      <td className="max-w-xs px-4 py-3 text-slate-400">
                        {family.shortDescription}
                      </td>
                    </tr>
                    {open && (
                      <tr className="border-b border-white/10">
                        <td colSpan={5} id={`detalle-${family.id}`} className="bg-lab-950/60 p-5">
                          <FamilyDetail family={family} />
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Tarjetas: celular y tablet */}
      <div className="space-y-3 lg:hidden">
        {results.map((family) => {
          const molecule = getMolecule(family.exampleMoleculeId);
          const open = openId === family.id;
          return (
            <Card key={family.id} accent={family.color} className="p-0">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`detalle-movil-${family.id}`}
                onClick={() => toggle(family.id)}
                className="w-full p-4 text-left"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="text-base font-semibold text-white">{family.plural}</h2>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <Badge color={family.color}>
                        <Formula value={family.notation} />
                      </Badge>
                      <Badge>
                        <Formula value={family.generalFormula} />
                      </Badge>
                    </div>
                  </div>
                  <ChevronDown
                    size={17}
                    aria-hidden="true"
                    className={cn('mt-1 shrink-0 text-slate-400 transition-transform', open && 'rotate-180')}
                  />
                </div>

                <div className="mt-3 flex items-center gap-3">
                  <div className="h-20 w-32 shrink-0 rounded-lg bg-lab-950/60 p-1.5">
                    <MoleculeView2D molecule={molecule} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-slate-200">{molecule.name}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                      {family.shortDescription}
                    </p>
                  </div>
                </div>
              </button>

              {open && (
                <div
                  id={`detalle-movil-${family.id}`}
                  className="border-t border-white/10 bg-lab-950/40 p-4"
                >
                  <FamilyDetail family={family} />
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </>
  );
}
