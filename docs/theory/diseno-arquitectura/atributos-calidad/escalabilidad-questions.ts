import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = 'design-scalability';
const scalingSource = 'https://learn.microsoft.com/en-us/azure/well-architected/performance-efficiency/scale-partition';
const distributionSource = 'https://learn.microsoft.com/en-us/azure/architecture/guide/design-principles/scale-out';
const queueSource = 'https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling';

function question(
  number: number,
  topic: string,
  level: Level,
  prompt: string,
  answers: [string, string][],
  explanation: string,
  source: string,
): Question {
  return {
    id: `${contentId}-${number}`,
    revision: 1,
    contentId,
    topic,
    level,
    skill: level === 'básico' ? 'concepto' : level === 'intermedio' ? 'aplicación' : 'análisis',
    prompt,
    options: answers.map(([text, detail], index) => ({id: String(index), text, explanation: detail})),
    correctIds: ['0'],
    explanation,
    source,
  };
}

const questions: Question[] = [
  question(1, 'Carga y capacidad', 'básico', '¿Qué evidencia ayuda a evaluar la escalabilidad de la consulta de fichas?', [
    ['Cómo cambian las peticiones completadas, los tiempos y los errores al aumentar la carga y los recursos.', 'Relaciona crecimiento, recursos y objetivos de servicio.'],
    ['Solo la rapidez de una petición cuando no hay otras visitas.', 'Describe una condición de rendimiento, pero no el crecimiento de capacidad.'],
    ['Solo el número total de cuentas registradas en la plataforma.', 'Las cuentas no indican qué operaciones se realizan ni a qué ritmo.'],
  ], 'La escalabilidad se estudia comparando escenarios de carga y recursos con criterios de servicio.', scalingSource),
  question(2, 'Carga y capacidad', 'básico', 'Pasamos de una instancia a dos equivalentes y repartimos las peticiones. ¿Qué estrategia aplicamos?', [
    ['Escalado horizontal.', 'Aumentamos el número de instancias que pueden atender trabajo.'],
    ['Escalado vertical.', 'Sería aumentar los recursos de una instancia, por ejemplo su memoria.'],
    ['Particionamiento de los datos.', 'En este caso la base sigue compartida y no dividimos sus datos.'],
  ], 'Añadir instancias y ampliar una instancia son estrategias diferentes.', scalingSource),
  question(3, 'Carga y capacidad', 'intermedio', 'Cada instancia procesa hasta 60 peticiones/s y la base compartida admite 150 consultas/s. Cada petición hace una consulta. Con tres instancias y sin otros límites, ¿cuál es el techo conjunto?', [
    ['150 peticiones/s.', 'La aplicación podría procesar 180, pero todas las peticiones necesitan la base limitada a 150.'],
    ['180 peticiones/s.', 'Ese es el techo de las instancias aisladas, sin considerar la base.'],
    ['450 peticiones/s.', 'Las instancias no reciben cada una una base independiente de 150 consultas/s.'],
  ], 'El límite compartido restringe la capacidad aunque aumente la capacidad de la aplicación.', distributionSource),
  question(4, 'Carga y capacidad', 'intermedio', 'Dos instancias dan un techo teórico de 120 peticiones/s y recibimos 100. ¿Qué falta para afirmar que cumplimos el escenario?', [
    ['Medir tiempos, fallos y corrección con una carga representativa y sostenida.', 'Estar por debajo del techo no demuestra el objetivo de respuesta ni el porcentaje de errores.'],
    ['Nada: 100 es menor que 120 y eso demuestra que el 95 % responde en un segundo.', 'El modelo de capacidad no calcula latencia.'],
    ['Comprobar solo que las dos instancias están encendidas.', 'Un proceso encendido no demuestra el resultado que observa el usuario.'],
  ], 'Una capacidad teórica orienta el análisis, pero necesita evidencia del servicio real.', scalingSource),
  question(5, 'Distribución y compromisos', 'intermedio', 'Ana pasa de la instancia A a la B y su sesión solo existe en la memoria de A. ¿Qué dificultad aparece?', [
    ['B no puede reconocerla de la misma forma sin un mecanismo de sesión que ambas puedan verificar.', 'La dependencia de una memoria local limita el reparto libre de peticiones.'],
    ['B debe omitir los permisos para compensar la falta de sesión.', 'Aumentar capacidad no autoriza a saltarse las comprobaciones de seguridad.'],
    ['Añadir CPU a B hace que pueda leer automáticamente la memoria de A.', 'Más recursos de cómputo no comparten el estado de sesión por sí solos.'],
  ], 'Stateless evita depender de una memoria local entre peticiones; el estado del sistema sigue existiendo.', distributionSource),
  question(6, 'Distribución y compromisos', 'intermedio', 'Llegan 100 avisos por minuto y el proceso de correo completa 60. Si ese ritmo se mantiene, no hay reintentos y todos los avisos se aceptan, ¿qué pasa con la cola?', [
    ['Crece en 40 avisos por minuto.', 'La entrada sostenida supera la salida.'],
    ['Se mantiene estable porque la cola absorbe cualquier diferencia de ritmo.', 'La cola almacena la diferencia; no aumenta por sí sola el ritmo de envío.'],
    ['Disminuye en 60 avisos por minuto.', 'Eso ignora los 100 avisos nuevos que llegan durante cada minuto.'],
  ], 'Una cola puede absorber un pico temporal, pero no elimina un déficit sostenido de capacidad.', queueSource),
  question(7, 'Distribución y compromisos', 'avanzado', 'Cuatro instancias ofrecen 240 peticiones/s por su cuenta, pero la base sigue limitada a 150. La demanda es 200. ¿Qué conviene decidir a continuación?', [
    ['Estudiar la base y el trabajo de cada consulta antes de elegir una ampliación o reorganización.', 'La nueva estrategia debe resolver el límite que realmente impide completar la demanda.'],
    ['Añadir una quinta instancia de aplicación y dar por cubierta la demanda.', 'La misma base sigue limitando el conjunto a 150 en este modelo.'],
    ['Ampliar solo la memoria de las instancias sin observar el uso de recursos.', 'No hemos identificado esa memoria como el límite del conjunto.'],
  ], 'El beneficio de ampliar un componente depende de si resuelve el cuello de botella actual.', distributionSource),
  question(8, 'Distribución y compromisos', 'avanzado', 'La plataforma añade instancias que aceptan inscripciones. ¿Qué condición debe conservar el diseño?', [
    ['Todas respetan los cupos y permisos compartidos, aunque la coordinación tenga un coste.', 'Distribuir trabajo exige conservar las garantías de confiabilidad y seguridad.'],
    ['Cada instancia administra su propia copia independiente del último cupo.', 'Dos instancias podrían confirmar dos inscripciones para un único cupo real.'],
    ['La base deja de ser un límite porque aumentó el número de instancias.', 'La carga de una dependencia compartida también puede aumentar.'],
  ], 'La escalabilidad no sustituye las reglas del negocio; la distribución introduce responsabilidades que mantener.', distributionSource),
];

export const scalabilityBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: 'Escalabilidad',
  questions,
  presets: [
    {
      id: 'comprender',
      title: '1 · Carga y capacidad',
      description: 'Relaciona recursos, límites y objetivos de servicio.',
      questionIds: questions.slice(0, 4).map(item => item.id),
    },
    {
      id: 'decidir',
      title: '2 · Distribución y compromisos',
      description: 'Evalúa estado compartido, colas y cuellos de botella.',
      questionIds: questions.slice(4, 8).map(item => item.id),
    },
    {
      id: 'integrador',
      title: '3 · Repaso integrador',
      description: 'Reutiliza preguntas anteriores para conectar las ideas.',
      questionIds: [3, 4, 6, 7].map(number => `${contentId}-${number}`),
    },
  ],
};
