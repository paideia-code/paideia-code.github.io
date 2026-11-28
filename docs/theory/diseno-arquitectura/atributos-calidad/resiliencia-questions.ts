import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = 'design-resilience';
const reliabilitySource = 'https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles';
const retrySource = 'https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/';
const isolationSource = 'https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead';
const circuitSource = 'https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker';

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
  question(1, 'Conservar un servicio aceptable', 'básico', '¿Qué comportamiento muestra resiliencia cuando falla el servicio opcional de recomendaciones?', [
    ['Conservar la búsqueda acordada sin recomendaciones y preparar la recuperación del bloque.', 'Limita el impacto y ofrece una función reducida aceptada por el producto.'],
    ['Esperar sin límite para que todas las funciones aparezcan juntas.', 'Las esperas pueden consumir recursos e impedir utilizar la búsqueda que sí funciona.'],
    ['Mostrar que no hay cursos, aunque el catálogo devuelva resultados.', 'Eso comunica un resultado falso en lugar de una degradación útil.'],
  ], 'La resiliencia define qué servicio puede conservarse durante el fallo y cómo recuperarlo.', reliabilitySource),
  question(2, 'Conservar un servicio aceptable', 'básico', 'Se agota el timeout de la llamada a recomendaciones. ¿Qué sabemos?', [
    ['Quien hizo la llamada alcanzó su límite de espera; el trabajo remoto podría continuar.', 'La cancelación del procesamiento remoto no se deduce del timeout.'],
    ['El servicio remoto dejó de ejecutar automáticamente cualquier trabajo asociado.', 'Dejar de esperar no garantiza que se haya cancelado el trabajo remoto.'],
    ['El servicio remoto ya está reparado y puede recibir más tráfico.', 'El timeout no aporta evidencia de recuperación.'],
  ], 'El timeout acota la espera y exige decidir qué respuesta ofrecer al agotarse.', retrySource),
  question(3, 'Conservar un servicio aceptable', 'intermedio', 'Ya limitamos cada espera de recomendaciones, pero muchas llamadas simultáneas consumen los recursos del catálogo. ¿Qué control complementario corresponde?', [
    ['Limitar la concurrencia de recomendaciones y aislar sus recursos de los del catálogo.', 'Acota cuántas llamadas pueden consumir recursos a la vez.'],
    ['Aumentar el timeout para que cada llamada tenga más oportunidad de terminar.', 'Mantener los recursos ocupados más tiempo puede agravar el problema.'],
    ['Añadir reintentos a cada búsqueda sin cambiar el uso de recursos.', 'Puede aumentar la carga y las esperas sobre la misma dependencia.'],
  ], 'El límite de tiempo por llamada y el aislamiento de recursos resuelven aspectos diferentes del fallo.', isolationSource),
  question(4, 'Conservar un servicio aceptable', 'intermedio', 'Cien búsquedas llaman a recomendaciones. Cada llamada inicial y sus dos reintentos fallan. ¿Cuántas llamadas generan en total?', [
    ['300: una inicial y dos reintentos por búsqueda.', 'Cada búsqueda produce tres llamadas en esta alternativa.'],
    ['200: los dos reintentos por búsqueda.', 'También hay que contar las cien llamadas iniciales.'],
    ['100: los reintentos no cuentan como llamadas nuevas.', 'Cada reintento vuelve a consumir recursos de la dependencia.'],
  ], 'Los reintentos añaden trabajo y pueden empeorar una dependencia que ya está saturada.', retrySource),
  question(5, 'Recuperación y compromisos', 'intermedio', 'Los fallos de recomendaciones alcanzan el umbral configurado y el Circuit Breaker se abre. ¿Qué aporta?', [
    ['Bloquea temporalmente nuevas llamadas y después permite comprobar la recuperación de forma limitada.', 'Reduce insistencias durante el fallo, sin reparar el servicio remoto.'],
    ['Repara la base de datos del servicio de recomendaciones.', 'La reparación corresponde a los mecanismos y operadores de esa dependencia.'],
    ['Garantiza que la siguiente llamada remota será correcta.', 'Las pruebas de recuperación pueden fallar y mantener la protección.'],
  ], 'Circuit Breaker organiza la protección temporal y las pruebas de recuperación según su configuración.', circuitSource),
  question(6, 'Recuperación y compromisos', 'intermedio', 'Ana pierde la respuesta de una petición de inscripción. ¿Qué conserva la confiabilidad durante la recuperación?', [
    ['Tratar el resultado como desconocido y consultar o reintentar la misma intención sin duplicar la inscripción.', 'La inscripción pudo guardarse antes de perderse la respuesta.'],
    ['Afirmar que no se inscribió y crear una operación nueva.', 'El timeout no demuestra que la primera operación no haya ocurrido.'],
    ['Confirmar el cupo que mostraba la última búsqueda.', 'Un resultado de búsqueda anterior no demuestra que el cupo se haya reservado.'],
  ], 'Recuperar una operación con efectos requiere resolver la incertidumbre y controlar los duplicados.', retrySource),
  question(7, 'Recuperación y compromisos', 'avanzado', 'Una llamada de prueba a recomendaciones responde correctamente después del incidente. ¿Qué falta para considerar estable la recuperación?', [
    ['Reintroducir tráfico con límites y observar capacidad, errores y tiempos bajo la carga prevista.', 'Una prueba correcta no demuestra que la dependencia soporte toda la demanda.'],
    ['Retirar los límites de concurrencia porque el servicio respondió una vez.', 'Los límites siguen siendo relevantes durante la vuelta del tráfico.'],
    ['Lanzar inmediatamente todos los reintentos pendientes para recuperar el tiempo perdido.', 'La ráfaga puede volver a saturar la dependencia.'],
  ], 'La recuperación debe comprobarse al volver a atender trabajo y conservar las protecciones necesarias.', circuitSource),
  question(8, 'Recuperación y compromisos', 'avanzado', 'Mostrar la búsqueda sin recomendaciones conserva el servicio acordado, pero exige controles y reduce la personalización. ¿Qué compromiso aparece?', [
    ['Favorecemos resiliencia y disponibilidad, con costes de mantenibilidad y una posible pérdida de usabilidad.', 'La función reducida y sus mecanismos tienen beneficios y costes que observar.'],
    ['La disponibilidad conservada demuestra que el servicio de recomendaciones ya está recuperado.', 'La alternativa puede seguir activa mientras persiste el incidente.'],
    ['La misma degradación permite confirmar inscripciones sin verificar cupos ni permisos.', 'Esas comprobaciones protegen garantías que no pueden omitirse para seguir respondiendo.'],
  ], 'Una degradación aceptada conserva lo esencial sin eliminar las garantías del negocio ni el coste de operar la protección.', reliabilitySource),
];

export const resilienceBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: 'Resiliencia',
  questions,
  presets: [
    {
      id: 'comprender',
      title: '1 · Conservar un servicio aceptable',
      description: 'Distingue degradación, esperas, aislamiento y carga adicional.',
      questionIds: questions.slice(0, 4).map(item => item.id),
    },
    {
      id: 'decidir',
      title: '2 · Recuperación y compromisos',
      description: 'Evalúa la vuelta del servicio y las garantías que deben conservarse.',
      questionIds: questions.slice(4, 8).map(item => item.id),
    },
    {
      id: 'integrador',
      title: '3 · Repaso integrador',
      description: 'Reutiliza preguntas anteriores para conectar las ideas.',
      questionIds: [2, 3, 6, 7].map(number => `${contentId}-${number}`),
    },
  ],
};
