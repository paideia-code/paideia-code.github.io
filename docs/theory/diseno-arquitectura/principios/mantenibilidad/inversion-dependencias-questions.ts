import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-dependency-inversion";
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
    "¿Hacia dónde orienta las dependencias este principio?",
    [
      ["Hacia contratos apropiados para las capacidades necesarias.", "Separa política y detalle concreto."],
      ["Hacia una única clase que hace todo.", "No define un límite útil."],
      ["Hacia eliminar cualquier infraestructura.", "La aplicación sigue necesitando colaborar."],
    ],
    "La aplicación define qué necesita y los detalles se adaptan.",
  ),
  question(
    2,
    "intermedio",
    "La interfaz devuelve estados del SDK. ¿Qué conserva el consumidor?",
    [
      ["Conocimiento de esos estados externos.", "El detalle atraviesa el límite."],
      ["Solo conceptos propios de la aplicación.", "Los estados siguen perteneciendo al proveedor."],
      ["Ninguna dependencia porque hay una interfaz.", "La sintaxis no elimina el conocimiento externo."],
    ],
    "El contrato debe tener un significado apropiado para el consumidor.",
  ),
  question(
    3,
    "intermedio",
    "Se recibe un cliente concreto por constructor. ¿Qué demuestra?",
    [
      ["Suministro desde fuera, no necesariamente inversión.", "La inyección no diseña el límite."],
      ["Que ya se aisló el contrato del proveedor.", "Puede seguir dependiendo del SDK."],
      ["Que se usa obligatoriamente un contenedor.", "Puede hacerse por composición explícita."],
    ],
    "Inyección y dirección de dependencias son cuestiones distintas.",
  ),
  question(
    4,
    "avanzado",
    "El proveedor acepta avisos, pero el contrato promete entrega final. ¿Es suficiente?",
    [
      ["No, hay que revisar la garantía o el mecanismo necesario.", "La promesa observable importa."],
      ["Sí si coinciden tipos.", "Las firmas no prueban esa garantía."],
      ["Sí si se conserva el nombre del adaptador.", "El nombre no cambia el comportamiento."],
    ],
    "Aislar código no vuelve equivalentes garantías distintas.",
  ),
];

export const dependencyInversionBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Inversión de dependencias",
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
