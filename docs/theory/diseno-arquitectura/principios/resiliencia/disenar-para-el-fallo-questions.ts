import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-failure-aware";
const source = "https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles";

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
    "¿Qué incorpora diseñar para el fallo?",
    [
      ["Detección, límites, respuesta y recuperación según fallos concretos.", "Relaciona el mecanismo con el problema."],
      ["Garantizar que ningún componente fallará.", "El diseño reconoce la posibilidad de fallos."],
      ["Aplicar todos los patrones en toda operación.", "Los mecanismos necesitan una justificación."],
    ],
    "La respuesta se diseña frente a escenarios explícitos.",
  ),
  question(
    2,
    "intermedio",
    "Falla el correo tras confirmar la inscripción. ¿Qué conservamos?",
    [
      ["La inscripción y el aviso pendiente recuperable.", "Los efectos tienen estados distintos."],
      ["Volvemos a inscribir para reenviar.", "Puede repetir el efecto del negocio."],
      ["Afirmamos que nunca se confirmó.", "Contradice el cambio confirmado."],
    ],
    "Una dependencia secundaria no redefine un resultado ya registrado.",
  ),
  question(
    3,
    "intermedio",
    "La base de cupos no permite reservar. ¿Podemos confirmar desde la búsqueda anterior?",
    [
      ["No, falta la garantía de reserva real.", "La búsqueda no equivale a una inscripción."],
      ["Sí, para mantener disponibilidad.", "Responder éxito no conserva la corrección."],
      ["Sí, si aún se muestra un cupo.", "La pantalla puede estar desactualizada."],
    ],
    "La degradación no permite inventar una garantía.",
  ),
  question(
    4,
    "avanzado",
    "Una prueba remota vuelve a responder. ¿Qué falta para recuperar?",
    [
      ["Reintroducir carga con límites y observar estabilidad.", "La capacidad debe evaluarse al volver a atender."],
      ["Retirar todas las protecciones de inmediato.", "Una prueba no demuestra servicio sostenido."],
      ["Reenviar todo el trabajo al mismo tiempo.", "La ráfaga puede saturar de nuevo."],
    ],
    "Recuperar es un proceso, no una única señal positiva.",
  ),
];

export const failureAwareBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Diseñar para el fallo",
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
