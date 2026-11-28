import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-measure-first";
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
    "¿Qué aporta medir antes de optimizar?",
    [
      ["Una hipótesis y comparación sobre el comportamiento relevante.", "Relaciona la decisión con evidencia."],
      ["Elegir siempre la técnica más conocida.", "La técnica puede no resolver el límite."],
      ["Demostrar que todo cambio debe bajar cada métrica.", "Puede haber compromisos entre medidas."],
    ],
    "La optimización necesita objetivos y contexto.",
  ),
  question(
    2,
    "intermedio",
    "La ficha tarda 900 ms y 860 corresponden al acceso a datos. ¿Qué investigar?",
    [
      ["Las etapas y esperas del acceso antes de decidir una solución.", "Distingue posibles causas del tiempo observado."],
      ["Añadir CPU sin más contexto.", "No hemos demostrado que CPU sea el límite."],
      ["Suponer que el código local explica todo.", "Los datos observados no sostienen esa conclusión."],
    ],
    "Una observación orienta, pero no demuestra toda la causa.",
  ),
  question(
    3,
    "intermedio",
    "La versión nueva se midió con menos carga y caché llena. ¿Qué problema hay?",
    [
      ["No podemos atribuir el cambio solo a la versión.", "Hay variables relevantes diferentes."],
      ["Ninguno si la media bajó.", "La media no corrige la comparación."],
      ["La caché no influye en las condiciones.", "Puede modificar mucho el trabajo."],
    ],
    "Comparar requiere condiciones equivalentes o diferencias explícitas.",
  ),
  question(
    4,
    "avanzado",
    "Los errores son más rápidos que las respuestas correctas. ¿Cómo interpretar menor media global?",
    [
      ["Separando resultados y distribuciones antes de concluir mejora.", "Una media baja puede ocultar peor servicio."],
      ["Celebrándola como éxito suficiente.", "La rapidez no reemplaza corrección."],
      ["Ignorando todos los errores en la evaluación.", "La evaluación también necesita los fallos."],
    ],
    "Un objetivo de rendimiento incluye el resultado observado.",
  ),
];

export const measureFirstBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Medir antes de optimizar",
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
