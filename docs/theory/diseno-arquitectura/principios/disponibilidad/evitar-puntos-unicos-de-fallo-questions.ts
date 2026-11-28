import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-no-single-failure";
const source = "https://learn.microsoft.com/en-us/azure/well-architected/reliability/redundancy";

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
    "¿Qué define un punto único de fallo?",
    [
      ["Una dependencia cuya pérdida interrumpe la operación sin alternativa utilizable.", "Depende de la operación y sus alternativas."],
      ["Cualquier módulo con una sola función.", "La organización del código no determina ese escenario."],
      ["Solo un proceso que nunca tiene errores.", "Su ausencia histórica de fallos no elimina la dependencia."],
    ],
    "La disponibilidad se evalúa sobre un recorrido y un fallo concretos.",
  ),
  question(
    2,
    "intermedio",
    "Dos procesos comparten máquina. ¿Qué ocurre si se pierde?",
    [
      ["Ambos pueden quedar fuera de servicio.", "Comparten esa causa de fallo."],
      ["Uno sigue necesariamente operativo.", "La alternativa también depende de la máquina."],
      ["La cantidad de procesos elimina el dominio común.", "La cantidad no cambia la dependencia común."],
    ],
    "La redundancia debe considerar dominios de fallo.",
  ),
  question(
    3,
    "intermedio",
    "Una instancia sobreviviente no soporta la demanda. ¿Qué falta?",
    [
      ["Capacidad suficiente o una degradación aceptada explícitamente.", "Una alternativa debe poder cumplir el servicio acordado."],
      ["Solo renombrar la réplica.", "No añade capacidad."],
      ["Asumir disponibilidad por estar encendida.", "Operativa no equivale a utilizable bajo carga."],
    ],
    "La conmutación necesita una alternativa útil, no solo existente.",
  ),
  question(
    4,
    "avanzado",
    "Tenemos copia de seguridad. ¿Demuestra continuidad inmediata?",
    [
      ["No; restauración y servicio preparado son distintos.", "Hay procedimientos, datos y tiempos que definir."],
      ["Sí, cualquier copia recibe tráfico de inmediato.", "Puede necesitar restaurarse y prepararse."],
      ["Sí, sin evaluar recuperación.", "El objetivo exige evidencia de la transición."],
    ],
    "Respaldar datos y mantener una alternativa operativa cubren necesidades diferentes.",
  ),
];

export const singleFailureBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Evitar puntos únicos de fallo",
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
