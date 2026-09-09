import type { LearningModule } from '@/types/learning';

export const M3_CADENAS: LearningModule = {
  id: 'cadenas',
  order: 3,
  title: 'Cadenas carbonadas',
  subtitle: 'La columna vertebral de toda molécula orgánica',
  objective:
    'Identificar cadenas lineales, ramificadas y cíclicas, y contar los carbonos de cada una.',
  color: '#a78bfa',
  capsules: [
    {
      id: 'que-es-una-cadena-carbonada',
      title: 'Qué es una cadena carbonada',
      explanation:
        'Una cadena carbonada es la fila de carbonos unidos entre sí que forma el esqueleto de la molécula. Todo lo demás (hidrógenos, oxígenos, nitrógenos) cuelga de esa cadena. Contar sus carbonos es lo primero que hay que hacer para identificar cualquier compuesto orgánico.',
      everydayExample:
        'La cera de una vela tiene cadenas de más de 20 carbonos. El gas de un encendedor tiene cadenas de 4. Misma idea, distinto largo.',
      moleculeIds: ['butano', 'propano'],
      activity: {
        kind: 'contar-carbonos',
        prompt: '¿Cuántos carbonos tiene la cadena de esta molécula?',
        successMessage:
          'Cuatro carbonos en fila: por eso se llama butano. El prefijo del nombre siempre te dice cuántos carbonos hay.',
        moleculeId: 'butano',
        answer: 4,
      },
      checkQuestion: {
        question: '¿Qué forma la cadena carbonada de una molécula?',
        options: [
          'Los átomos de carbono unidos entre sí',
          'Los hidrógenos que rodean la molécula',
          'Los grupos funcionales',
          'Los enlaces dobles',
        ],
        correctIndex: 0,
        explanation:
          'La cadena son los carbonos unidos entre sí, el esqueleto. Los hidrógenos y los grupos funcionales cuelgan de esa cadena, pero no la forman.',
      },
    },
    {
      id: 'tipos-de-cadena',
      title: 'Lineales, ramificadas y cíclicas',
      explanation:
        'Una cadena lineal es una fila derecha de carbonos, uno atrás de otro. Una cadena ramificada tiene un desvío: algún carbono del medio tiene otra cadena colgando. Una cadena cíclica se cierra sobre sí misma formando un anillo. La misma cantidad de carbonos, ordenada distinto, da compuestos con propiedades distintas.',
      everydayExample:
        'El butano y el isobutano tienen los mismos 4 carbonos y los mismos 10 hidrógenos, pero uno es lineal y el otro ramificado: por eso uno se usa en encendedores y el otro como refrigerante de heladeras.',
      moleculeIds: ['butano', 'metilpropano', 'ciclohexano'],
      didYouKnow:
        'Dos moléculas con la misma fórmula pero distinta estructura se llaman isómeros. El butano y el isobutano son el ejemplo clásico: los dos son C₄H₁₀.',
      activity: {
        kind: 'explorar-molecula',
        prompt:
          'Esta es una cadena ramificada. Hacé clic en el carbono del que sale la ramificación, o sea el que está unido a tres carbonos a la vez.',
        successMessage:
          'Ese es el punto de la ramificación. Fijate que ese carbono no tiene tres hidrógenos como los de las puntas: sólo le queda uno libre.',
        moleculeId: 'metilpropano',
        targets: [{ atomId: 'a1', hint: 'Es el carbono del centro de la fila.' }],
      },
      checkQuestion: {
        question: 'El butano y el isobutano tienen los dos la fórmula C₄H₁₀. ¿En qué se diferencian?',
        options: [
          'En cómo están ordenados los carbonos: uno es lineal y el otro ramificado',
          'En la cantidad de carbonos',
          'En la cantidad de hidrógenos',
          'En nada, son la misma molécula',
        ],
        correctIndex: 0,
        explanation:
          'Tienen los mismos átomos pero acomodados distinto, y eso alcanza para que sean sustancias diferentes. Son isómeros: misma fórmula molecular, distinta estructura.',
      },
    },
  ],
};
