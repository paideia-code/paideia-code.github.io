import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-avoid-unnecessary-work";
const source = "https://learn.microsoft.com/en-us/azure/well-architected/performance-efficiency/performance-test";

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
    "¿Qué significa evitar trabajo innecesario?",
    [
      ["Reducir trabajo sin valor para el resultado conservando garantías.", "Relaciona coste y necesidad."],
      ["Quitar cualquier validación que consuma tiempo.", "Las garantías también son parte del resultado."],
      ["Convertir toda lectura en caché.", "La técnica depende del caso."],
    ],
    "No toda operación costosa es prescindible.",
  ),
  question(
    2,
    "intermedio",
    "Se muestran veinte fichas breves. ¿Qué revisar?",
    [
      ["Si necesitamos transferir todas las lecciones de todos los cursos.", "Puede ser trabajo y transferencia ajenos a la pantalla."],
      ["Eliminar los filtros para ejecutar menos código.", "Cambia el resultado solicitado."],
      ["Devolver contenido privado para reutilizar una consulta.", "La reutilización no concede permisos."],
    ],
    "El alcance de los datos responde a la tarea y a su visibilidad.",
  ),
  question(
    3,
    "intermedio",
    "¿Una respuesta paginada demuestra poco trabajo en la base?",
    [
      ["No; hay que observar consulta y procesamiento.", "La transferencia no describe todo el trabajo interno."],
      ["Sí, el tamaño de respuesta lo demuestra.", "Son medidas distintas."],
      ["Sí, aunque haya que recorrer todas las filas.", "Ese recorrido puede seguir siendo costoso."],
    ],
    "La mejora debe evaluarse en el recurso que pretendemos aliviar.",
  ),
  question(
    4,
    "avanzado",
    "La caché pública es rápida. ¿Permite omitir la reserva real?",
    [
      ["No; conserva las comprobaciones de inscripción.", "La lectura y la reserva tienen garantías distintas."],
      ["Sí, si la copia muestra un cupo.", "La copia puede estar desactualizada."],
      ["Sí, porque leer ya fue autorizado.", "El permiso de lectura no confirma un cambio."],
    ],
    "Optimizar no elimina condiciones del negocio.",
  ),
];

export const unnecessaryWorkBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Evitar trabajo innecesario",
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
