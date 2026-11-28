import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-critical-path";
const source = "https://learn.microsoft.com/en-us/azure/architecture/guide/design-principles/scale-out";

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
    "¿Qué determina el camino crítico al analizar duración?",
    [
      ["Las dependencias que fijan cuándo puede terminar la operación.", "Relaciona orden y esperas."],
      ["La suma automática de toda tarea paralela.", "Las tareas paralelas requieren otro cálculo."],
      ["Solo la función más importante para el negocio.", "Importancia y dependencia temporal son perspectivas distintas."],
    ],
    "Hay que seguir las dependencias reales.",
  ),
  question(
    2,
    "intermedio",
    "El correo es un aviso posterior. ¿Qué puede permitir responder antes?",
    [
      ["Guardar inscripción y aviso pendiente antes de confirmar.", "Mantiene el resultado y permite retomar el trabajo."],
      ["Confirmar sin reservar cupo.", "Rompe la garantía principal."],
      ["Eliminar permanentemente el envío sin acordarlo.", "No equivale a posponer una tarea requerida."],
    ],
    "La respuesta puede separarse de un efecto que no determina su validez.",
  ),
  question(
    3,
    "intermedio",
    "¿Diferir correo impide que afecte al resto?",
    [
      ["No, todavía puede competir por recursos compartidos.", "Se necesitan límites y capacidad."],
      ["Sí, por ejecutarse después.", "El momento no elimina el consumo."],
      ["Sí, aunque no exista límite de tareas.", "La saturación sigue siendo posible."],
    ],
    "Fuera del tiempo de espera no significa sin coste.",
  ),
  question(
    4,
    "avanzado",
    "¿Podemos confirmar y autorizar después para bajar latencia?",
    [
      ["No; el permiso forma parte de aceptar la operación.", "La optimización no retira la garantía."],
      ["Sí, si suele resultar permitido.", "La frecuencia no demuestra autorización."],
      ["Sí, si el correo está pendiente.", "El aviso no sustituye el control."],
    ],
    "El camino se acorta respetando lo que hace válida la respuesta.",
  ),
];

export const criticalPathBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Proteger el camino crítico",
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
