import type { QuizQuestion } from '@/types/assessment';

/**
 * Banco de preguntas del quiz.
 *
 * Regla del proyecto: toda pregunta lleva explicación, y la explicación se
 * muestra siempre, se acierte o no. Nunca decimos sólo "incorrecto".
 */
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // =========================================================================
  // PRINCIPIANTE
  // =========================================================================
  {
    id: 'p1',
    level: 'principiante',
    topic: 'Fundamentos',
    type: 'alternativas',
    question: '¿Qué elemento está presente en todos los compuestos orgánicos?',
    options: ['Carbono', 'Oxígeno', 'Nitrógeno', 'Hidrógeno'],
    correctIndex: 0,
    explanation:
      'El carbono es la marca de la química orgánica. El hidrógeno aparece en casi todos, pero el que nunca falta es el carbono.',
  },
  {
    id: 'p2',
    level: 'principiante',
    topic: 'Propiedades del carbono',
    type: 'alternativas',
    question: '¿Cuántos enlaces forma siempre un átomo de carbono?',
    options: ['4', '2', '3', 'Depende de la molécula'],
    correctIndex: 0,
    explanation:
      'Siempre cuatro. Puede repartirlos distinto (cuatro simples, o uno doble y dos simples, o uno triple y uno simple), pero la suma siempre da cuatro.',
  },
  {
    id: 'p3',
    level: 'principiante',
    topic: 'Hidrocarburos',
    type: 'verdadero-falso',
    statement: 'Un hidrocarburo tiene solamente carbono e hidrógeno.',
    answer: true,
    explanation:
      'Correcto: si aparece un oxígeno o un nitrógeno ya deja de ser hidrocarburo y pasa a otra familia, como los alcoholes o las aminas.',
  },
  {
    id: 'p4',
    level: 'principiante',
    topic: 'Reconocer moléculas',
    type: 'identificar-molecula',
    moleculeId: 'metano',
    options: ['Metano', 'Etano', 'Eteno', 'Etanol'],
    correctIndex: 0,
    explanation:
      'Es el metano: un solo carbono rodeado de cuatro hidrógenos. El etano tendría dos carbonos y el etanol además llevaría un oxígeno.',
  },
  {
    id: 'p5',
    level: 'principiante',
    topic: 'Enlaces',
    type: 'alternativas',
    question: 'Un enlace que se dibuja con dos líneas paralelas, ¿cómo se llama?',
    options: ['Enlace doble', 'Enlace simple', 'Enlace triple', 'Enlace paralelo'],
    correctIndex: 0,
    explanation:
      'La cantidad de líneas te dice el tipo de enlace: una línea es simple, dos es doble y tres es triple.',
  },
  {
    id: 'p6',
    level: 'principiante',
    topic: 'Cadenas carbonadas',
    type: 'verdadero-falso',
    statement: 'El metano tiene dos átomos de carbono.',
    answer: false,
    explanation:
      'El metano tiene uno solo: el prefijo "met-" siempre significa un carbono. Con dos carbonos sería etano, con "et-".',
  },
  {
    id: 'p7',
    level: 'principiante',
    topic: 'Familias',
    type: 'alternativas',
    question: '¿Qué familia tiene únicamente enlaces simples entre sus carbonos?',
    options: ['Alcanos', 'Alquenos', 'Alquinos', 'Alcoholes'],
    correctIndex: 0,
    explanation:
      'Los alcanos. Los alquenos tienen al menos un doble, los alquinos al menos un triple, y los alcoholes se definen por el grupo -OH, no por el tipo de enlace.',
  },
  {
    id: 'p8',
    level: 'principiante',
    topic: 'Reconocer moléculas',
    type: 'identificar-molecula',
    moleculeId: 'eteno',
    options: ['Eteno', 'Etano', 'Etino', 'Metano'],
    correctIndex: 0,
    explanation:
      'Es el eteno: dos carbonos unidos por un enlace doble (las dos líneas) y dos hidrógenos en cada uno.',
  },
  {
    id: 'p9',
    level: 'principiante',
    topic: 'Propiedades del carbono',
    type: 'verdadero-falso',
    statement: 'El carbono puede unirse a otros carbonos formando cadenas largas.',
    answer: true,
    explanation:
      'Esa es justamente la propiedad que hace posible la química orgánica: con un solo elemento se arman millones de moléculas distintas.',
  },
  {
    id: 'p10',
    level: 'principiante',
    topic: 'Nomenclatura',
    type: 'alternativas',
    question: '¿En qué terminan los nombres de los alcanos?',
    options: ['-ano', '-eno', '-ino', '-ol'],
    correctIndex: 0,
    explanation:
      'Terminan en -ano: metano, etano, propano. La terminación -eno es de los alquenos, -ino de los alquinos y -ol de los alcoholes.',
  },

  // =========================================================================
  // INTERMEDIO
  // =========================================================================
  {
    id: 'i1',
    level: 'intermedio',
    topic: 'Grupos funcionales',
    type: 'identificar-grupo',
    moleculeId: 'etanol',
    options: ['hidroxilo', 'carbonilo-terminal', 'carboxilo', 'amino'],
    answer: 'hidroxilo',
    explanation:
      'Es el grupo hidroxilo -OH unido a un carbono: eso convierte a la molécula en un alcohol.',
  },
  {
    id: 'i2',
    level: 'intermedio',
    topic: 'Fórmulas generales',
    type: 'alternativas',
    question: '¿Cuál es la fórmula general de los alquenos?',
    options: ['CₙH₂ₙ', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ₋₂', 'CnHn'],
    correctIndex: 0,
    explanation:
      'CₙH₂ₙ. La CₙH₂ₙ₊₂ es de los alcanos y la CₙH₂ₙ₋₂ de los alquinos: cada enlace múltiple se lleva hidrógenos.',
  },
  {
    id: 'i3',
    level: 'intermedio',
    topic: 'Cetonas',
    type: 'verdadero-falso',
    statement: 'Puede existir una cetona de dos carbonos.',
    answer: false,
    explanation:
      'No puede: la cetona necesita el C=O en un carbono con otro carbono a cada lado. Con dos carbonos cualquiera de ellos es extremo, y eso sería un aldehído.',
  },
  {
    id: 'i4',
    level: 'intermedio',
    topic: 'Grupos funcionales',
    type: 'identificar-grupo',
    moleculeId: 'propanona',
    options: ['carbonilo-interno', 'carbonilo-terminal', 'hidroxilo', 'eter'],
    answer: 'carbonilo-interno',
    explanation:
      'El C=O está en el carbono del medio, con carbonos a los dos lados: es una cetona. Si estuviera en la punta sería un aldehído.',
  },
  {
    id: 'i5',
    level: 'intermedio',
    topic: 'Fórmulas generales',
    type: 'alternativas',
    question: '¿Cuántos hidrógenos tiene un alcano de 5 carbonos?',
    options: ['12', '10', '11', '14'],
    correctIndex: 0,
    explanation:
      'Se aplica CₙH₂ₙ₊₂ con n = 5: 2×5+2 = 12. El pentano es C₅H₁₂.',
  },
  {
    id: 'i6',
    level: 'intermedio',
    topic: 'Reconocer moléculas',
    type: 'identificar-molecula',
    moleculeId: 'etanol',
    options: ['Etanol', 'Metanol', 'Dimetiléter', 'Etano'],
    correctIndex: 0,
    explanation:
      'Dos carbonos y un grupo -OH: es etanol. El metanol tendría un solo carbono, y en el dimetiléter el oxígeno estaría en el medio, no en la punta.',
  },
  {
    id: 'i7',
    level: 'intermedio',
    topic: 'Vida cotidiana',
    type: 'relacionar',
    question: 'Relacioná cada familia con dónde la encontrás.',
    pairs: [
      { concept: 'Alcohol', example: 'Gel desinfectante' },
      { concept: 'Ácido carboxílico', example: 'Vinagre' },
      { concept: 'Cetona', example: 'Quitaesmalte' },
      { concept: 'Alcano', example: 'Gas de la cocina' },
    ],
    explanation:
      'Cada grupo funcional le da propiedades distintas a la molécula, y por eso terminan en usos tan diferentes aunque todas sean cadenas de carbono.',
  },
  {
    id: 'i8',
    level: 'intermedio',
    topic: 'Enlaces',
    type: 'verdadero-falso',
    statement: 'Un alquino tiene menos hidrógenos que un alqueno del mismo tamaño.',
    answer: true,
    explanation:
      'Correcto: el enlace triple ocupa tres lugares de cada carbono y el doble sólo dos, así que al alquino le quedan menos lugares libres para hidrógenos.',
  },
  {
    id: 'i9',
    level: 'intermedio',
    topic: 'Aldehídos y cetonas',
    type: 'alternativas',
    question: '¿Qué diferencia a un aldehído de una cetona?',
    options: [
      'La posición del grupo C=O en la cadena',
      'Que la cetona no tiene oxígeno',
      'La cantidad de carbonos',
      'El tipo de enlace entre carbonos',
    ],
    correctIndex: 0,
    explanation:
      'Las dos tienen el mismo grupo carbonilo C=O. En el aldehído está en un carbono de la punta; en la cetona, en uno del medio.',
  },
  {
    id: 'i10',
    level: 'intermedio',
    topic: 'Grupos funcionales',
    type: 'identificar-grupo',
    moleculeId: 'metanal',
    options: ['carbonilo-terminal', 'carbonilo-interno', 'carboxilo', 'hidroxilo'],
    answer: 'carbonilo-terminal',
    explanation:
      'El C=O está sobre el único carbono, que además lleva hidrógenos: es un aldehído, el metanal o formaldehído.',
  },

  // =========================================================================
  // AVANZADO
  // =========================================================================
  {
    id: 'a1',
    level: 'avanzado',
    topic: 'Grupos funcionales',
    type: 'identificar-grupo',
    moleculeId: 'acido-etanoico',
    options: ['carboxilo', 'ester', 'carbonilo-interno', 'hidroxilo'],
    answer: 'carboxilo',
    explanation:
      'Un mismo carbono con un C=O y un -OH: ese es el grupo carboxilo -COOH, el del vinagre.',
  },
  {
    id: 'a2',
    level: 'avanzado',
    topic: 'Fórmulas generales',
    type: 'alternativas',
    question: 'Un hidrocarburo tiene fórmula C₃H₄. ¿A qué familia pertenece?',
    options: ['Alquino', 'Alqueno', 'Alcano', 'Alcohol'],
    correctIndex: 0,
    explanation:
      'Con n = 3: el alcano sería C₃H₈, el alqueno C₃H₆ y el alquino C₃H₄. Alcohol no puede ser porque no hay oxígeno en la fórmula.',
  },
  {
    id: 'a3',
    level: 'avanzado',
    topic: 'Isomería',
    type: 'verdadero-falso',
    statement: 'El etanol y el dimetiléter son isómeros.',
    answer: true,
    explanation:
      'Los dos son C₂H₆O: mismos átomos, distinta estructura. En el etanol el oxígeno está en la punta con un hidrógeno; en el éter, en el medio uniendo dos carbonos.',
  },
  {
    id: 'a4',
    level: 'avanzado',
    topic: 'Grupos funcionales',
    type: 'identificar-grupo',
    moleculeId: 'acetato-de-etilo',
    options: ['ester', 'carboxilo', 'eter', 'carbonilo-interno'],
    answer: 'ester',
    explanation:
      'Es el grupo éster -COO-: hay un C=O y, pegado, un oxígeno que sigue hacia otra cadena. Si ese oxígeno terminara en un hidrógeno sería un ácido.',
  },
  {
    id: 'a5',
    level: 'avanzado',
    topic: 'Ésteres',
    type: 'alternativas',
    question: '¿De la unión de qué dos familias nace un éster?',
    options: [
      'Un ácido carboxílico y un alcohol',
      'Dos alcoholes',
      'Un alcano y un alqueno',
      'Una amina y una cetona',
    ],
    correctIndex: 0,
    explanation:
      'Ácido más alcohol. Por eso el nombre del éster tiene dos partes: "etanoato" viene del ácido etanoico y "de etilo" del etanol.',
  },
  {
    id: 'a6',
    level: 'avanzado',
    topic: 'Reconocer moléculas',
    type: 'identificar-molecula',
    moleculeId: 'acido-etanoico',
    options: ['Ácido etanoico', 'Etanol', 'Propanona', 'Acetato de etilo'],
    correctIndex: 0,
    explanation:
      'Dos carbonos y un grupo -COOH en la punta: es el ácido etanoico, o ácido acético, el del vinagre.',
  },
  {
    id: 'a7',
    level: 'avanzado',
    topic: 'Nomenclatura',
    type: 'relacionar',
    question: 'Relacioná cada familia con la terminación de su nombre.',
    pairs: [
      { concept: 'Alcohol', example: '-ol' },
      { concept: 'Aldehído', example: '-al' },
      { concept: 'Cetona', example: '-ona' },
      { concept: 'Ácido carboxílico', example: '-oico' },
    ],
    explanation:
      'La terminación del nombre te dice el grupo funcional sin necesidad de ver la estructura: etanol es alcohol, etanal aldehído, propanona cetona y ácido etanoico un ácido carboxílico.',
  },
  {
    id: 'a8',
    level: 'avanzado',
    topic: 'Aminas',
    type: 'verdadero-falso',
    statement: 'En una amina, el nitrógeno forma cuatro enlaces.',
    answer: false,
    explanation:
      'El nitrógeno forma tres. Por eso el grupo amino se escribe -NH₂: un enlace va al carbono y los otros dos a hidrógenos.',
  },
  {
    id: 'a9',
    level: 'avanzado',
    topic: 'Isomería',
    type: 'alternativas',
    question: 'El butano y el isobutano son los dos C₄H₁₀. ¿Por qué son sustancias distintas?',
    options: [
      'Porque tienen la cadena ordenada distinto: una es lineal y la otra ramificada',
      'Porque uno tiene un enlace doble',
      'Porque uno tiene más hidrógenos',
      'Porque uno tiene oxígeno',
    ],
    correctIndex: 0,
    explanation:
      'Son isómeros: mismos átomos, distinto armado. Y esa diferencia alcanza para que uno se use en encendedores y el otro como refrigerante de heladeras.',
  },
  {
    id: 'a10',
    level: 'avanzado',
    topic: 'Grupos funcionales',
    type: 'identificar-grupo',
    moleculeId: 'dimetileter',
    options: ['eter', 'hidroxilo', 'ester', 'carbonilo-interno'],
    answer: 'eter',
    explanation:
      'El oxígeno está en el medio, unido a un carbono de cada lado y sin hidrógeno propio: eso es un éter.',
  },
];
