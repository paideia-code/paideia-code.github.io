import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-least-privilege";
const source = "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html";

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
    "¿Qué delimita mínimo privilegio?",
    [
      ["Acciones, recursos y duración necesarios.", "Define el alcance real de la tarea."],
      ["Solo el nombre del rol.", "El rol puede ser demasiado amplio."],
      ["Todos los permisos que podrían servir algún día.", "La posibilidad futura no justifica el acceso actual."],
    ],
    "Los permisos necesitan un alcance y un propósito concretos.",
  ),
  question(
    2,
    "intermedio",
    "El proceso solo envía avisos. ¿Necesita publicar cursos?",
    [
      ["No, esa acción no forma parte de su tarea.", "Sería un privilegio ajeno."],
      ["Sí, por pertenecer a la plataforma.", "Compartir sistema no concede acciones."],
      ["Sí, porque Lucía puede hacerlo.", "Los permisos no se transfieren entre identidades."],
    ],
    "La identidad técnica recibe capacidades propias y acotadas.",
  ),
  question(
    3,
    "intermedio",
    "Una excepción temporal conserva acceso tras terminar la tarea. ¿Qué falta?",
    [
      ["Retirada o caducidad efectiva.", "La duración también forma parte del alcance."],
      ["Un nombre de rol más corto.", "No cambia el acceso real."],
      ["Convertirla en permiso general.", "Aumenta la exposición."],
    ],
    "Conceder y retirar son partes del ciclo de permisos.",
  ),
  question(
    4,
    "avanzado",
    "Hay rechazos difíciles de diagnosticar. ¿Cómo actuar?",
    [
      ["Investigar la política y corregir el alcance necesario.", "Resuelve la necesidad sin abandonar el límite."],
      ["Compartir una cuenta administrativa siempre.", "Elimina separación y trazabilidad."],
      ["Dar permisos globales a todos los procesos.", "Amplía el impacto sin justificar cada acción."],
    ],
    "La operación debe facilitar el uso correcto de permisos limitados.",
  ),
];

export const leastPrivilegeBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Mínimo privilegio",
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
