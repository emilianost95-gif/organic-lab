import type { ModuleId } from '@/types/learning';

/**
 * Material para el Modo Profesor.
 *
 * No contiene ningún dato de estudiantes: son sugerencias de uso en clase y la
 * descripción de lo que la aplicación ofrece.
 */

export interface TeachingTip {
  moduleId: ModuleId;
  /** Cómo aprovechar el módulo en clase. */
  suggestion: string;
  /** Error frecuente que conviene anticipar. */
  commonMistake: string;
}

export const TEACHING_TIPS: TeachingTip[] = [
  {
    moduleId: 'fundamentos',
    suggestion:
      'Empezar mostrando el laboratorio en pantalla y preguntando qué tienen en común todas las moléculas antes de dar la definición.',
    commonMistake:
      'Creer que "orgánico" significa "que viene de un ser vivo". El plástico es orgánico y se fabrica.',
  },
  {
    moduleId: 'enlaces',
    suggestion:
      'Comparar etano, eteno y etino en el laboratorio, uno al lado del otro: se ve de inmediato cómo bajan los hidrógenos.',
    commonMistake:
      'Pensar que el enlace doble agrega hidrógenos. Ocupa lugares, así que en realidad los quita.',
  },
  {
    moduleId: 'cadenas',
    suggestion:
      'Usar el modelo 3D del ciclohexano para mostrar que un anillo no es plano, aunque se dibuje como un hexágono.',
    commonMistake:
      'Contar los hidrógenos como parte de la cadena. La cadena son sólo los carbonos.',
  },
  {
    moduleId: 'hidrocarburos',
    suggestion:
      'Pedir que calculen con la fórmula general y después lo comprueben armando la molécula en el constructor.',
    commonMistake:
      'Aplicar CnH2n+2 a un compuesto que tiene oxígeno. La fórmula general vale sólo para hidrocarburos.',
  },
  {
    moduleId: 'oxigenados',
    suggestion:
      'Trabajar con la tabla de grupos funcionales abierta y pedir que identifiquen el grupo antes de leer el nombre.',
    commonMistake:
      'Confundir aldehído con cetona. Es el mismo grupo C=O: lo único que cambia es la posición.',
  },
  {
    moduleId: 'nitrogenados',
    suggestion:
      'Cerrar con el Desafío Orgánico en modo avanzado, proyectado, resolviéndolo entre todo el curso.',
    commonMistake:
      'Darle cuatro enlaces al nitrógeno. Forma tres, y por eso el grupo amino es -NH2.',
  },
];

/** Qué evalúa cada actividad, para justificar la app como recurso pedagógico. */
export const ACTIVITY_PURPOSE: { kind: string; label: string; purpose: string }[] = [
  {
    kind: 'contar-carbonos',
    label: 'Contar carbonos',
    purpose: 'Lectura de la estructura y distinción entre carbonos e hidrógenos.',
  },
  {
    kind: 'identificar-grupo',
    label: 'Identificar el grupo funcional',
    purpose: 'Reconocimiento visual del grupo que define la familia.',
  },
  {
    kind: 'clasificar',
    label: 'Clasificar por familia',
    purpose: 'Aplicación del criterio de clasificación a casos nuevos.',
  },
  {
    kind: 'explorar-molecula',
    label: 'Explorar la molécula',
    purpose: 'Ubicación de átomos concretos dentro de una estructura.',
  },
  {
    kind: 'ordenar',
    label: 'Ordenar',
    purpose: 'Comparación entre moléculas de una misma serie.',
  },
];

export const PROJECT_SUMMARY = {
  subject: 'Ciencias Naturales / Química Orgánica',
  level: '1º y 2º medio',
  objective:
    'Utilizar tecnología para facilitar el aprendizaje de conceptos de química orgánica mediante visualización, interacción y evaluación.',
  offline: 'Funciona sin conexión a internet una vez cargada.',
  privacy:
    'No solicita ni almacena datos personales. El progreso se guarda únicamente en el navegador del dispositivo.',
};
