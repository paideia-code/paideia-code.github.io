import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-purposeful-instrumentation";
const source = "https://sre.google/sre-book/monitoring-distributed-systems/";

function question(
  number: number,
  level: Level,
  prompt: string,
  answers: [string, string][],
  explanation: string,
): Question {
  return {
    id: contentId + '-' + number,
    revision: 1,
    contentId,
    topic: number <= 2 ? 'Comprender el principio' : 'Aplicar y decidir',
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
    "básico",
    "¿Qué da propósito a una señal?",
    [
      ["La pregunta o decisión que ayuda a resolver.", "Relaciona dato y utilidad operativa."],
      ["Solo que pueda dibujarse en un panel.", "La visualización no define su interpretación."],
      ["Que registre cada detalle disponible.", "Puede añadir coste y exposición sin contexto."],
    ],
    "La instrumentación se justifica por una necesidad de comprensión.",
  ),
  question(
    2,
    "intermedio",
    "¿Qué detecta búsquedas exitosas pero sin recomendaciones?",
    [
      ["La activación de la alternativa y su contexto.", "Representa la degradación del recorrido."],
      ["Solo procesos encendidos.", "No describe ese comportamiento."],
      ["Solo total de respuestas exitosas.", "Puede permanecer estable mientras falta la función."],
    ],
    "La señal debe reflejar el resultado que queremos observar.",
  ),
  question(
    3,
    "intermedio",
    "Cambiamos unidades de una métrica. ¿Qué actualizar?",
    [
      ["Contrato, interpretación y consumidores correspondientes.", "Las comparaciones dependen de las unidades."],
      ["Solo el color del gráfico.", "No corrige su significado."],
      ["Nada si conserva el nombre.", "El mismo nombre puede ocultar un cambio incompatible."],
    ],
    "Nombre, unidad y población forman parte de la medida.",
  ),
  question(
    4,
    "avanzado",
    "Cada petición es una etiqueta de todas las métricas. ¿Qué revisar?",
    [
      ["Cardinalidad, utilidad y coste frente a otras señales.", "Las combinaciones pueden resultar demasiado costosas."],
      ["Solo tamaño de fuente del panel.", "No cambia el volumen de series."],
      ["Asumir que más etiquetas siempre mejora el diagnóstico.", "Puede añadir ruido sin preguntas justificadas."],
    ],
    "El detalle debe seleccionarse según su utilidad y límites.",
  ),
];

export const purposefulInstrumentationBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Instrumentación con propósito",
  questions,
  presets: [
    {
      id: "comprender",
      title: "1 · Comprender el principio",
      description: "Reconoce su intención y el problema que ayuda a resolver.",
      questionIds: questions.slice(0, 2).map(item => item.id),
    },
    {
      id: "decidir",
      title: "2 · Aplicar y decidir",
      description: "Evalúa situaciones y compromisos de la plataforma.",
      questionIds: questions.slice(2).map(item => item.id),
    },
    {
      id: "integrador",
      title: "3 · Repaso integrador",
      description: "Reutiliza preguntas anteriores para conectar ideas.",
      questionIds: [questions[0].id, questions[questions.length - 1].id],
    },
  ],
};
