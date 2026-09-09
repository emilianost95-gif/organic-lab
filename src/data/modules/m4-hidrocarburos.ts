import type { LearningModule } from '@/types/learning';

export const M4_HIDROCARBUROS: LearningModule = {
  id: 'hidrocarburos',
  order: 4,
  title: 'Hidrocarburos',
  subtitle: 'Sólo carbono e hidrógeno',
  objective:
    'Distinguir alcanos, alquenos y alquinos por su tipo de enlace y aplicar su fórmula general.',
  color: '#38bdf8',
  capsules: [
    {
      id: 'que-es-un-hidrocarburo',
      title: 'Qué es un hidrocarburo',
      explanation:
        'Un hidrocarburo es la molécula orgánica más simple que existe: sólo tiene carbono e hidrógeno, nada más. Son la base de todos los combustibles y el punto de partida para fabricar plásticos, telas sintéticas y medicamentos.',
      everydayExample:
        'La bencina, el gas de la cocina, el kerosene y el aceite del motor son todos mezclas de hidrocarburos con cadenas de distinto largo.',
      moleculeIds: ['metano', 'propano', 'eteno', 'etino'],
      activity: {
        kind: 'explorar-molecula',
        prompt: 'Hacé clic en el carbono que está en el medio de la cadena.',
        successMessage:
          'Ese carbono está unido a dos carbonos y a dos hidrógenos: cuatro enlaces, como siempre. Y en toda la molécula no hay más que carbono e hidrógeno: por eso es un hidrocarburo.',
        moleculeId: 'propano',
        targets: [{ atomId: 'a1', hint: 'Es el que tiene un carbono a cada lado.' }],
      },
      checkQuestion: {
        question: '¿Qué elementos tiene un hidrocarburo?',
        options: [
          'Sólo carbono e hidrógeno',
          'Carbono, hidrógeno y oxígeno',
          'Carbono y oxígeno',
          'Cualquier elemento, mientras tenga carbono',
        ],
        correctIndex: 0,
        explanation:
          'Sólo carbono e hidrógeno. Si aparece un oxígeno o un nitrógeno ya deja de ser un hidrocarburo y pasa a otra familia, como los alcoholes o las aminas.',
      },
    },
    {
      id: 'alcanos',
      title: 'Alcanos',
      explanation:
        'Los alcanos son los hidrocarburos que tienen sólo enlaces simples entre sus carbonos. Se dice que están "saturados" porque no les cabe ni un hidrógeno más: todos los lugares están ocupados. Sus nombres terminan en -ano.',
      everydayExample:
        'El gas de la cocina es una mezcla de alcanos: metano, propano y butano. Todos arden bien y por eso se usan como combustible.',
      generalFormula: 'CₙH₂ₙ₊₂',
      moleculeIds: ['metano', 'etano', 'propano', 'butano'],
      didYouKnow:
        'La fórmula general te deja calcular cualquier alcano sin dibujarlo: si tiene 5 carbonos, entonces son 2×5+2 = 12 hidrógenos. El pentano es C₅H₁₂.',
      activity: {
        kind: 'contar-carbonos',
        prompt:
          '¿Cuántos carbonos tiene este alcano? Después comprobá la fórmula general: deberían ser 2n+2 hidrógenos.',
        successMessage:
          'Cuatro carbonos, entonces 2×4+2 = 10 hidrógenos. Y efectivamente el butano es C₄H₁₀.',
        moleculeId: 'butano',
        answer: 4,
      },
      checkQuestion: {
        question: 'Según la fórmula general CₙH₂ₙ₊₂, ¿cuántos hidrógenos tiene un alcano de 3 carbonos?',
        options: ['8', '6', '3', '9'],
        correctIndex: 0,
        explanation:
          'Reemplazás n por 3: 2×3+2 = 8. Es el propano, C₃H₈. La fórmula general sirve justamente para no tener que dibujar la molécula cada vez.',
      },
    },
    {
      id: 'alquenos',
      title: 'Alquenos',
      explanation:
        'Los alquenos son hidrocarburos que tienen al menos un enlace doble entre carbonos. Se dice que están "insaturados" porque les faltan hidrógenos comparados con el alcano del mismo tamaño. Sus nombres terminan en -eno.',
      everydayExample:
        'El eteno es el gas que largan las frutas al madurar. En la industria, millones de moléculas de eteno se unen entre sí para formar polietileno: el plástico de las bolsas.',
      generalFormula: 'CₙH₂ₙ',
      moleculeIds: ['eteno', 'etano'],
      activity: {
        kind: 'clasificar',
        prompt: 'Clasificá cada molécula según tenga sólo enlaces simples o un enlace doble.',
        successMessage:
          'La única diferencia entre los dos es el enlace doble, y sin embargo se comportan distinto: el etano se usa como combustible y el eteno como materia prima de plásticos.',
        items: [
          { moleculeId: 'etano', family: 'alcano' },
          { moleculeId: 'eteno', family: 'alqueno' },
        ],
        families: ['alcano', 'alqueno'],
      },
      checkQuestion: {
        question: '¿Qué distingue a un alqueno de un alcano?',
        options: [
          'El alqueno tiene al menos un enlace doble entre carbonos',
          'El alqueno tiene más hidrógenos',
          'El alqueno tiene oxígeno',
          'El alqueno tiene la cadena ramificada',
        ],
        correctIndex: 0,
        explanation:
          'El enlace doble es la marca del alqueno. Además tiene MENOS hidrógenos que el alcano del mismo tamaño, no más: el enlace doble ocupa lugares que si no irían a hidrógenos.',
      },
    },
    {
      id: 'alquinos',
      title: 'Alquinos',
      explanation:
        'Los alquinos tienen al menos un enlace triple entre carbonos. Son los hidrocarburos con menos hidrógenos de todos, porque el enlace triple ocupa tres lugares de cada carbono. Sus nombres terminan en -ino.',
      everydayExample:
        'El etino o acetileno se usa en los sopletes de soldadura: mezclado con oxígeno da una llama que supera los 3000 °C y corta el acero.',
      generalFormula: 'CₙH₂ₙ₋₂',
      moleculeIds: ['etino', 'eteno', 'etano'],
      activity: {
        kind: 'clasificar',
        prompt: 'Clasificá estas tres moléculas de dos carbonos según su tipo de enlace.',
        successMessage:
          'Tres familias distintas con los mismos dos carbonos. Lo único que cambia es cuántos enlaces comparten entre sí.',
        items: [
          { moleculeId: 'etano', family: 'alcano' },
          { moleculeId: 'eteno', family: 'alqueno' },
          { moleculeId: 'etino', family: 'alquino' },
        ],
        families: ['alcano', 'alqueno', 'alquino'],
      },
      checkQuestion: {
        question: 'Un hidrocarburo tiene la fórmula C₃H₄. ¿A qué familia pertenece?',
        options: ['Alquino', 'Alcano', 'Alqueno', 'Alcohol'],
        correctIndex: 0,
        explanation:
          'Probás las fórmulas generales con n = 3: alcano sería 2×3+2 = 8 hidrógenos, alqueno 2×3 = 6, alquino 2×3-2 = 4. Coincide con el alquino. Alcohol no puede ser porque no tiene oxígeno.',
      },
    },
  ],
};
