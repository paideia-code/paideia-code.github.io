import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-cqs";
const source = "https://martinfowler.com/bliki/CommandQuerySeparation.html";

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
    "¿Qué caracteriza una consulta en CQS estricto?",
    [
      ["Devuelve información sin cambiar estado observable.", "Separa lectura y modificación."],
      ["Reserva un cupo y devuelve el saldo.", "Combina cambio y resultado."],
      ["Modifica el estado sin devolver valor.", "Describe el comando estricto."],
    ],
    "La clasificación depende de efectos y resultado.",
  ),
  question(
    2,
    "intermedio",
    "Consultar cupos reserva automáticamente uno. ¿Qué problema hay?",
    [
      ["Un cambio oculto bajo una consulta.", "La intención de leer no era inscribirse."],
      ["Ninguno porque devuelve un número.", "El resultado no elimina el efecto."],
      ["Faltan necesariamente dos bases de datos.", "El problema está en el contrato."],
    ],
    "Los efectos deben ser explícitos.",
  ),
  question(
    3,
    "intermedio",
    "¿Separar comprobar y ocupar en peticiones independientes conserva el último cupo?",
    [
      ["No si pierde la coordinación necesaria.", "Otra solicitud puede cambiarlo entre ambas."],
      ["Sí porque CQS elimina concurrencia.", "El principio no elimina solicitudes simultáneas."],
      ["Sí porque consultar promete disponibilidad futura.", "Una lectura no reserva el cupo."],
    ],
    "Separar intenciones no reemplaza atomicidad.",
  ),
  question(
    4,
    "avanzado",
    "La inscripción modifica datos y devuelve su resultado. ¿Cómo describirla?",
    [
      ["Adaptación práctica con efectos explícitos, no CQS estricto.", "Reconoce el compromiso sin ocultar cambios."],
      ["Consulta pura por devolver información.", "También modifica el negocio."],
      ["CQRS obligatorio con dos almacenes.", "Ese requisito no se deduce del resultado."],
    ],
    "Distinguir formulación estricta, adaptación y CQRS evita confusiones.",
  ),
];

export const cqsBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "CQS (Command-Query Separation)",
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
      description: "Evalúa contratos, cambios y compromisos.",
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
