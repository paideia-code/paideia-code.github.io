import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-observability-first";
const source = "https://opentelemetry.io/docs/concepts/observability-primer/";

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
    "¿Qué expresa observabilidad por diseño?",
    [
      ["Preparar preguntas y señales junto con el recorrido funcional.", "Incorpora diagnóstico al contrato."],
      ["Guardar todo para decidir después.", "El volumen no garantiza contexto ni seguridad."],
      ["Añadir solo un panel al finalizar.", "Puede omitir transiciones necesarias."],
    ],
    "La comprensión se diseña con la operación.",
  ),
  question(
    2,
    "intermedio",
    "¿Qué conviene distinguir en la inscripción?",
    [
      ["Confirmación del cambio y entrega del aviso.", "Son estados de efectos diferentes."],
      ["Solo el código HTTP.", "Puede faltar el resultado de etapas posteriores."],
      ["Solo que el proceso esté encendido.", "No describe el resultado de negocio."],
    ],
    "Los puntos de observación representan transiciones relevantes.",
  ),
  question(
    3,
    "intermedio",
    "Renombramos resultados de telemetría. ¿Qué considerar?",
    [
      ["Sus consumidores, paneles y alertas.", "Dependen de esa convención."],
      ["Solo la longitud del nombre.", "No demuestra compatibilidad."],
      ["Asumir que el significado se actualiza automáticamente.", "Los consumidores pueden interpretar de otra forma."],
    ],
    "La telemetría también tiene contratos que evolucionan.",
  ),
  question(
    4,
    "avanzado",
    "Se propone registrar tokens para resolver cualquier duda. ¿Qué evaluar?",
    [
      ["Preguntas necesarias y protección sin exponer secretos.", "La investigación no justifica copiar credenciales."],
      ["Solo capacidad de almacenamiento.", "El riesgo no es solo volumen."],
      ["Aceptar porque es información de diagnóstico.", "La finalidad no elimina la sensibilidad."],
    ],
    "El diseño incluye acceso, retención y exclusión de secretos.",
  ),
];

export const observabilityFirstBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Observabilidad por diseño",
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
