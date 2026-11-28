import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-stateless";
const source = "https://12factor.net/processes";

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
    "¿Qué significa stateless?",
    [
      ["No depender de estado local entre peticiones para su corrección.", "Permite intercambiar instancias."],
      ["Que el sistema no conserva inscripciones.", "El estado del negocio sigue persistiendo."],
      ["Que una petición no puede usar memoria temporal.", "El trabajo temporal no implica dependencia futura."],
    ],
    "Cambia dónde vive el estado, no su necesidad.",
  ),
  question(
    2,
    "intermedio",
    "La sesión vive solo en A y la petición llega a B. ¿Qué problema hay?",
    [
      ["B carece del contexto necesario para reconocerla igual.", "La dependencia local impide repartir libremente."],
      ["B puede omitir autorización.", "La capacidad no justifica eliminar controles."],
      ["Más CPU en B comparte automáticamente la memoria.", "Los recursos no externalizan el estado."],
    ],
    "Hay que diseñar cómo todas las instancias verifican la sesión.",
  ),
  question(
    3,
    "intermedio",
    "¿La afinidad a A demuestra stateless?",
    [
      ["No, conserva la dependencia de esa instancia.", "Debe tratar también la pérdida de A."],
      ["Sí, porque evita ver el problema en B.", "Oculta el reparto, no elimina el estado local."],
      ["Sí, aunque perder A borre el contexto necesario.", "La corrección sigue ligada al proceso."],
    ],
    "Enrutamiento e intercambiabilidad son decisiones distintas.",
  ),
  question(
    4,
    "avanzado",
    "Cinco instancias comparten los cupos. ¿Qué sigue siendo necesario?",
    [
      ["Coordinación de cambios y evaluación del almacenamiento común.", "La distribución conserva reglas y dependencias."],
      ["Un último cupo independiente por instancia.", "Crearía cupos inexistentes."],
      ["Suponer que el almacenamiento ya no limita.", "Más clientes pueden aumentar su carga."],
    ],
    "Stateless no elimina estado compartido ni concurrencia.",
  ),
];

export const statelessBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Stateless",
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
