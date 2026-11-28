import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-simplicity";
const source = "https://google.github.io/eng-practices/review/reviewer/looking-for.html";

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
    "¿Qué busca la simplicidad?",
    [
      ["Una solución comprensible que cumpla requisitos conocidos.", "Incluye las garantías del problema."],
      ["Siempre el menor número de líneas.", "Código breve puede incumplir reglas."],
      ["Evitar cualquier separación.", "Algunos límites facilitan comprender la solución."],
    ],
    "Simplicidad no equivale a ausencia de diseño.",
  ),
  question(
    2,
    "intermedio",
    "Solo existe una política. ¿Cómo evaluar un motor genérico?",
    [
      ["Pedir qué necesidad justifica su complejidad.", "Relaciona coste y problema."],
      ["Añadirlo para cualquier posibilidad imaginable.", "Lo especulativo también se mantiene."],
      ["Prohibir toda evolución futura.", "La solución puede evolucionar."],
    ],
    "Anticipar necesita una razón y un alcance.",
  ),
  question(
    3,
    "intermedio",
    "Quitar coordinación permite dos inscripciones para un cupo. ¿Es válido?",
    [
      ["No, incumple una garantía conocida.", "La corrección forma parte del problema."],
      ["Sí, porque reduce líneas.", "El tamaño no compensa la regla rota."],
      ["Sí, porque el caso no aparece como pantalla.", "Los recorridos técnicos también preservan el negocio."],
    ],
    "La complejidad necesaria no desaparece por omitir el requisito.",
  ),
  question(
    4,
    "avanzado",
    "Se acuerdan políticas de publicación diferentes. ¿Qué hacer?",
    [
      ["Comparar adaptaciones suficientes para esa necesidad real.", "Reevalúa la estructura por requisitos actuales."],
      ["Conservar la regla única aunque deje de servir.", "Contradice el cambio acordado."],
      ["Crear automáticamente un lenguaje de reglas.", "Puede existir una solución más directa."],
    ],
    "La simplicidad depende del problema actual y sus restricciones.",
  ),
];

export const simplicityBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Simplicidad",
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
