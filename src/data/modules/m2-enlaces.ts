import type { LearningModule } from '@/types/learning';

export const M2_ENLACES: LearningModule = {
  id: 'enlaces',
  order: 2,
  title: 'Enlaces',
  subtitle: 'Simples, dobles y triples',
  objective:
    'Reconocer los tres tipos de enlace entre carbonos y qué cambia en la molécula según cuál sea.',
  color: '#4ade80',
  capsules: [
    {
      id: 'enlace-simple',
      title: 'El enlace simple',
      explanation:
        'Un enlace simple es cuando dos átomos comparten un par de electrones. Se dibuja con una sola línea. Es el enlace más común y el más flexible: los átomos pueden girar alrededor de él, como si fuera una bisagra.',
      everydayExample:
        'El gas natural de la cocina es metano, y todos sus enlaces son simples. Cuando el gas se quema, esos enlaces se rompen y liberan energía.',
      moleculeIds: ['etano', 'propano'],
      activity: {
        kind: 'explorar-molecula',
        prompt: 'Hacé clic en los dos carbonos que están unidos por el enlace simple.',
        successMessage:
          'Entre esos dos carbonos hay una sola línea: eso es un enlace simple. Los demás enlaces van hacia los hidrógenos.',
        moleculeId: 'etano',
        targets: [
          { atomId: 'a0', hint: 'Es el carbono de la izquierda.' },
          { atomId: 'a1', hint: 'Es el carbono de la derecha.' },
        ],
      },
      checkQuestion: {
        question: 'En una molécula, ¿cómo se dibuja un enlace simple?',
        options: [
          'Con una línea entre los dos átomos',
          'Con dos líneas paralelas',
          'Con tres líneas paralelas',
          'Con una flecha',
        ],
        correctIndex: 0,
        explanation:
          'Una línea es un enlace simple, dos líneas es un doble y tres líneas es un triple. La cantidad de líneas te dice de una cuántos pares de electrones comparten los átomos.',
      },
    },
    {
      id: 'enlace-doble',
      title: 'El enlace doble',
      explanation:
        'En un enlace doble los átomos comparten dos pares de electrones y se dibuja con dos líneas. Es más corto y más fuerte que el simple, pero tiene una diferencia importante: no permite que los átomos giren. La molécula queda rígida en esa parte.',
      everydayExample:
        'Las frutas producen eteno cuando maduran, y ese gas apura la maduración de las frutas que están cerca. Por eso un plátano maduro madura al resto del frutero.',
      moleculeIds: ['eteno'],
      didYouKnow:
        'Las grasas "insaturadas" de los aceites vegetales se llaman así porque tienen enlaces dobles. Las saturadas, como las de la manteca, sólo tienen simples.',
      activity: {
        kind: 'explorar-molecula',
        prompt: 'Hacé clic en los dos carbonos unidos por el enlace doble.',
        successMessage:
          'Mirá las dos líneas entre ellos. Fijate también que cada carbono tiene sólo dos hidrógenos, no tres: el enlace doble le ocupó un lugar.',
        moleculeId: 'eteno',
        targets: [
          { atomId: 'a0', hint: 'Cualquiera de los dos carbonos sirve para empezar.' },
          { atomId: 'a1', hint: 'Ahora el otro.' },
        ],
      },
      checkQuestion: {
        question: '¿Por qué el eteno (CH2=CH2) tiene menos hidrógenos que el etano (CH3-CH3)?',
        options: [
          'Porque el enlace doble ocupa dos de los cuatro enlaces de cada carbono',
          'Porque el eteno es un gas y el etano no',
          'Porque el eteno tiene menos carbonos',
          'Porque los hidrógenos se evaporaron',
        ],
        correctIndex: 0,
        explanation:
          'Cada carbono tiene cuatro enlaces en total. Si dos se van en el enlace doble con el otro carbono, quedan sólo dos libres para hidrógenos. En el etano el enlace con el otro carbono es simple, así que quedan tres libres.',
      },
    },
    {
      id: 'enlace-triple',
      title: 'El enlace triple',
      explanation:
        'En un enlace triple los átomos comparten tres pares de electrones: se dibuja con tres líneas. Es el enlace más corto y más fuerte de los tres, y deja la molécula completamente derecha en esa zona. Como ocupa tres lugares, a cada carbono le queda un solo enlace libre.',
      everydayExample:
        'El etino, también llamado acetileno, es el gas de los sopletes de soldadura: al quemarse libera muchísima energía y su llama derrite el metal.',
      moleculeIds: ['etino'],
      activity: {
        kind: 'ordenar',
        prompt:
          'Ordená estas tres moléculas de dos carbonos según la cantidad de hidrógenos que tienen, de más a menos.',
        successMessage:
          'Etano (6 H), eteno (4 H), etino (2 H). Cuantos más enlaces se llevan entre los carbonos, menos lugar queda para los hidrógenos.',
        items: ['Etino', 'Etano', 'Eteno'],
        correctOrder: [1, 2, 0],
      },
      checkQuestion: {
        question: '¿Cuántos hidrógenos puede tener cada carbono del etino (CH≡CH)?',
        options: ['Uno solo', 'Dos', 'Tres', 'Ninguno'],
        correctIndex: 0,
        explanation:
          'El enlace triple se lleva tres de los cuatro enlaces del carbono. Sólo queda uno libre, y ahí va un único hidrógeno. Por eso el etino se escribe CH≡CH.',
      },
    },
  ],
};
