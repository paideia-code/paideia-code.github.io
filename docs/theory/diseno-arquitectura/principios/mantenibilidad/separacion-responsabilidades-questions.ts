import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-separation-concerns";
const source = "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles";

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
    "¿Qué orienta la separación de responsabilidades?",
    [
      ["Motivos de cambio distintos y colaboración explícita.", "Ayuda a definir límites útiles."],
      ["Un proceso remoto por función.", "La distribución necesita otra justificación."],
      ["Una clase por cada verbo.", "Los verbos no delimitan responsabilidades por sí solos."],
    ],
    "La separación se basa en el tipo de decisión.",
  ),
  question(
    2,
    "intermedio",
    "Cambia el texto de confirmación. ¿Qué revisar principalmente?",
    [
      ["Presentación.", "Es el motivo de cambio descrito."],
      ["Mínimo de lecciones.", "La regla no ha cambiado."],
      ["Asignación de Lucía al curso.", "La autorización tampoco ha cambiado."],
    ],
    "Un límite útil permite localizar el cambio pertinente.",
  ),
  question(
    3,
    "intermedio",
    "Se guardó la publicación y falló el correo. ¿Qué distinguir?",
    [
      ["Cambio confirmado y aviso pendiente.", "Son resultados diferentes."],
      ["Asumir que nada ocurrió.", "El cambio ya se guardó."],
      ["Repetir la publicación sin consultar su estado.", "Puede repetir efectos innecesarios."],
    ],
    "La separación requiere representar coordinación y resultados.",
  ),
  question(
    4,
    "avanzado",
    "Se propone un microservicio por responsabilidad. ¿Qué evaluar?",
    [
      ["Beneficio concreto frente a costes de distribución.", "Aparecen comunicación y fallos parciales."],
      ["Solo líneas por proceso.", "El tamaño no demuestra conveniencia."],
      ["Asumir que ya no existe coordinación.", "La colaboración conserva coordinación."],
    ],
    "Separación lógica y despliegue independiente son decisiones distintas.",
  ),
];

export const separationBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Separación de responsabilidades",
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
