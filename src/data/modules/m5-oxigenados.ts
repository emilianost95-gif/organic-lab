import type { LearningModule } from '@/types/learning';

export const M5_OXIGENADOS: LearningModule = {
  id: 'oxigenados',
  order: 5,
  title: 'Grupos con oxígeno',
  subtitle: 'Cuando entra el oxígeno, cambia todo',
  objective:
    'Reconocer alcoholes, aldehídos, cetonas, ácidos carboxílicos, éteres y ésteres por su grupo funcional.',
  color: '#fbbf24',
  capsules: [
    {
      id: 'alcoholes',
      title: 'Alcoholes',
      explanation:
        'Un alcohol es una molécula que tiene el grupo hidroxilo (-OH) unido a un carbono. Ese grupo es el que le da todas sus propiedades: hace que el alcohol se mezcle bien con el agua y que hierva a temperatura más alta que el hidrocarburo del mismo tamaño. Sus nombres terminan en -ol.',
      everydayExample:
        'El etanol está en los geles desinfectantes y es el que se forma cuando fermentan las uvas o la cebada.',
      generalFormula: 'R-OH',
      moleculeIds: ['metanol', 'etanol'],
      didYouKnow:
        'El metanol y el etanol se parecen muchísimo: se diferencian en un solo carbono. Pero el etanol se usa en desinfectantes y el metanol es tóxico. Un carbono de diferencia cambia todo.',
      activity: {
        kind: 'identificar-grupo',
        prompt: '¿Qué grupo funcional tiene esta molécula?',
        successMessage:
          'El -OH es el grupo hidroxilo. Está resaltado en la estructura: un oxígeno unido a un carbono y a un hidrógeno.',
        moleculeId: 'etanol',
        answer: 'hidroxilo',
        options: ['hidroxilo', 'carbonilo-terminal', 'carboxilo'],
      },
      checkQuestion: {
        question: '¿Qué tiene que tener una molécula para ser un alcohol?',
        options: [
          'El grupo -OH unido a un carbono',
          'Cualquier átomo de oxígeno',
          'Un enlace doble',
          'Más de dos carbonos',
        ],
        correctIndex: 0,
        explanation:
          'Tiene que ser el grupo -OH unido a un carbono. Con tener oxígeno no alcanza: la acetona y el vinagre también tienen oxígeno y no son alcoholes.',
      },
    },
    {
      id: 'aldehidos',
      title: 'Aldehídos',
      explanation:
        'Un aldehído tiene un grupo carbonilo (C=O) en un carbono del extremo de la cadena. Ese carbono del extremo siempre lleva además un hidrógeno, y por eso el grupo se escribe -CHO. Sus nombres terminan en -al.',
      everydayExample:
        'El metanal disuelto en agua se usa para conservar muestras biológicas. Otros aldehídos dan el aroma de la vainilla y de la canela.',
      generalFormula: 'R-CHO',
      moleculeIds: ['metanal'],
      activity: {
        kind: 'identificar-grupo',
        prompt: '¿Qué grupo funcional está resaltado en esta molécula?',
        successMessage:
          'Es el carbonilo en el extremo: el oxígeno unido al carbono con un enlace doble, en la punta de la cadena.',
        moleculeId: 'metanal',
        answer: 'carbonilo-terminal',
        options: ['carbonilo-terminal', 'hidroxilo', 'eter'],
      },
      checkQuestion: {
        question: '¿Dónde está el grupo carbonilo en un aldehído?',
        options: [
          'En un carbono del extremo de la cadena',
          'En un carbono del medio de la cadena',
          'Entre dos carbonos, como puente',
          'En cualquier lugar, da lo mismo',
        ],
        correctIndex: 0,
        explanation:
          'En el extremo. Si el mismo grupo C=O estuviera en un carbono del medio, la molécula sería una cetona, no un aldehído. La posición es lo único que las separa.',
      },
    },
    {
      id: 'cetonas',
      title: 'Cetonas',
      explanation:
        'Una cetona tiene el mismo grupo carbonilo (C=O) que el aldehído, pero en un carbono del medio de la cadena, con carbonos a los dos lados. Por eso la cetona más simple tiene que tener al menos tres carbonos. Sus nombres terminan en -ona.',
      everydayExample:
        'La propanona, más conocida como acetona, es el componente principal del quitaesmalte. Disuelve muy bien esmaltes y pinturas.',
      generalFormula: 'R-CO-R′',
      moleculeIds: ['propanona', 'metanal'],
      activity: {
        kind: 'clasificar',
        prompt: 'Las dos tienen un grupo C=O. Clasificalas según dónde está ese grupo.',
        successMessage:
          'Mismo grupo funcional, distinta posición, distinta familia. En el metanal el C=O está en la punta; en la propanona, en el carbono del medio.',
        items: [
          { moleculeId: 'metanal', family: 'aldehido' },
          { moleculeId: 'propanona', family: 'cetona' },
        ],
        families: ['aldehido', 'cetona'],
      },
      checkQuestion: {
        question: '¿Por qué no puede existir una cetona de dos carbonos?',
        options: [
          'Porque el carbono con el C=O necesita un carbono a cada lado',
          'Porque las cetonas siempre tienen cuatro carbonos',
          'Porque el oxígeno no se une a cadenas cortas',
          'Sí puede existir',
        ],
        correctIndex: 0,
        explanation:
          'La cetona necesita el C=O en un carbono del medio, o sea con carbonos a ambos lados. Con dos carbonos no hay "medio": cualquiera de los dos es extremo, y eso sería un aldehído.',
      },
    },
    {
      id: 'acidos-carboxilicos',
      title: 'Ácidos carboxílicos',
      explanation:
        'Un ácido carboxílico tiene el grupo carboxilo (-COOH): un mismo carbono con un oxígeno con enlace doble y un grupo -OH. Es el grupo que da el sabor ácido y el olor picante. Sus nombres empiezan con "ácido" y terminan en -oico.',
      everydayExample:
        'El vinagre es ácido etanoico disuelto en agua. El ácido metanoico es el que inyectan las hormigas cuando pican.',
      generalFormula: 'R-COOH',
      moleculeIds: ['acido-etanoico', 'acido-metanoico'],
      didYouKnow:
        'El nombre "fórmico" del ácido metanoico viene de formica, que en latín significa hormiga: se descubrió destilando hormigas en el siglo XVII.',
      activity: {
        kind: 'identificar-grupo',
        prompt: '¿Qué grupo funcional tiene el vinagre?',
        successMessage:
          'El carboxilo -COOH. Fijate que junta dos cosas en el mismo carbono: un oxígeno con doble enlace y un -OH.',
        moleculeId: 'acido-etanoico',
        answer: 'carboxilo',
        options: ['carboxilo', 'hidroxilo', 'carbonilo-interno'],
      },
      checkQuestion: {
        question: 'El grupo carboxilo (-COOH) combina dos cosas en el mismo carbono. ¿Cuáles?',
        options: [
          'Un oxígeno con enlace doble y un grupo -OH',
          'Dos grupos -OH',
          'Dos oxígenos con enlace doble',
          'Un oxígeno y un nitrógeno',
        ],
        correctIndex: 0,
        explanation:
          'Un C=O y un -OH sobre el mismo carbono. Esa combinación es la que hace que el hidrógeno del -OH se suelte fácil, y eso es lo que le da el carácter ácido.',
      },
    },
    {
      id: 'eteres',
      title: 'Éteres',
      explanation:
        'Un éter tiene un oxígeno haciendo de puente entre dos carbonos: C-O-C. El oxígeno no está en la punta ni con hidrógeno, está en el medio uniendo dos partes de la molécula. Son poco reactivos, y por eso se usan mucho como disolventes.',
      everydayExample:
        'El dimetiléter se usa como propelente en aerosoles. Otros éteres se usan para disolver grasas y aceites en la industria.',
      generalFormula: 'R-O-R′',
      moleculeIds: ['dimetileter', 'etanol'],
      didYouKnow:
        'El dimetiléter y el etanol tienen exactamente la misma fórmula: C₂H₆O. Son isómeros, pero uno es un gas y el otro un líquido, sólo porque el oxígeno está en distinto lugar.',
      activity: {
        kind: 'explorar-molecula',
        prompt: 'Hacé clic en el oxígeno que hace de puente entre los dos carbonos.',
        successMessage:
          'Ahí está: el oxígeno en el medio, unido a un carbono de cada lado y sin ningún hidrógeno propio. Eso es un éter.',
        moleculeId: 'dimetileter',
        targets: [{ atomId: 'a1', hint: 'Está justo en el centro de la molécula.' }],
      },
      checkQuestion: {
        question: 'El etanol y el dimetiléter son los dos C₂H₆O. ¿Por qué son sustancias distintas?',
        options: [
          'Porque en uno el oxígeno está en la punta con un H y en el otro hace de puente entre carbonos',
          'Porque tienen distinta cantidad de carbonos',
          'Porque uno tiene un enlace doble',
          'Porque uno es orgánico y el otro no',
        ],
        correctIndex: 0,
        explanation:
          'Son isómeros: mismos átomos, distinto armado. En el etanol el oxígeno está al final con un hidrógeno (-OH, alcohol); en el dimetiléter está en el medio uniendo dos carbonos (éter).',
      },
    },
    {
      id: 'esteres',
      title: 'Ésteres',
      explanation:
        'Un éster se forma cuando un ácido carboxílico reacciona con un alcohol. Le queda un grupo -COO- en el medio de la molécula: un carbono con un oxígeno doble y otro oxígeno que sigue la cadena. Son los responsables de casi todos los aromas frutales.',
      everydayExample:
        'El olor a plátano, a manzana y a frutilla de los caramelos y las bebidas viene de ésteres. El acetato de etilo está en el aroma de la manzana.',
      generalFormula: 'R-COO-R′',
      moleculeIds: ['acetato-de-etilo', 'acido-etanoico'],
      activity: {
        kind: 'identificar-grupo',
        prompt: '¿Qué grupo funcional tiene esta molécula que huele a manzana?',
        successMessage:
          'El grupo éster -COO-. Se parece al carboxilo, pero en vez de terminar en -OH, el segundo oxígeno sigue hacia otra cadena de carbonos.',
        moleculeId: 'acetato-de-etilo',
        answer: 'ester',
        options: ['ester', 'carboxilo', 'eter'],
      },
      checkQuestion: {
        question: '¿En qué se diferencia un éster de un ácido carboxílico?',
        options: [
          'En el éster el segundo oxígeno sigue hacia otra cadena en vez de tener un hidrógeno',
          'El éster no tiene oxígeno',
          'El éster tiene un enlace triple',
          'El éster tiene nitrógeno',
        ],
        correctIndex: 0,
        explanation:
          'Los dos tienen el C=O y un segundo oxígeno. En el ácido ese oxígeno lleva un hidrógeno (-COOH); en el éster, en cambio, continúa hacia otra cadena de carbonos (-COO-R).',
      },
    },
  ],
};
