import { MoleculeView2D } from './MoleculeView2D';
import { Formula } from './Formula';
import { Badge } from '@/components/ui/Badge';
import { getFamily } from '@/data/families';
import type { Molecule } from '@/types/chemistry';
import { cn } from '@/utils/cn';

interface MoleculeCardProps {
  molecule: Molecule;
  className?: string;
  /** Muestra el uso cotidiano debajo de la estructura. */
  showEverydayUse?: boolean;
  compact?: boolean;
}

export function MoleculeCard({
  molecule,
  className,
  showEverydayUse = true,
  compact = false,
}: MoleculeCardProps) {
  const family = getFamily(molecule.family);

  return (
    <figure
      className={cn(
        'overflow-hidden rounded-2xl border border-white/10 bg-lab-900/70',
        className,
      )}
      style={{ borderTopColor: family.color, borderTopWidth: 2 }}
    >
      <div
        className={cn(
          'flex items-center justify-center bg-lab-950/50 px-3',
          compact ? 'h-28 py-2' : 'h-40 py-4',
        )}
      >
        <MoleculeView2D molecule={molecule} />
      </div>

      <figcaption className="p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="text-sm font-semibold text-white">
            {molecule.name}
            {molecule.commonName && !compact && (
              <span className="ml-2 text-xs font-normal text-slate-400">
                ({molecule.commonName})
              </span>
            )}
          </h3>
          <Formula value={molecule.molecularFormula} className="text-sm text-accent" />
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <Badge color={family.color}>{family.name}</Badge>
          <Badge>
            <Formula value={molecule.condensedFormula} />
          </Badge>
        </div>

        {showEverydayUse && (
          <p className="mt-3 text-sm leading-relaxed text-slate-400">{molecule.everydayUse}</p>
        )}

        {molecule.safetyNote && showEverydayUse && (
          <p className="mt-2 rounded-lg border border-amber-400/20 bg-amber-400/5 px-3 py-2 text-xs leading-relaxed text-amber-200/90">
            {molecule.safetyNote}
          </p>
        )}
      </figcaption>
    </figure>
  );
}
