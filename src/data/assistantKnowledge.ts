import { FAMILIES, getFamily } from './families';
import { MOLECULES } from './molecules';
import { FAMILY_CAPSULE } from './modules';
import type { AssistantEntry } from '@/types/learning';

/**
 * Base de respuestas del asistente.
 *
 * Una parte está escrita a mano (los conceptos y las comparaciones) y otra se
 * genera desde el catálogo: así el asistente sabe responder por las 10 familias
 * y las 17 moléculas sin duplicar ni un dato, y si mañana se corrige una
 * molécula, la respuesta del asistente se corrige sola.
 */

const CONCEPTS: AssistantEntry[] = [
  {
    id: 'que-es-quimica-organica',
    category: 'fundamentos',
    questions: [
      '¿Qué es la química orgánica?',
      'qué estudia la química orgánica',
      'definición de química orgánica',
    ],
    keywords: ['organica', 'quimica'],
    answer:
      'Es la parte de la química que estudia los compuestos que tienen carbono. No estudia todos los compuestos del mundo: se concentra en los que están armados sobre un esqueleto de átomos de carbono.',
    example: 'El plástico de tu celular, el azúcar del café y las proteínas de tus músculos.',
    link: { label: 'Ver el módulo de fundamentos', to: '/aprender/fundamentos' },
  },
  {
    id: 'por-que-el-carbono',
    category: 'fundamentos',
    questions: [
      '¿Por qué el carbono puede formar tantos compuestos?',
      'por qué el carbono es tan especial',
      'qué tiene de especial el carbono',
    ],
    keywords: ['carbono', 'especial', 'compuestos'],
    answer:
      'Porque se une consigo mismo formando cadenas de cualquier largo, y esas cadenas pueden ser rectas, ramificadas o cerradas en anillo. Con un solo elemento se arman millones de moléculas distintas.',
    example: 'El gas de la cocina tiene cadenas de 1 a 4 carbonos; el plástico, de miles.',
    link: { label: 'Estudiar por qué el carbono', to: '/aprender/fundamentos/por-que-el-carbono' },
  },
  {
    id: 'cuantos-enlaces-carbono',
    category: 'fundamentos',
    questions: [
      '¿Cuántos enlaces forma el carbono?',
      'cuántos enlaces tiene un carbono',
      'valencia del carbono',
    ],
    keywords: ['enlaces', 'carbono', 'valencia', 'cuatro'],
    answer:
      'Siempre cuatro. Los puede repartir de distintas formas (cuatro simples, o uno doble y dos simples, o uno triple y uno simple), pero la suma siempre da cuatro. Es la regla más importante del curso.',
    example: 'En el metano, CH₄, el carbono se une a cuatro hidrógenos: uno por cada enlace.',
    link: { label: 'Probarlo en el constructor', to: '/constructor' },
  },
  {
    id: 'que-es-grupo-funcional',
    category: 'fundamentos',
    questions: [
      '¿Qué es un grupo funcional?',
      'para qué sirve el grupo funcional',
      'qué significa grupo funcional',
    ],
    keywords: ['grupo', 'funcional'],
    answer:
      'Es el átomo o el conjunto de átomos que le da a la molécula su comportamiento. Dos moléculas con la misma cantidad de carbonos se comportan completamente distinto si tienen grupos funcionales diferentes.',
    example: 'El -OH convierte una cadena en alcohol; el -COOH, en ácido, y le da sabor ácido.',
    link: { label: 'Ver la tabla completa', to: '/grupos-funcionales' },
  },
  {
    id: 'que-es-cadena-carbonada',
    category: 'fundamentos',
    questions: [
      '¿Qué es una cadena carbonada?',
      'qué es la cadena de carbonos',
      'qué es el esqueleto de la molécula',
    ],
    keywords: ['cadena', 'carbonada', 'esqueleto'],
    answer:
      'Es la fila de carbonos unidos entre sí que forma el esqueleto de la molécula. Todo lo demás (hidrógenos, oxígenos, nitrógenos) cuelga de esa cadena.',
    example: 'Contar sus carbonos es lo primero que hay que hacer para identificar un compuesto.',
    link: { label: 'Estudiar las cadenas', to: '/aprender/cadenas' },
  },
  {
    id: 'tipos-de-cadena',
    category: 'fundamentos',
    questions: [
      '¿Qué tipos de cadena hay?',
      'qué es una cadena ramificada',
      'qué es una cadena cíclica',
      'cadena lineal ramificada y cíclica',
    ],
    keywords: ['lineal', 'ramificada', 'ciclica', 'anillo', 'tipos'],
    answer:
      'Lineal es una fila derecha de carbonos. Ramificada tiene un desvío: algún carbono del medio lleva otra cadena colgando. Cíclica se cierra sobre sí misma formando un anillo.',
    example: 'El butano es lineal, el isobutano ramificado y el ciclohexano cíclico.',
    link: { label: 'Ver los tres tipos', to: '/aprender/cadenas/tipos-de-cadena' },
  },
  {
    id: 'que-es-hidrocarburo',
    category: 'fundamentos',
    questions: [
      '¿Qué es un hidrocarburo?',
      'qué son los hidrocarburos',
      'definición de hidrocarburo',
    ],
    keywords: ['hidrocarburo', 'hidrocarburos'],
    answer:
      'Es la molécula orgánica más simple: sólo tiene carbono e hidrógeno, nada más. Si aparece un oxígeno o un nitrógeno, ya deja de ser un hidrocarburo.',
    example: 'La bencina, el gas de la cocina y el kerosene son mezclas de hidrocarburos.',
    link: { label: 'Estudiar los hidrocarburos', to: '/aprender/hidrocarburos' },
  },
  {
    id: 'que-es-isomero',
    category: 'fundamentos',
    questions: [
      '¿Qué es un isómero?',
      'qué son los isómeros',
      'qué significa isomería',
    ],
    keywords: ['isomero', 'isomeros', 'isomeria'],
    answer:
      'Dos moléculas son isómeros cuando tienen exactamente la misma fórmula molecular pero los átomos acomodados de otra manera. Y ese cambio de orden alcanza para que sean sustancias distintas.',
    example:
      'El butano y el isobutano son los dos C₄H₁₀; el etanol y el dimetiléter, los dos C₂H₆O.',
  },
  {
    id: 'que-son-polimeros',
    category: 'fundamentos',
    questions: [
      '¿Qué es un polímero?',
      'de qué están hechos los plásticos',
      'qué son los plásticos',
    ],
    keywords: ['polimero', 'polimeros', 'plastico', 'plasticos'],
    answer:
      'Un polímero es una molécula larguísima formada por miles de moléculas chicas unidas una tras otra, como los eslabones de una cadena.',
    example:
      'El polietileno de las bolsas se forma uniendo miles de moléculas de eteno entre sí.',
    link: { label: 'Ver el eteno', to: '/laboratorio/eteno' },
  },
  {
    id: 'saturado-insaturado',
    category: 'enlaces',
    questions: [
      '¿Qué significa saturado e insaturado?',
      'qué es una grasa insaturada',
      'diferencia entre saturado e insaturado',
    ],
    keywords: ['saturado', 'insaturado', 'saturados', 'insaturados', 'grasa'],
    answer:
      'Saturado significa que todos los enlaces entre carbonos son simples, y por lo tanto la molécula tiene la máxima cantidad posible de hidrógenos. Insaturado significa que hay algún enlace doble o triple, y entonces le faltan hidrógenos.',
    example:
      'Las grasas de los aceites vegetales son insaturadas (tienen enlaces dobles); las de la manteca, saturadas.',
  },
  {
    id: 'enlace-simple',
    category: 'enlaces',
    questions: ['¿Qué es un enlace simple?', 'qué significa una línea entre átomos'],
    keywords: ['simple', 'enlace'],
    answer:
      'Es cuando dos átomos comparten un par de electrones. Se dibuja con una sola línea y permite que los átomos giren alrededor de él, como una bisagra.',
    link: { label: 'Estudiar los enlaces', to: '/aprender/enlaces/enlace-simple' },
  },
  {
    id: 'enlace-doble',
    category: 'enlaces',
    questions: ['¿Qué es un enlace doble?', 'qué significan dos líneas entre átomos'],
    keywords: ['doble', 'enlace'],
    answer:
      'Los átomos comparten dos pares de electrones y se dibuja con dos líneas. Es más corto y más fuerte que el simple, pero no deja que los átomos giren: esa parte de la molécula queda rígida.',
    example: 'El eteno, el gas que largan las frutas al madurar, tiene un enlace doble.',
    link: { label: 'Estudiar el enlace doble', to: '/aprender/enlaces/enlace-doble' },
  },
  {
    id: 'enlace-triple',
    category: 'enlaces',
    questions: ['¿Qué es un enlace triple?', 'qué significan tres líneas entre átomos'],
    keywords: ['triple', 'enlace'],
    answer:
      'Los átomos comparten tres pares de electrones: tres líneas. Es el enlace más corto y más fuerte, y deja la molécula completamente derecha en esa zona. A cada carbono le queda un solo enlace libre.',
    example: 'El etino o acetileno, el gas de los sopletes de soldadura.',
    link: { label: 'Estudiar el enlace triple', to: '/aprender/enlaces/enlace-triple' },
  },
  {
    id: 'como-se-nombran',
    category: 'nomenclatura',
    questions: [
      '¿Cómo se nombran los compuestos orgánicos?',
      'cómo se arma el nombre de una molécula',
      'reglas de nomenclatura',
    ],
    keywords: ['nombran', 'nombre', 'nomenclatura', 'nombrar'],
    answer:
      'El nombre tiene tres partes. El prefijo dice cuántos carbonos hay (met, et, prop, but…), el infijo dice el tipo de enlace (-an- simple, -en- doble, -in- triple) y la terminación dice el grupo funcional (-ol alcohol, -al aldehído, -ona cetona, -oico ácido).',
    example: '"Propanol" = prop (3 carbonos) + an (enlaces simples) + ol (alcohol).',
    link: { label: 'Probarlo en el constructor', to: '/constructor' },
  },
  {
    id: 'prefijos',
    category: 'nomenclatura',
    questions: [
      '¿Qué significan met, et, prop y but?',
      'cómo sé cuántos carbonos tiene por el nombre',
      'prefijos de la nomenclatura',
    ],
    keywords: ['prefijo', 'prefijos', 'met', 'prop', 'but'],
    answer:
      'Son los prefijos que cuentan carbonos: met = 1, et = 2, prop = 3, but = 4, pent = 5, hex = 6, hept = 7, oct = 8, non = 9, dec = 10.',
    example: 'Butano tiene 4 carbonos y pentanol, 5.',
  },
  {
    id: 'terminaciones',
    category: 'nomenclatura',
    questions: [
      '¿Qué significa la terminación del nombre?',
      'qué quiere decir que termine en ol',
      'terminaciones de las familias',
    ],
    keywords: ['terminacion', 'terminaciones', 'termina'],
    answer:
      'La terminación te dice la familia sin necesidad de ver la estructura: -ano alcano, -eno alqueno, -ino alquino, -ol alcohol, -al aldehído, -ona cetona, -oico ácido carboxílico, -amina amina.',
    link: { label: 'Ver la tabla de familias', to: '/grupos-funcionales' },
  },
  {
    id: 'dif-alcano-alqueno',
    category: 'diferencias',
    questions: [
      '¿Cuál es la diferencia entre alcano y alqueno?',
      'diferencia entre alcanos y alquenos',
      'alcano o alqueno',
    ],
    keywords: ['diferencia', 'alcano', 'alqueno'],
    answer:
      'El alcano tiene todos sus enlaces simples; el alqueno tiene al menos un enlace doble. Por eso el alqueno tiene menos hidrógenos: el doble enlace ocupa lugares que si no irían a hidrógenos.',
    example: 'Etano C₂H₆ (alcano) contra eteno C₂H₄ (alqueno): mismos carbonos, dos H menos.',
  },
  {
    id: 'dif-alqueno-alquino',
    category: 'diferencias',
    questions: [
      '¿Cuál es la diferencia entre alqueno y alquino?',
      'diferencia entre alquenos y alquinos',
    ],
    keywords: ['diferencia', 'alqueno', 'alquino'],
    answer:
      'El alqueno tiene un enlace doble y el alquino, uno triple. El triple ocupa un lugar más de cada carbono, así que al alquino le quedan todavía menos hidrógenos.',
    example: 'Eteno C₂H₄ contra etino C₂H₂.',
  },
  {
    id: 'dif-aldehido-cetona',
    category: 'diferencias',
    questions: [
      '¿Cuál es la diferencia entre aldehído y cetona?',
      'diferencia entre aldehidos y cetonas',
      'cómo distingo un aldehído de una cetona',
    ],
    keywords: ['diferencia', 'aldehido', 'cetona'],
    answer:
      'Las dos tienen el mismo grupo carbonilo C=O. Lo único que cambia es dónde está: en el aldehído, en un carbono de la punta; en la cetona, en un carbono del medio, con carbonos a los dos lados.',
    example:
      'Por eso no existe una cetona de menos de tres carbonos: no habría "medio" donde ponerla.',
  },
  {
    id: 'dif-acido-ester',
    category: 'diferencias',
    questions: [
      '¿Cuál es la diferencia entre un ácido carboxílico y un éster?',
      'diferencia entre acido y ester',
    ],
    keywords: ['diferencia', 'acido', 'ester', 'carboxilico'],
    answer:
      'Los dos tienen un C=O y un segundo oxígeno. En el ácido ese oxígeno termina en un hidrógeno (-COOH); en el éster, en cambio, sigue hacia otra cadena de carbonos (-COO-R).',
    example: 'Ácido etanoico es el vinagre; el acetato de etilo huele a manzana.',
  },
  {
    id: 'dif-alcohol-eter',
    category: 'diferencias',
    questions: [
      '¿Cuál es la diferencia entre un alcohol y un éter?',
      'diferencia entre alcohol y eter',
    ],
    keywords: ['diferencia', 'alcohol', 'eter'],
    answer:
      'En el alcohol el oxígeno está en la punta, unido a un carbono y a un hidrógeno (-OH). En el éter está en el medio, haciendo de puente entre dos carbonos y sin hidrógeno propio.',
    example: 'El etanol y el dimetiléter son los dos C₂H₆O, y sin embargo son sustancias distintas.',
  },
  {
    id: 'dif-butano-isobutano',
    category: 'diferencias',
    questions: [
      '¿Por qué el butano y el isobutano son distintos?',
      'diferencia entre butano e isobutano',
    ],
    keywords: ['butano', 'isobutano', 'diferencia'],
    answer:
      'Tienen los mismos átomos (C₄H₁₀) pero acomodados distinto: el butano es una fila derecha de cuatro carbonos y el isobutano tiene uno de ellos ramificado. Son isómeros.',
    example: 'El butano va en los encendedores; el isobutano, como refrigerante de heladeras.',
  },
  {
    id: 'para-que-sirve-esto',
    category: 'fundamentos',
    questions: [
      '¿Para qué sirve estudiar química orgánica?',
      'de qué me sirve la química orgánica',
      'para qué sirve esto',
    ],
    keywords: ['sirve', 'estudiar', 'utilidad'],
    answer:
      'Porque casi todo lo que tocás en el día está hecho de compuestos orgánicos: la comida, la ropa, los envases, los combustibles y los medicamentos. Entender cómo están armados te explica por qué se comportan como se comportan.',
    link: { label: 'Ver ejemplos de todos los días', to: '/vida-cotidiana' },
  },
];

/** Una respuesta por familia, generada desde los datos de la tabla. */
const FAMILY_ENTRIES: AssistantEntry[] = FAMILIES.map((family) => {
  const route = FAMILY_CAPSULE[family.id];
  const name = family.name.toLowerCase();
  return {
    id: `familia-${family.id}`,
    category: 'familias' as const,
    questions: [
      `¿Qué es un ${name}?`,
      `qué son los ${family.plural.toLowerCase()}`,
      `${name} definición`,
    ],
    keywords: [family.name, family.plural, family.id.replace('-', ' ')],
    answer: `${family.shortDescription} Su fórmula general es ${family.generalFormula} y sus nombres terminan en ${family.suffix}.`,
    example: family.everydayExample,
    link: route
      ? { label: `Estudiar los ${family.plural.toLowerCase()}`, to: `/aprender/${route.moduleId}/${route.capsuleId}` }
      : undefined,
  };
});

/**
 * Palabras genéricas que aparecen en los usos cotidianos y no identifican nada.
 * Sin este filtro, "¿qué es el componente?" matchearía media docena de moléculas.
 */
const GENERIC_WORDS = new Set([
  'disuelto',
  'aparece',
  'componente',
  'principal',
  'muchas',
  'muchos',
  'tambien',
  'cuando',
  'siempre',
  'presente',
  'usarse',
  'utiliza',
  'llamado',
  'conocida',
  'natural',
  'modernas',
  'algunos',
]);

/** Saca de un texto las palabras con peso suficiente para buscar por ellas. */
function keywordsFromText(text: string): string[] {
  return [
    ...new Set(
      text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .split(/[^a-z0-9]+/)
        .filter((word) => word.length >= 6 && !GENERIC_WORDS.has(word)),
    ),
  ];
}

/** Una respuesta por molécula del catálogo. */
const MOLECULE_ENTRIES: AssistantEntry[] = MOLECULES.map((molecule) => {
  const name = molecule.name.toLowerCase();
  return {
    id: `molecula-${molecule.id}`,
    category: 'moleculas' as const,
    questions: [
      `¿Qué es el ${name}?`,
      `para qué sirve el ${name}`,
      molecule.commonName ? `qué es el ${molecule.commonName.toLowerCase()}` : name,
    ],
    keywords: [
      molecule.name,
      molecule.commonName ?? '',
      molecule.molecularFormula,
      // Para que "¿qué es el vinagre?" encuentre el ácido etanoico.
      ...keywordsFromText(molecule.everydayUse),
    ].filter(Boolean),
    answer: `${molecule.name}${molecule.commonName ? ` (${molecule.commonName})` : ''} tiene fórmula ${molecule.molecularFormula} y ${molecule.carbonCount} ${molecule.carbonCount === 1 ? 'carbono' : 'carbonos'}. Pertenece a la familia de los ${getFamily(molecule.family).plural.toLowerCase()}.`,
    example: molecule.everydayUse,
    link: { label: `Ver ${molecule.name} en el laboratorio`, to: `/laboratorio/${molecule.id}` },
  };
});

export const ASSISTANT_ENTRIES: AssistantEntry[] = [
  ...CONCEPTS,
  ...FAMILY_ENTRIES,
  ...MOLECULE_ENTRIES,
];

/** Preguntas que se ofrecen como punto de partida. */
export const SUGGESTED_QUESTIONS: string[] = [
  '¿Qué es un alcano?',
  '¿Por qué el carbono puede formar tantos compuestos?',
  '¿Cuál es la diferencia entre alcano y alqueno?',
  '¿Qué es un grupo funcional?',
  '¿Qué es el etanol?',
  '¿Cuál es la diferencia entre aldehído y cetona?',
  '¿Qué significa saturado e insaturado?',
  '¿Cómo se nombran los compuestos orgánicos?',
];
