import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-immutability";
const source = "https://www.typescriptlang.org/docs/handbook/2/objects.html";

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
    topic: number <= 3 ? 'Mecanismo y ejemplo' : 'Garantías y decisiones',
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
    "¿Qué expresa la inmutabilidad de un valor?",
    [
      ["Su estado observable se conserva después de crearlo.", "Los cambios se representan con otros valores."],
      ["Su referencia debe desaparecer al devolverlo.", "La estabilidad no requiere eliminar referencias."],
      ["Ninguna parte del sistema puede cambiar nunca.", "Puede haber recursos mutables y persistencia con límites explícitos."],
    ],
    "La garantía se delimita al valor y su estado observable.",
  ),
  question(
    2,
    "intermedio",
    "¿Qué devuelve corregirNombre en el ejemplo?",
    [
      ["Un valor nuevo sin alterar original.", "Crea otro registro con datos corregidos."],
      ["El mismo objeto con un campo cambiado.", "No modifica el objeto recibido."],
      ["Una actualización automática del certificado guardado.", "La persistencia requiere otra operación y sus reglas."],
    ],
    "Crear una versión no implica reemplazar efectos ya persistidos.",
  ),
  question(
    3,
    "intermedio",
    "¿Readonly congela un objeto en ejecución?",
    [
      ["No; limita escrituras mediante el tipo en la comprobación estática.", "La garantía de tipos no es un bloqueo de ejecución."],
      ["Sí, siempre de forma profunda.", "No realiza ese congelado recursivo."],
      ["Sí, incluso desde código que no usa ese tipo.", "Otras referencias y mecanismos requieren consideración propia."],
    ],
    "Distinguir tipos y ejecución evita atribuir garantías incorrectas.",
  ),
  question(
    4,
    "intermedio",
    "¿Object.freeze congela recursivamente una lista anidada?",
    [
      ["No; la operación es superficial.", "Las referencias internas pueden seguir siendo mutables."],
      ["Sí, por recibir un objeto.", "Congelar el exterior no congela su grafo de referencias."],
      ["Sí, si el tipo exterior es Readonly.", "La anotación no cambia ese comportamiento de ejecución."],
    ],
    "La inmutabilidad profunda requiere diseñar los valores internos.",
  ),
  question(
    5,
    "intermedio",
    "Copiamos el exterior y ambas versiones comparten una lista mutable. ¿Qué riesgo hay?",
    [
      ["Mutarla puede afectar lo observado por las dos referencias.", "El aliasing de la lista permanece."],
      ["Ninguno porque hay dos objetos exteriores.", "La referencia interna sigue compartida."],
      ["La lista se vuelve inmutable automáticamente.", "Copiar no impone esa propiedad."],
    ],
    "Hay que analizar las referencias internas, no solo la identidad exterior.",
  ),
  question(
    6,
    "avanzado",
    "Dos operaciones crean valores nuevos y los guardan a la vez. ¿Desaparece la carrera?",
    [
      ["No; la persistencia compartida necesita coordinación.", "Versiones estables no deciden qué escritura prevalece."],
      ["Sí, todo valor nuevo garantiza una transacción.", "La creación local no ofrece esa garantía."],
      ["Sí, mientras el objeto local esté congelado.", "El congelado no controla otras operaciones en la base."],
    ],
    "Inmutabilidad local y coordinación del estado persistente son problemas distintos.",
  ),
];

export const immutabilityBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Inmutabilidad",
  questions,
  presets: [
    {
      id: "mecanismo",
      title: "1 · Mecanismo y ejemplo",
      description: "Sigue la colaboración y el resultado del caso.",
      questionIds: questions.slice(0, 3).map(item => item.id),
    },
    {
      id: "decidir",
      title: "2 · Garantías y decisiones",
      description: "Distingue límites y compromisos de la técnica.",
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
