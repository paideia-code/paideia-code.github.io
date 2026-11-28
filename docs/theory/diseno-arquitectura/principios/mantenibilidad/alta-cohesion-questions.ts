import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-high-cohesion";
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
    "¿Qué caracteriza la alta cohesión?",
    [
      ["Elementos que colaboran en un propósito reconocible.", "Relaciona elementos por responsabilidad."],
      ["Separar cada comprobación en otro módulo.", "Puede dispersar una regla coordinada."],
      ["Acumular funciones porque se usan en una pantalla.", "Compartir pantalla no demuestra el mismo propósito."],
    ],
    "La cohesión depende de relaciones internas y propósito.",
  ),
  question(
    2,
    "intermedio",
    "Cambia el mínimo de lecciones para publicar. ¿Dónde corresponde?",
    [
      ["En la política de publicación.", "Es la regla afectada."],
      ["En el formato del correo.", "No decide la condición de publicación."],
      ["En el color de la confirmación.", "La presentación no concentra esa regla."],
    ],
    "El motivo del cambio ayuda a ubicar su responsabilidad.",
  ),
  question(
    3,
    "intermedio",
    "Cada entrada coordina tres piezas para no saltarse la regla. ¿Qué reconsiderar?",
    [
      ["Una operación que concentre esa coordinación.", "Puede proteger la regla y simplificar consumidores."],
      ["Solo nombres de archivos más cortos.", "No cambia la dispersión."],
      ["Un servicio remoto para cada comprobación.", "Añade distribución sin resolver el límite."],
    ],
    "Dividir piezas no garantiza una responsabilidad comprensible.",
  ),
  question(
    4,
    "avanzado",
    "Separar un módulo multiplica llamadas. ¿Cómo decidir?",
    [
      ["Comparar claridad del propósito y coordinación añadida.", "Considera cohesión y acoplamiento."],
      ["Elegir siempre el archivo más pequeño.", "El tamaño no demuestra un buen límite."],
      ["Añadir una interfaz a cada llamada sin revisar la división.", "Puede conservar la fragmentación que origina el problema."],
    ],
    "El diseño necesita evaluar el beneficio frente al coste concreto.",
  ),
];

export const highCohesionBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Alta cohesión",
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
