import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-operation-correlation";
const source = "https://opentelemetry.io/docs/concepts/context-propagation/";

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
    "¿Qué permite correlacionar operaciones?",
    [
      ["Relacionar etapas y eventos mediante contexto.", "Facilita reconstruir el recorrido."],
      ["Demostrar causa solo por compartir horario.", "La cercanía temporal no demuestra relación causal."],
      ["Eliminar todos los fallos de comunicación.", "Observar no repara la comunicación."],
    ],
    "La correlación organiza evidencia interpretable.",
  ),
  question(
    2,
    "intermedio",
    "El aviso se procesa en otro proceso. ¿Qué necesitamos?",
    [
      ["Contexto o enlaces que permitan relacionarlo con el origen.", "La relación debe cruzar el límite."],
      ["La misma memoria local del proceso inicial.", "Puede ejecutarse en otro momento o instancia."],
      ["Solo comparar segundos del reloj.", "No distingue recorridos concurrentes."],
    ],
    "La propagación debe contemplar mensajes y procesos.",
  ),
  question(
    3,
    "intermedio",
    "¿Un identificador de traza sustituye la clave de idempotencia?",
    [
      ["No; ejecución e intención de negocio tienen contratos distintos.", "Los reintentos pueden tener trazas diferentes."],
      ["Sí, cualquier identificador evita duplicados.", "El nombre o formato no aporta esa garantía."],
      ["Sí, si se registra en todos los logs.", "Registrar no coordina efectos de negocio."],
    ],
    "Correlacionar e impedir duplicados son responsabilidades distintas.",
  ),
  question(
    4,
    "avanzado",
    "El cliente envía contexto con un supuesto permiso. ¿Cómo tratarlo?",
    [
      ["Como entrada que no concede autorización.", "La decisión requiere información verificada."],
      ["Como permiso válido por estar dentro de una traza.", "La correlación no acredita privilegios."],
      ["Como dato confiable si coincide la fecha.", "El horario no demuestra identidad ni permiso."],
    ],
    "La propagación debe respetar límites de confianza y protección de datos.",
  ),
];

export const operationCorrelationBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Correlación de operaciones",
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
