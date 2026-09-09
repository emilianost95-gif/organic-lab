import { buildStructure } from './layout2d';
import type { BranchSpec, StructureSpec } from './layout2d';
import { carbonCount as countCarbons, condensedFormula, molecularFormula } from './formula';
import { validateValences } from './valence';
import { familyForSpec, isChainGroup, isTerminalGroup } from './classifier';
import { MAX_CARBONS, nameFromSpec } from './nomenclature';
import type { BuildResult, Element, MoleculeSpec } from '@/types/chemistry';

/**
 * Constructor de moléculas.
 *
 * Recibe lo que eligió el estudiante y devuelve la molécula armada, o el
 * motivo por el que esa estructura no puede existir. Los mensajes de error son
 * la parte importante: la idea es que equivocarse enseñe.
 */

interface Problem {
  reason: string;
  explanation: string;
}

const fail = (reason: string, explanation: string): BuildResult => ({
  ok: false,
  reason,
  explanation,
});

export function buildMolecule(spec: MoleculeSpec): BuildResult {
  const problem = findProblem(spec);
  if (problem) return fail(problem.reason, problem.explanation);

  let structureSpec: StructureSpec;
  try {
    structureSpec = toStructureSpec(spec);
  } catch {
    return fail(
      'Esa combinación no se puede dibujar',
      'El átomo elegido no tiene lugar libre para todo lo que le estás pidiendo. Probá con otra posición.',
    );
  }

  const graph = buildStructure(structureSpec);

  // Última línea de defensa: la regla de las valencias.
  const valenceErrors = validateValences(graph);
  const firstError = valenceErrors[0];
  if (firstError) {
    return fail('Ese átomo no puede formar tantos enlaces', firstError.message);
  }

  return {
    ok: true,
    molecule: {
      id: 'construida',
      name: nameFromSpec(spec) ?? 'Estructura válida, nombre fuera del alcance del curso',
      condensedFormula: condensedFormula(graph),
      molecularFormula: molecularFormula(graph),
      carbonCount: countCarbons(graph),
      family: familyForSpec(spec),
      functionalGroup: spec.functionalGroup,
      bondTypes: spec.bondOrder === 1 ? [1] : [1, spec.bondOrder],
      chainType: 'lineal',
      everydayUse: '',
      structure: graph,
    },
  };
}

// ---------------------------------------------------------------------------
// Reglas, con su explicación
// ---------------------------------------------------------------------------

function findProblem(spec: MoleculeSpec): Problem | null {
  const { carbonCount, bondOrder, bondPosition, functionalGroup, groupPosition } = spec;

  if (carbonCount < 1 || carbonCount > MAX_CARBONS) {
    return {
      reason: `El constructor trabaja con cadenas de 1 a ${MAX_CARBONS} carbonos`,
      explanation:
        'Las cadenas más largas existen (la cera de una vela tiene más de 20 carbonos), pero se nombran con reglas que no entran en el curso.',
    };
  }

  if (bondOrder > 1 && carbonCount < 2) {
    return {
      reason: 'Con un solo carbono no puede haber enlace doble ni triple',
      explanation:
        'Un enlace doble o triple se forma ENTRE dos carbonos: los dos comparten varios pares de electrones. Con un carbono solo no hay con quién compartirlos.',
    };
  }

  if (bondOrder > 1 && (bondPosition < 1 || bondPosition > carbonCount - 1)) {
    return {
      reason: 'Esa posición de enlace no existe',
      explanation: `Una cadena de ${carbonCount} carbonos tiene ${carbonCount - 1} ${
        carbonCount - 1 === 1 ? 'enlace' : 'enlaces'
      } entre carbonos, así que la posición tiene que estar entre 1 y ${carbonCount - 1}.`,
    };
  }

  if (functionalGroup && (groupPosition < 1 || groupPosition > carbonCount)) {
    return {
      reason: 'Esa posición de grupo funcional no existe',
      explanation: `La cadena tiene ${carbonCount} ${carbonCount === 1 ? 'carbono' : 'carbonos'}, numerados del 1 al ${carbonCount}.`,
    };
  }

  // Los dos extremos de la cadena valen: el 1 y el último son la misma punta
  // vista desde cada lado, y dan exactamente la misma molécula.
  const atAnEnd = groupPosition === 1 || groupPosition === carbonCount;
  if (isTerminalGroup(functionalGroup) && !atAnEnd) {
    return functionalGroup === 'carbonilo-terminal'
      ? {
          reason: 'Un aldehído va siempre en un carbono de la punta',
          explanation: `Si el grupo C=O queda en un carbono del medio, la molécula deja de ser un aldehído y pasa a ser una cetona. Elegí la posición 1 o la ${carbonCount}, que son las dos puntas, o cambiá a cetona.`,
        }
      : {
          reason: 'El grupo -COOH va siempre en un carbono de la punta',
          explanation: `El carboxilo se lleva tres de los cuatro enlaces del carbono (un C=O y un -OH). Sólo le queda uno libre, así que ese carbono tiene que estar en una punta: la posición 1 o la ${carbonCount}.`,
        };
  }

  if (functionalGroup === 'carbonilo-interno') {
    if (carbonCount < 3) {
      return {
        reason: 'No existe una cetona de menos de 3 carbonos',
        explanation:
          'La cetona necesita el C=O en un carbono que tenga otro carbono a cada lado. Con uno o dos carbonos no hay "medio": cualquiera de los dos es extremo, y eso ya sería un aldehído.',
      };
    }
    if (groupPosition === 1 || groupPosition === carbonCount) {
      return {
        reason: 'La cetona no puede ir en un carbono del extremo',
        explanation:
          'Si el C=O queda en la punta, la molécula es un aldehído, no una cetona. Elegí una posición entre 2 y ' +
          `${carbonCount - 1}.`,
      };
    }
  }

  if (isChainGroup(functionalGroup)) {
    if (carbonCount < 2) {
      return {
        reason:
          functionalGroup === 'eter'
            ? 'Un éter necesita al menos 2 carbonos'
            : 'Un éster necesita al menos 2 carbonos',
        explanation:
          functionalGroup === 'eter'
            ? 'En un éter el oxígeno hace de puente entre dos carbonos. Con un solo carbono no hay dos lados que unir.'
            : 'El éster nace de un ácido y un alcohol: hace falta un carbono para el lado del ácido y otro para el lado del alcohol.',
      };
    }
    if (groupPosition < 1 || groupPosition > carbonCount - 1) {
      return {
        reason: 'Ahí no entra el oxígeno de la cadena',
        explanation: `El oxígeno va entre dos carbonos, así que tiene que quedar después del carbono 1 y antes del último. Elegí una posición entre 1 y ${carbonCount - 1}.`,
      };
    }
    if (bondOrder > 1 && bondPosition === groupPosition) {
      return {
        reason: 'Ahí no hay un enlace entre carbonos',
        explanation:
          'Elegiste poner el enlace múltiple justo donde está el oxígeno de la cadena. Entre esos dos carbonos no hay un enlace directo: los separa el oxígeno.',
      };
    }
  }

  return null;
}

// ---------------------------------------------------------------------------
// De la elección del estudiante a la estructura
// ---------------------------------------------------------------------------

function toStructureSpec(spec: MoleculeSpec): StructureSpec {
  const { carbonCount, bondOrder, bondPosition, functionalGroup, groupPosition } = spec;
  const chainGroup = isChainGroup(functionalGroup);

  // Los éteres y ésteres meten un oxígeno DENTRO de la cadena principal.
  const oxygenAfter = chainGroup ? groupPosition : null;

  const backbone: Element[] = [];
  for (let carbon = 1; carbon <= carbonCount; carbon += 1) {
    backbone.push('C');
    if (oxygenAfter === carbon) backbone.push('O');
  }

  /** Índice en la cadena principal del carbono número `carbon` (1 a n). */
  const indexOfCarbon = (carbon: number): number =>
    oxygenAfter !== null && carbon > oxygenAfter ? carbon : carbon - 1;

  const branches: BranchSpec[] = [];
  const fgBackbone: number[] = [];

  switch (functionalGroup) {
    case 'hidroxilo':
      branches.push({ at: indexOfCarbon(groupPosition), element: 'O', fg: true });
      fgBackbone.push(indexOfCarbon(groupPosition));
      break;

    case 'carbonilo-terminal':
    case 'carbonilo-interno':
      branches.push({ at: indexOfCarbon(groupPosition), element: 'O', order: 2, fg: true });
      fgBackbone.push(indexOfCarbon(groupPosition));
      break;

    case 'carboxilo':
      branches.push({ at: indexOfCarbon(groupPosition), element: 'O', order: 2, fg: true });
      branches.push({ at: indexOfCarbon(groupPosition), element: 'O', order: 1, fg: true });
      fgBackbone.push(indexOfCarbon(groupPosition));
      break;

    case 'amino':
      branches.push({ at: indexOfCarbon(groupPosition), element: 'N', fg: true });
      fgBackbone.push(indexOfCarbon(groupPosition));
      break;

    case 'eter':
      // El oxígeno de la cadena ES el grupo funcional.
      fgBackbone.push(groupPosition);
      break;

    case 'ester':
      branches.push({ at: indexOfCarbon(groupPosition), element: 'O', order: 2, fg: true });
      fgBackbone.push(indexOfCarbon(groupPosition), groupPosition);
      break;

    default:
      break;
  }

  const bonds =
    bondOrder > 1 ? [{ at: indexOfCarbon(bondPosition), order: bondOrder }] : undefined;

  return { backbone, bonds, branches, fgBackbone };
}
