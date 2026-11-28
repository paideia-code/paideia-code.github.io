import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-idempotency";
const source = "https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/";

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
    "¿Qué garantiza la idempotencia?",
    [
      ["Repetir la intención sin volver a aplicar su efecto observable.", "Puede haber ejecuciones repetidas sin efectos nuevos."],
      ["Una única ejecución física de todo el código.", "El procesamiento puede repetirse."],
      ["Una respuesta idéntica para cualquier petición.", "La garantía se refiere a la misma intención y a su efecto."],
    ],
    "Repetición de ejecución y repetición de efectos son cuestiones distintas.",
  ),
  question(
    2,
    "intermedio",
    "Ana perdió la respuesta. ¿Cómo reintenta la misma intención?",
    [
      ["Con la identidad de solicitud original y el contrato acordado.", "Permite reconocer lo ya procesado."],
      ["Con una clave nueva en cada intento.", "Impide usar esa identidad para reconocer el intento anterior."],
      ["Cambiando de curso con la clave anterior.", "Representa datos de otra intención."],
    ],
    "La clave debe conservar un significado y un ámbito explícitos.",
  ),
  question(
    3,
    "intermedio",
    "Guardamos inscripción y después la clave, sin coordinación. ¿Qué riesgo hay?",
    [
      ["Un fallo intermedio deja el efecto sin reconocimiento.", "El reintento puede tratarse como nuevo."],
      ["La clave futura evita todos los duplicados desde antes.", "Todavía no existe el registro necesario."],
      ["El orden demuestra atomicidad.", "Dos pasos no son atómicos por ordenarlos."],
    ],
    "El cambio y su reconocimiento necesitan una garantía conjunta.",
  ),
  question(
    4,
    "avanzado",
    "La inscripción es idempotente. ¿Demuestra un único correo?",
    [
      ["No: la entrega del aviso requiere su propia estrategia.", "Son efectos con límites distintos."],
      ["Sí, cualquier efecto posterior queda protegido.", "La garantía no se propaga automáticamente."],
      ["Sí, aunque el proveedor vuelva a enviar.", "La repetición remota debe considerarse."],
    ],
    "Cada efecto y dependencia necesitan un contrato de reintentos.",
  ),
];

export const idempotencyBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Idempotencia",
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
