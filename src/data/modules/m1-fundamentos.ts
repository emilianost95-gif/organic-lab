import type { LearningModule } from '@/types/learning';

export const M1_FUNDAMENTOS: LearningModule = {
  id: 'fundamentos',
  order: 1,
  title: 'Fundamentos',
  subtitle: 'Por qué existe una química sólo para el carbono',
  objective:
    'Explicar qué estudia la química orgánica y por qué el carbono es el elemento que la hace posible.',
  color: '#22d3ee',
  capsules: [
    {
      id: 'que-es-la-quimica-organica',
      title: '¿Qué es la química orgánica?',
      explanation:
        'La química orgánica es la parte de la química que estudia los compuestos que tienen carbono. No estudia todos los compuestos del mundo: se concentra en los que están armados sobre un esqueleto de átomos de carbono. Son millones, y forman casi todo lo que tocás en el día.',
      everydayExample:
        'El plástico de tu celular, el algodón de tu polera, el azúcar del café y las proteínas de tus músculos son todos compuestos orgánicos.',
      moleculeIds: ['etanol', 'acido-etanoico'],
      didYouKnow:
        'El nombre viene de una idea vieja: se creía que estos compuestos sólo podían fabricarlos los seres vivos ("organismos"). En 1828 Friedrich Wöhler fabricó urea en el laboratorio y esa idea se cayó, pero el nombre quedó.',
      activity: {
        kind: 'explorar-molecula',
        prompt:
          'Esta es una molécula de etanol. Hacé clic en el átomo de oxígeno y después en cualquiera de los carbonos.',
        successMessage:
          'Eso es una molécula: átomos unidos entre sí. En química orgánica el carbono siempre está presente.',
        moleculeId: 'etanol',
        targets: [
          { atomId: 'a2', hint: 'El oxígeno es el que está pintado distinto, a la derecha.' },
          { atomId: 'a0', hint: 'Los carbonos son los que forman la cadena.' },
        ],
      },
      checkQuestion: {
        question: '¿Qué tienen en común todos los compuestos orgánicos?',
        options: [
          'Todos contienen carbono',
          'Todos vienen de seres vivos',
          'Todos son gases',
          'Todos contienen oxígeno',
        ],
        correctIndex: 0,
        explanation:
          'El carbono es la marca registrada de la química orgánica. No todos vienen de seres vivos (el plástico se fabrica), no todos son gases (el azúcar es sólido) y no todos tienen oxígeno (el metano es CH₄, sin oxígeno).',
      },
    },
    {
      id: 'por-que-el-carbono',
      title: '¿Por qué el carbono?',
      explanation:
        'El carbono tiene una habilidad que casi ningún otro elemento tiene: se une consigo mismo formando cadenas largas, y esas cadenas pueden ser de cualquier tamaño. Con un solo elemento se pueden armar millones de moléculas distintas, sólo cambiando cuántos carbonos hay y cómo están ordenados.',
      everydayExample:
        'El gas de la cocina tiene cadenas de 1 a 4 carbonos. El plástico de una botella tiene cadenas de miles. Es el mismo elemento, armado distinto.',
      moleculeIds: ['metano', 'etano', 'propano', 'butano'],
      activity: {
        kind: 'ordenar',
        prompt: 'Ordená estas moléculas de menor a mayor cantidad de carbonos.',
        successMessage:
          'Esa es la idea: la misma familia, cambiando sólo el largo de la cadena. Y así hasta el infinito.',
        items: ['Butano', 'Metano', 'Propano', 'Etano'],
        correctOrder: [1, 3, 2, 0],
      },
      checkQuestion: {
        question: '¿Cuál es la característica del carbono que permite tantos compuestos distintos?',
        options: [
          'Que puede unirse a otros carbonos formando cadenas',
          'Que es el elemento más abundante de la Tierra',
          'Que es un gas a temperatura ambiente',
          'Que se disuelve en agua',
        ],
        correctIndex: 0,
        explanation:
          'La clave es que el carbono se une consigo mismo formando cadenas de cualquier largo. El elemento más abundante de la corteza terrestre es el oxígeno, no el carbono, así que la abundancia no explica nada acá.',
      },
    },
    {
      id: 'propiedades-del-carbono',
      title: 'Propiedades del carbono',
      explanation:
        'El carbono forma siempre exactamente cuatro enlaces. Ni tres ni cinco: cuatro. Esa regla es la más importante de todo el curso, porque decide qué estructuras pueden existir y cuáles no. Esos cuatro enlaces los puede repartir entre otros carbonos, hidrógenos, oxígenos o nitrógenos.',
      everydayExample:
        'Pensalo como cuatro manos: el carbono puede darle la mano a cuatro átomos distintos, o darle las dos manos al mismo átomo (eso es un enlace doble).',
      generalFormula: 'El carbono siempre suma 4 enlaces',
      moleculeIds: ['metano', 'propano'],
      didYouKnow:
        'El diamante y el grafito del lápiz están hechos del mismo carbono. Lo único que cambia es cómo están unidos los átomos entre sí.',
      activity: {
        kind: 'contar-carbonos',
        prompt: '¿Cuántos átomos de carbono tiene esta molécula?',
        successMessage:
          'Fijate que cada uno de esos carbonos tiene sus cuatro enlaces completos: unos con otros carbonos y el resto con hidrógenos.',
        moleculeId: 'propano',
        answer: 3,
      },
      checkQuestion: {
        question: '¿Cuántos enlaces forma siempre un átomo de carbono?',
        options: ['2', '3', '4', 'Depende de la molécula'],
        correctIndex: 2,
        explanation:
          'Siempre cuatro. Puede repartirlos de distintas formas (cuatro enlaces simples, o uno doble y dos simples, o uno triple y uno simple), pero la suma siempre da cuatro.',
      },
    },
  ],
};
