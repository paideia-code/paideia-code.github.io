import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-performance";
const source0 = "https://sre.google/sre-book/monitoring-distributed-systems/";
const source1 = "https://sre.google/sre-book/service-level-objectives/";
const source2 = "https://learn.microsoft.com/en-us/azure/well-architected/performance-efficiency/performance-test";
const source3 = "https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside";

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
    id: contentId + '-' + number,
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
  question(
    1,
    "Comprender el atributo",
    "básico",
    "¿Qué describe el rendimiento del catálogo?",
    [
      ["Tiempos, trabajo completado y recursos bajo una carga definida.", "Relaciona resultados y condiciones."],
      ["Solo una consulta aislada.", "No describe la carga relevante."],
      ["Solo el número de instancias.", "Los recursos no demuestran su resultado."],
    ],
    "La evaluación necesita operación, carga y criterios.",
    source0,
  ),
  question(
    2,
    "Comprender el atributo",
    "básico",
    "En un minuto terminan 5 988 peticiones correctas y 12 fallidas. ¿Cuál es el throughput correcto?",
    [
      ["99,8 por segundo.", "5 988 dividido entre 60 segundos."],
      ["100 por segundo.", "Incluye también las fallidas."],
      ["0,2 por segundo.", "Describe las fallidas, no las correctas."],
    ],
    "Hay que declarar qué resultados se cuentan.",
    source0,
  ),
  question(
    3,
    "Comprender el atributo",
    "intermedio",
    "95 consultas tardan 100 ms y 5 tardan 2 000 ms. La media es 195 ms. ¿Qué concluimos?",
    [
      ["La media oculta cinco consultas mucho más lentas.", "La distribución muestra esa parte de la experiencia."],
      ["Todas tardan menos de 200 ms.", "La media no limita cada duración."],
      ["El máximo es 195 ms.", "El máximo observado es 2 000 ms."],
    ],
    "Un agregado no sustituye la distribución.",
    source1,
  ),
  question(
    4,
    "Aplicar y decidir",
    "intermedio",
    "Una consulta tarda 900 ms: 40 locales y 860 esperando la base. ¿Por dónde investigar?",
    [
      ["Por la consulta y las esperas de la base.", "Ahí se concentra el tiempo, aunque falta identificar la causa."],
      ["Por duplicar instancias sin observar la dependencia.", "No elimina esa espera por sí solo."],
      ["Por reducir los 40 ms y asumir que se resolvió todo.", "Queda casi todo el tiempo sin explicar."],
    ],
    "La evidencia orienta una hipótesis comprobable.",
    source2,
  ),
  question(
    5,
    "Aplicar y decidir",
    "avanzado",
    "Una versión fue más rápida con menos carga y caché llena. ¿Qué podemos afirmar?",
    [
      ["La comparación no permite atribuir la mejora solo a la versión.", "Cambiaron condiciones relevantes."],
      ["Será más rápida bajo cualquier carga.", "El escenario no demuestra esa generalización."],
      ["La caché no importa si el resultado es correcto.", "Puede cambiar el trabajo y sus tiempos."],
    ],
    "Comparamos condiciones equivalentes y registramos diferencias.",
    source2,
  ),
  question(
    6,
    "Aplicar y decidir",
    "avanzado",
    "Una caché reduce lecturas y retrasa ediciones. ¿Qué compromiso aparece?",
    [
      ["Rendimiento frente a frescura y trabajo de mantenimiento.", "Hay que acordar retrasos y actualización."],
      ["La rapidez elimina el riesgo de información incorrecta.", "La copia puede estar desactualizada."],
      ["Podemos confirmar inscripciones desde esa copia.", "La reserva necesita verificar los cupos reales."],
    ],
    "Optimizar no elimina las garantías de cada operación.",
    source3,
  ),
];

export const performanceBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Rendimiento",
  questions,
  presets: [
    {
      id: "comprender",
      title: "1 · Comprender el atributo",
      description: "Reconoce el concepto y sus criterios.",
      questionIds: questions.slice(0, 3).map(item => item.id),
    },
    {
      id: "decidir",
      title: "2 · Aplicar y decidir",
      description: "Evalúa situaciones y compromisos.",
      questionIds: questions.slice(3, 6).map(item => item.id),
    },
    {
      id: "integrador",
      title: "3 · Repaso integrador",
      description: "Reutiliza preguntas anteriores para conectar ideas.",
      questionIds: [2, 4, 6].map(number => contentId + '-' + number),
    },
  ],
};
