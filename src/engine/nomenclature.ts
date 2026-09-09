import type { BondOrder, FunctionalGroupId, MoleculeSpec } from '@/types/chemistry';

/**
 * Nomenclatura aproximada, al nivel del curso.
 *
 * Cubre cadenas lineales de 1 a 10 carbonos con un solo grupo funcional.
 * Fuera de eso devuelve null a propósito: es preferible decir "esta estructura
 * existe pero su nombre queda fuera del alcance del curso" antes que inventar
 * un nombre que la profesora va a marcar como incorrecto.
 */

const PREFIX = [
  'met',
  'et',
  'prop',
  'but',
  'pent',
  'hex',
  'hept',
  'oct',
  'non',
  'dec',
] as const;

const ALKYL = [
  'metil',
  'etil',
  'propil',
  'butil',
  'pentil',
  'hexil',
  'heptil',
  'octil',
  'nonil',
  'decil',
] as const;

export const MAX_CARBONS = PREFIX.length;

export function chainPrefix(carbons: number): string | null {
  return PREFIX[carbons - 1] ?? null;
}

export function alkylName(carbons: number): string | null {
  return ALKYL[carbons - 1] ?? null;
}

/** Infijo según el tipo de enlace: an / en / in. */
function infix(order: BondOrder): string {
  return order === 3 ? 'in' : order === 2 ? 'en' : 'an';
}

/** El localizador se escribe sólo cuando hay más de una posición posible. */
function bondLocant(spec: MoleculeSpec): string {
  if (spec.bondOrder === 1) return '';
  // Con 2 carbonos hay un solo enlace posible: no hace falta numerarlo.
  if (spec.carbonCount <= 2) return '';
  return `${spec.bondPosition}-`;
}

export function nameFromSpec(spec: MoleculeSpec): string | null {
  const prefix = chainPrefix(spec.carbonCount);
  if (!prefix) return null;

  const base = `${prefix}${infix(spec.bondOrder)}`;

  switch (spec.functionalGroup) {
    case null:
      return `${bondLocant(spec)}${base}o`;

    case 'hidroxilo': {
      // metanol y etanol no llevan número; de 3 carbonos en adelante, sí.
      const locant = spec.carbonCount <= 2 ? '' : `${spec.groupPosition}-`;
      return `${locant}${base}ol`;
    }

    case 'carbonilo-terminal':
      // El aldehído siempre está en el carbono 1: no se numera.
      return `${base}al`;

    case 'carbonilo-interno': {
      // Con 4 carbonos o menos hay una sola posición interna posible.
      const locant = spec.carbonCount <= 4 ? '' : `${spec.groupPosition}-`;
      return `${locant}${base}ona`;
    }

    case 'carboxilo':
      return `ácido ${base}oico`;

    case 'eter': {
      const left = alkylName(spec.groupPosition);
      const right = alkylName(spec.carbonCount - spec.groupPosition);
      if (!left || !right) return null;
      return left === right ? `di${left} éter` : `${[left, right].sort().join(' ')} éter`;
    }

    case 'ester': {
      const acidCarbons = spec.groupPosition;
      const alcoholCarbons = spec.carbonCount - spec.groupPosition;
      const acidPrefix = chainPrefix(acidCarbons);
      const alkyl = alkylName(alcoholCarbons);
      if (!acidPrefix || !alkyl) return null;
      return `${acidPrefix}anoato de ${alkyl}o`;
    }

    case 'amino': {
      if (spec.groupPosition === 1) {
        const alkyl = alkylName(spec.carbonCount);
        return alkyl ? `${alkyl}amina` : null;
      }
      return `${spec.groupPosition}-${base}amina`;
    }

    default:
      return null;
  }
}

/** Cómo se lee la terminación del nombre, para explicárselo al estudiante. */
export function suffixExplanation(group: FunctionalGroupId | null, order: BondOrder): string {
  const bondPart =
    order === 3
      ? 'La partícula «-in-» avisa que hay un enlace triple.'
      : order === 2
        ? 'La partícula «-en-» avisa que hay un enlace doble.'
        : 'La partícula «-an-» avisa que todos los enlaces entre carbonos son simples.';

  const groupPart: Record<string, string> = {
    hidroxilo: 'La terminación «-ol» indica que hay un grupo -OH: es un alcohol.',
    'carbonilo-terminal': 'La terminación «-al» indica un aldehído: el C=O está en la punta.',
    'carbonilo-interno': 'La terminación «-ona» indica una cetona: el C=O está en el medio.',
    carboxilo: 'La palabra «ácido» y la terminación «-oico» indican el grupo -COOH.',
    eter: 'Los éteres se nombran con los dos grupos que el oxígeno une, más la palabra «éter».',
    ester: 'Los ésteres se nombran «…ato de …ilo»: primero el ácido, después el alcohol.',
    amino: 'La terminación «-amina» indica que hay nitrógeno en el grupo -NH2.',
  };

  const suffix = group
    ? groupPart[group]
    : 'La terminación «-o» sin más indica que es un hidrocarburo: sólo carbono e hidrógeno.';

  return `${bondPart} ${suffix ?? ''}`.trim();
}
