import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { MoleculeView2D } from '@/components/molecule/MoleculeView2D';
import { Formula } from '@/components/molecule/Formula';
import { MOLECULES } from '@/data/molecules';
import { FAMILIES, getFamily } from '@/data/families';
import type { BondOrder, FamilyId } from '@/types/chemistry';
import { matchesSearch } from '@/utils/text';
import { cn } from '@/utils/cn';

type CarbonFilter = 'todas' | '1' | '2' | '3' | '4+';
type BondFilter = 'todos' | BondOrder;

const CARBON_FILTERS: { id: CarbonFilter; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: '1', label: '1 carbono' },
  { id: '2', label: '2 carbonos' },
  { id: '3', label: '3 carbonos' },
  { id: '4+', label: '4 o más' },
];

const BOND_FILTERS: { id: BondFilter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 1, label: 'Sólo simples' },
  { id: 2, label: 'Con doble' },
  { id: 3, label: 'Con triple' },
];

export function LabPage() {
  const [query, setQuery] = useState('');
  const [family, setFamily] = useState<FamilyId | 'todas'>('todas');
  const [carbons, setCarbons] = useState<CarbonFilter>('todas');
  const [bond, setBond] = useState<BondFilter>('todos');

  const results = useMemo(
    () =>
      MOLECULES.filter((molecule) => {
        if (family !== 'todas' && molecule.family !== family) return false;

        if (carbons !== 'todas') {
          const count = molecule.carbonCount;
          if (carbons === '4+' ? count < 4 : count !== Number(carbons)) return false;
        }

        if (bond !== 'todos') {
          if (bond === 1 && molecule.bondTypes.some((order) => order > 1)) return false;
          if (bond !== 1 && !molecule.bondTypes.includes(bond)) return false;
        }

        return matchesSearch(query, [
          molecule.name,
          molecule.commonName,
          molecule.molecularFormula,
          molecule.condensedFormula,
          molecule.everydayUse,
          getFamily(molecule.family).name,
        ]);
      }),
    [query, family, carbons, bond],
  );

  const clearAll = () => {
    setQuery('');
    setFamily('todas');
    setCarbons('todas');
    setBond('todos');
  };

  const filtering =
    query !== '' || family !== 'todas' || carbons !== 'todas' || bond !== 'todos';

  return (
    <>
      <PageHeader
        eyebrow="Laboratorio interactivo"
        title="Explorá las moléculas"
        description="Elegí una molécula y mirala por dentro: su estructura desarrollada, su modelo en tres dimensiones y dónde aparece en la vida diaria."
      />

      {/* Buscador */}
      <div className="mb-4">
        <label htmlFor="buscador-moleculas" className="sr-only">
          Buscar molécula
        </label>
        <div className="relative">
          <Search
            size={17}
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            id="buscador-moleculas"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar: etanol, vinagre, C2H6O, quitaesmalte…"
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
      <div className="mb-5 space-y-3">
        <FilterRow label="Familia">
          <FilterChip active={family === 'todas'} onClick={() => setFamily('todas')}>
            Todas
          </FilterChip>
          {FAMILIES.map((item) => (
            <FilterChip
              key={item.id}
              active={family === item.id}
              color={item.color}
              onClick={() => setFamily(item.id)}
            >
              {item.plural}
            </FilterChip>
          ))}
        </FilterRow>

        <FilterRow label="Cantidad de carbonos">
          {CARBON_FILTERS.map((item) => (
            <FilterChip
              key={item.id}
              active={carbons === item.id}
              onClick={() => setCarbons(item.id)}
            >
              {item.label}
            </FilterChip>
          ))}
        </FilterRow>

        <FilterRow label="Tipo de enlace">
          {BOND_FILTERS.map((item) => (
            <FilterChip key={String(item.id)} active={bond === item.id} onClick={() => setBond(item.id)}>
              {item.label}
            </FilterChip>
          ))}
        </FilterRow>
      </div>

      <div className="mb-4 flex items-center justify-between gap-3">
        <p aria-live="polite" className="text-xs text-slate-400">
          {results.length === MOLECULES.length
            ? `${MOLECULES.length} moléculas`
            : `${results.length} de ${MOLECULES.length} moléculas`}
        </p>
        {filtering && (
          <button
            type="button"
            onClick={clearAll}
            className="text-xs text-accent hover:underline"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <Card className="border-dashed">
          <p className="text-sm text-slate-400">
            No hay moléculas con esa combinación. Por ejemplo, no existe ninguna cetona de un solo
            carbono: el grupo C=O necesita un carbono a cada lado.
          </p>
        </Card>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((molecule) => {
            const familyData = getFamily(molecule.family);
            return (
              <li key={molecule.id}>
                <Link to={`/laboratorio/${molecule.id}`} className="block h-full">
                  <Card interactive accent={familyData.color} className="h-full p-0">
                    <div className="flex h-28 items-center justify-center rounded-t-2xl bg-lab-950/50 px-3 py-2">
                      <MoleculeView2D molecule={molecule} />
                    </div>
                    <div className="p-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <h2 className="text-sm font-semibold text-white">{molecule.name}</h2>
                        <Formula
                          value={molecule.molecularFormula}
                          className="text-xs text-accent"
                        />
                      </div>
                      {molecule.commonName && (
                        <p className="mt-0.5 text-xs text-slate-400">{molecule.commonName}</p>
                      )}
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <Badge color={familyData.color}>{familyData.name}</Badge>
                        <Badge>
                          {molecule.carbonCount} {molecule.carbonCount === 1 ? 'carbono' : 'carbonos'}
                        </Badge>
                      </div>
                    </div>
                  </Card>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label}>
      <p className="mb-1.5 text-xs uppercase tracking-wider text-slate-400">{label}</p>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function FilterChip({
  active,
  color,
  onClick,
  children,
}: {
  active: boolean;
  color?: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      style={active && color ? { borderColor: `${color}80`, color, backgroundColor: `${color}1a` } : undefined}
      className={cn(
        'rounded-lg border px-2.5 py-1.5 text-xs transition',
        active && !color
          ? 'border-accent/50 bg-accent/15 text-accent'
          : !active
            ? 'border-white/10 bg-lab-900/60 text-slate-300 hover:border-white/25'
            : '',
      )}
    >
      {children}
    </button>
  );
}
