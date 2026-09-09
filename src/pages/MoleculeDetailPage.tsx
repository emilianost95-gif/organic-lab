import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { MoleculeViewer } from '@/components/molecule/MoleculeViewer';
import { Formula } from '@/components/molecule/Formula';
import { MOLECULES, findMolecule } from '@/data/molecules';
import { getFamily } from '@/data/families';
import { getFunctionalGroup } from '@/data/functionalGroups';
import { FAMILY_CAPSULE } from '@/data/modules';
import { progressActions } from '@/hooks/useProgress';
import type { BondOrder, ChainType } from '@/types/chemistry';
import { NotFoundPage } from './NotFoundPage';

const CHAIN_LABEL: Record<ChainType, string> = {
  lineal: 'Lineal',
  ramificada: 'Ramificada',
  ciclica: 'Cíclica (cerrada en anillo)',
};

function bondLabel(orders: BondOrder[]): string {
  if (orders.includes(3)) return 'Tiene un enlace triple';
  if (orders.includes(2)) return 'Tiene un enlace doble';
  return 'Sólo enlaces simples';
}

export function MoleculeDetailPage() {
  const { moleculeId } = useParams<{ moleculeId: string }>();
  const molecule = moleculeId ? findMolecule(moleculeId) : undefined;

  // Abrir una ficha cuenta como exploración y suma puntos una sola vez.
  useEffect(() => {
    if (moleculeId && findMolecule(moleculeId)) progressActions.exploreMolecule(moleculeId);
  }, [moleculeId]);

  if (!molecule) return <NotFoundPage />;

  const family = getFamily(molecule.family);
  const group = molecule.functionalGroup ? getFunctionalGroup(molecule.functionalGroup) : null;
  const route = FAMILY_CAPSULE[molecule.family];

  const index = MOLECULES.findIndex((item) => item.id === molecule.id);
  const previous = MOLECULES[index - 1];
  const next = MOLECULES[index + 1];

  const rows: { label: string; value: React.ReactNode }[] = [
    { label: 'Fórmula molecular', value: <Formula value={molecule.molecularFormula} /> },
    { label: 'Fórmula semidesarrollada', value: <Formula value={molecule.condensedFormula} /> },
    { label: 'Familia', value: family.name },
    {
      label: 'Grupo funcional',
      value: group ? `${group.name} (${group.notation})` : 'No tiene: es un hidrocarburo',
    },
    { label: 'Número de carbonos', value: molecule.carbonCount },
    { label: 'Tipo de enlace', value: bondLabel(molecule.bondTypes) },
    { label: 'Tipo de cadena', value: CHAIN_LABEL[molecule.chainType] },
  ];

  return (
    <>
      <Link
        to="/laboratorio"
        className="mb-5 inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white"
      >
        <ArrowLeft size={15} aria-hidden="true" />
        Laboratorio
      </Link>

      <PageHeader
        eyebrow={family.name}
        title={molecule.name}
        description={molecule.commonName ? `También conocida como ${molecule.commonName}.` : undefined}
      />

      <MoleculeViewer molecule={molecule} className="mb-6" />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card accent={family.color}>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">
            Ficha
          </h2>
          <dl className="divide-y divide-white/5">
            {rows.map((row) => (
              <div key={row.label} className="flex items-baseline justify-between gap-4 py-2">
                <dt className="text-sm text-slate-400">{row.label}</dt>
                <dd className="text-right text-sm text-slate-100">{row.value}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <div className="space-y-4">
          <Card>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Dónde aparece
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{molecule.everydayUse}</p>
            {molecule.safetyNote && (
              <p className="mt-3 rounded-lg border border-amber-400/20 bg-amber-400/5 px-3 py-2 text-xs leading-relaxed text-amber-200/90">
                {molecule.safetyNote}
              </p>
            )}
          </Card>

          <Card>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Su familia
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <Badge color={family.color}>{family.plural}</Badge>
              <Badge>
                <Formula value={family.generalFormula} />
              </Badge>
              <Badge>Termina en {family.suffix}</Badge>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">{family.shortDescription}</p>
            {route && (
              <Link
                to={`/aprender/${route.moduleId}/${route.capsuleId}`}
                className="mt-3 inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
              >
                <BookOpen size={15} aria-hidden="true" />
                Estudiar esta familia
              </Link>
            )}
          </Card>
        </div>
      </div>

      <nav
        aria-label="Navegación entre moléculas"
        className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6"
      >
        {previous ? (
          <ButtonLink to={`/laboratorio/${previous.id}`} variant="secondary">
            <ArrowLeft size={16} aria-hidden="true" />
            {previous.name}
          </ButtonLink>
        ) : (
          <span />
        )}
        {next && (
          <ButtonLink to={`/laboratorio/${next.id}`} variant="secondary">
            {next.name}
            <ArrowRight size={16} aria-hidden="true" />
          </ButtonLink>
        )}
      </nav>
    </>
  );
}
