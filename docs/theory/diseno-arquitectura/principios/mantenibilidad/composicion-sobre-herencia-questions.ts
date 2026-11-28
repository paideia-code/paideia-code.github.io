import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-composition-inheritance";
const source = "https://refactoring.com/catalog/replaceSuperclassWithDelegate.html";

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
    "¿Qué caracteriza la composición?",
    [
      ["Delegar en colaboradores para construir comportamiento.", "Las capacidades colaboran explícitamente."],
      ["Una subclase por combinación.", "Describe una jerarquía combinatoria."],
      ["Eliminar contratos entre partes.", "La colaboración conserva sus acuerdos."],
    ],
    "Componer organiza capacidades que se conectan.",
  ),
  question(
    2,
    "intermedio",
    "Formato e idioma varían independientemente. ¿Qué puede facilitar componer?",
    [
      ["Evitar una subclase por combinación.", "Representa dimensiones separadas."],
      ["Eliminar toda diferencia de presentación.", "Cada formato puede necesitar detalles propios."],
      ["Ignorar elegibilidad según el formato.", "La regla común no cambia por componer."],
    ],
    "La utilidad depende de las variaciones reales.",
  ),
  question(
    3,
    "intermedio",
    "Un colaborador devuelve pendiente donde se esperaba listo. ¿Qué revisar?",
    [
      ["Contrato y garantías de sustitución.", "El consumidor depende de esa promesa."],
      ["Solo nombre de archivo.", "No corrige el comportamiento."],
      ["Nada porque no hay herencia.", "Componer también necesita contratos respetados."],
    ],
    "Delegar no elimina compatibilidad semántica.",
  ),
  question(
    4,
    "avanzado",
    "Un formato e idioma tienen un flujo claro. ¿Qué evaluar antes de estrategias?",
    [
      ["Beneficio concreto y contratos añadidos.", "Evita flexibilidad sin necesidad."],
      ["Añadirlas siempre porque heredar está prohibido.", "No es una prohibición universal."],
      ["Crear una jerarquía aunque no existan variaciones.", "La jerarquía también necesita justificación."],
    ],
    "La estructura responde al problema y a cambios reconocibles.",
  ),
];

export const compositionBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Composición sobre herencia",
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
