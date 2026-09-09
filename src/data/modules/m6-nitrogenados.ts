import type { LearningModule } from '@/types/learning';

export const M6_NITROGENADOS: LearningModule = {
  id: 'nitrogenados',
  order: 6,
  title: 'Grupos con nitrógeno',
  subtitle: 'Aminas y cierre del recorrido',
  objective:
    'Identificar el grupo amino y relacionar todo lo aprendido con moléculas de la vida diaria.',
  color: '#818cf8',
  capsules: [
    {
      id: 'aminas',
      title: 'Aminas',
      explanation:
        'Una amina tiene nitrógeno unido a la cadena de carbonos. El nitrógeno forma tres enlaces, así que en la amina más simple queda unido a un carbono y a dos hidrógenos: es el grupo amino, -NH₂. Sus nombres terminan en -amina.',
      everydayExample:
        'El olor fuerte del pescado que ya no está fresco viene de aminas. Por eso el limón lo disimula: el ácido del limón reacciona con ellas.',
      generalFormula: 'R-NH₂',
      moleculeIds: ['metilamina'],
      didYouKnow:
        'Los aminoácidos, que forman todas las proteínas de tu cuerpo, se llaman así porque tienen un grupo amino y un grupo ácido carboxílico en la misma molécula.',
      activity: {
        kind: 'identificar-grupo',
        prompt: '¿Qué grupo funcional tiene esta molécula?',
        successMessage:
          'El grupo amino -NH₂. Fijate que el nitrógeno tiene tres enlaces, no cuatro como el carbono.',
        moleculeId: 'metilamina',
        answer: 'amino',
        options: ['amino', 'hidroxilo', 'carboxilo'],
      },
      checkQuestion: {
        question: '¿Cuántos enlaces forma el nitrógeno en una amina?',
        options: ['3', '4', '2', '1'],
        correctIndex: 0,
        explanation:
          'Tres. Por eso en el grupo -NH₂ el nitrógeno se une a un carbono y a dos hidrógenos: uno más tres, no llega a cuatro como el carbono.',
      },
    },
    {
      id: 'cierre-todo-junto',
      title: 'Cierre: todo junto',
      explanation:
        'Ya tenés las herramientas para leer cualquier molécula orgánica sencilla: contás los carbonos, mirás qué tipo de enlaces hay entre ellos y buscás el grupo funcional. Con esas tres preguntas identificás la familia, y con la familia sabés cómo se comporta.',
      everydayExample:
        'En una ensalada hay ácido acético del vinagre, ésteres del aroma de las verduras y alcoholes del aliño. Todo lo que aprendiste está en un mismo plato.',
      moleculeIds: ['etanol', 'propanona', 'acido-etanoico', 'metilamina'],
      activity: {
        kind: 'clasificar',
        prompt: 'Última prueba: ubicá cada molécula en su familia.',
        successMessage:
          'Cuatro familias distintas identificadas sólo mirando el grupo funcional. Ese es el método completo.',
        items: [
          { moleculeId: 'etanol', family: 'alcohol' },
          { moleculeId: 'propanona', family: 'cetona' },
          { moleculeId: 'acido-etanoico', family: 'acido-carboxilico' },
          { moleculeId: 'metilamina', family: 'amina' },
        ],
        families: ['alcohol', 'cetona', 'acido-carboxilico', 'amina'],
      },
      checkQuestion: {
        question:
          'Ves una molécula con 3 carbonos, sólo enlaces simples y un -OH en la punta. ¿Qué es?',
        options: [
          'Un alcohol de 3 carbonos',
          'Un alcano de 3 carbonos',
          'Un ácido carboxílico',
          'Una cetona',
        ],
        correctIndex: 0,
        explanation:
          'El grupo -OH manda: es un alcohol. Alcano no puede ser porque los alcanos sólo tienen carbono e hidrógeno. Ácido carboxílico tampoco, porque le faltaría el C=O en el mismo carbono. Y cetona menos, porque no hay ningún C=O.',
      },
    },
  ],
};
