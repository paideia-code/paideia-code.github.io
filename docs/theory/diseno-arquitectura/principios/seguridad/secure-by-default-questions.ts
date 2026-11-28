import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-secure-defaults";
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
    "¿Qué expresa secure by default?",
    [
      ["Protección adecuada desde la configuración inicial.", "No depende de recordar activar el control."],
      ["Acceso abierto hasta que alguien lo cierre.", "Invierte la protección inicial."],
      ["Ausencia de cualquier excepción posible.", "Las excepciones pueden existir con autorización y alcance."],
    ],
    "El valor inicial y las excepciones forman parte del contrato de seguridad.",
  ),
  question(
    2,
    "intermedio",
    "Guardar un curso nuevo, ¿debe publicarlo implícitamente en este caso?",
    [
      ["No, la publicación tiene permiso y condición propios.", "Conserva el estado inicial acordado."],
      ["Sí, crear implica publicar.", "Son intenciones diferentes."],
      ["Sí, si el navegador oculta el enlace.", "Ocultar la interfaz no protege el recurso."],
    ],
    "Las transiciones sensibles deben ser deliberadas.",
  ),
  question(
    3,
    "intermedio",
    "Queremos una lección gratuita de muestra. ¿Qué necesitamos?",
    [
      ["Una excepción explícita limitada a ese contenido.", "Permite el caso sin ampliar el alcance innecesariamente."],
      ["Abrir todas las lecciones por simplicidad.", "Expone recursos ajenos a la necesidad."],
      ["Confiar solo en una URL difícil de adivinar.", "Conocer la URL no constituye permiso."],
    ],
    "Una excepción necesita alcance comprensible y autorizado.",
  ),
  question(
    4,
    "avanzado",
    "Falla el servicio de permisos. ¿Qué conserva la protección?",
    [
      ["Denegar el acceso no verificable y detectar el fallo.", "El fallo no debe convertirse en permiso."],
      ["Permitirlo para que no aparezca error.", "Abre una vía no autorizada."],
      ["Autorizar cualquier sesión válida.", "Autenticación no reemplaza autorización."],
    ],
    "La disponibilidad no se mantiene inventando permisos.",
  ),
];

export const secureDefaultsBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Secure by default",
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
