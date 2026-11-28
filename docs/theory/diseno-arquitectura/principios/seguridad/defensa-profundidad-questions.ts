import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-defense-depth";
const source = "https://learn.microsoft.com/en-us/azure/well-architected/security/principles";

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
    "¿Qué busca la defensa en profundidad?",
    [
      ["Protecciones complementarias y contención si una falla.", "Reduce riesgos distintos y daños."],
      ["Repetir idéntica validación en varias pantallas.", "Puede compartir el mismo fallo y evitarse fuera de la interfaz."],
      ["Confiar en una barrera porque es fuerte.", "No contempla el fallo de esa barrera."],
    ],
    "La utilidad depende de qué amenaza cubre cada protección.",
  ),
  question(
    2,
    "intermedio",
    "La página exige permiso, pero el vídeo tiene enlace público permanente. ¿Qué falta?",
    [
      ["Proteger la vía que entrega el contenido.", "Hay un acceso que evita el control de la página."],
      ["Cambiar solo el color del botón.", "No cambia esa exposición."],
      ["Dar más permisos a la cuenta técnica.", "Aumenta alcance sin resolver la vía abierta."],
    ],
    "La protección debe seguir el recurso por todos sus caminos relevantes.",
  ),
  question(
    3,
    "intermedio",
    "¿TLS sustituye la autorización de Bruno?",
    [
      ["No, protege transporte y no concede permisos.", "Son controles con funciones distintas."],
      ["Sí, si la sesión es válida.", "Una identidad reconocida puede carecer del permiso."],
      ["Sí, si el identificador es largo.", "La forma del identificador no autoriza."],
    ],
    "Cada barrera necesita un propósito concreto.",
  ),
  question(
    4,
    "avanzado",
    "Todas las barreras usan un mismo dato incorrecto. ¿Qué evaluar?",
    [
      ["El fallo común que puede invalidarlas juntas.", "La dependencia compartida limita la defensa."],
      ["Solo cuántas barreras se anuncian.", "La cantidad no demuestra independencia."],
      ["Asumir que más repeticiones compensan.", "Puede conservar exactamente la misma debilidad."],
    ],
    "Contar controles no demuestra contención efectiva.",
  ),
];

export const defenseDepthBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Defensa en profundidad",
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
