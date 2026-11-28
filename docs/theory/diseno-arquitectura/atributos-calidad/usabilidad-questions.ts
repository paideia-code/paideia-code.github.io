import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-usability";
const source0 = "https://www.iso.org/standard/63500.html";
const source1 = "https://www.w3.org/WAI/fundamentals/accessibility-usability-inclusion/";
const source2 = "https://www.w3.org/WAI/tutorials/forms/notifications/";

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
    "Ana termina rápido en el curso equivocado. ¿Qué falla?",
    [
      ["La eficacia.", "No consiguió su objetivo correctamente."],
      ["Nada, porque tardó poco.", "La rapidez no compensa el resultado."],
      ["Solo la apariencia.", "El problema afecta la tarea."],
    ],
    "El resultado es parte esencial de la usabilidad.",
    source1,
  ),
  question(
    2,
    "Comprender el atributo",
    "básico",
    "¿Qué definir antes de observar la inscripción?",
    [
      ["Personas, tarea, dispositivo y condiciones.", "Permite interpretar el contexto."],
      ["Solo el número de botones.", "No define el objetivo."],
      ["Una valoración positiva esperada.", "No debemos asumir la conclusión."],
    ],
    "Los resultados dependen del contexto de uso.",
    source0,
  ),
  question(
    3,
    "Comprender el atributo",
    "intermedio",
    "Se pierde la respuesta de inscripción. ¿Qué comunicar?",
    [
      ["Que se comprueba el resultado, sin inventar éxito ni fracaso.", "Representa la incertidumbre real."],
      ["Éxito para evitar preocupación.", "Puede anunciar algo inexistente."],
      ["Que nada ocurrió y hay que empezar otra operación.", "La inscripción pudo guardarse."],
    ],
    "El estado comunicado debe ayudar sin contradecir la operación.",
    source2,
  ),
  question(
    4,
    "Aplicar y decidir",
    "intermedio",
    "La confirmación depende solo del verde. ¿Qué mejorar?",
    [
      ["Texto perceptible y acceso con tecnologías de asistencia.", "No depende solo del color."],
      ["Un verde más intenso.", "Mantiene la dependencia del color."],
      ["Quitar la confirmación.", "Oculta el resultado de la tarea."],
    ],
    "El resultado necesita ser comprensible y accesible.",
    source2,
  ),
  question(
    5,
    "Aplicar y decidir",
    "avanzado",
    "Solo se observó uso con ratón. ¿Demuestra accesibilidad con teclado?",
    [
      ["No: falta evaluar ese modo de interacción.", "La evidencia cubre los contextos observados."],
      ["Sí: todos los medios funcionan igual.", "Pueden existir barreras distintas."],
      ["Sí, si la valoración fue positiva.", "No demuestra contextos no observados."],
    ],
    "Evaluamos diversidad de capacidades y criterios de accesibilidad.",
    source1,
  ),
  question(
    6,
    "Aplicar y decidir",
    "avanzado",
    "La verificación antes de publicar dificulta la tarea de Lucía. ¿Cómo decidir?",
    [
      ["Relacionar riesgo y fricción conservando los permisos.", "Podemos mejorar continuidad sin omitir protección."],
      ["Quitar la autorización.", "La dificultad no concede permisos."],
      ["Repetirla en cada guardado sin estudiar el impacto.", "Añade fricción sin beneficio justificado."],
    ],
    "Seguridad y usabilidad necesitan evaluar contexto y consecuencias.",
    source1,
  ),
];

export const usabilityBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Usabilidad",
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
