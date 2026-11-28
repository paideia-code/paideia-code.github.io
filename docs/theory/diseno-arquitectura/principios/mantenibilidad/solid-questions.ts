import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-solid";
const source = "https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/microservice-application-layer-web-api-design";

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
    "¿Qué expresa responsabilidad única?",
    [
      ["Una responsabilidad coherente con motivo de cambio reconocible.", "Se refiere al significado de la unidad."],
      ["Una línea por método.", "La longitud no identifica el propósito."],
      ["Un método por clase.", "La cantidad no demuestra responsabilidad."],
    ],
    "S se aplica al propósito y sus motivos de cambio.",
  ),
  question(
    2,
    "intermedio",
    "Ya se requieren dos formatos. ¿Qué pregunta plantea abierto/cerrado?",
    [
      ["Cómo incorporar la variación sin reescribir la elegibilidad estable.", "Aísla una variación reconocida."],
      ["Cómo no modificar código nunca más.", "El principio no prohíbe evolucionar el código."],
      ["Cómo construir todos los formatos imaginables.", "No justifica necesidades especulativas."],
    ],
    "O necesita identificar qué extensión merece un límite.",
  ),
  question(
    3,
    "intermedio",
    "Un generador devuelve pendiente en vez de documento listo. ¿Qué analizar?",
    [
      ["Sustitución de Liskov.", "Cambia la promesa del contrato."],
      ["Solo cantidad de métodos.", "No explica la compatibilidad de comportamiento."],
      ["Solo nombre de la clase.", "No corrige el resultado."],
    ],
    "L incluye garantías, no solo firmas.",
  ),
  question(
    4,
    "intermedio",
    "Generar PDF obliga a importar operaciones administrativas. ¿Qué revisar?",
    [
      ["Segregación de interfaces.", "El consumidor necesita un contrato ajustado."],
      ["Eliminar elegibilidad.", "Rompe otra regla sin solucionar la dependencia."],
      ["Una subclase por alumno.", "No responde al problema."],
    ],
    "I evita depender de capacidades ajenas a la necesidad.",
  ),
  question(
    5,
    "intermedio",
    "La aplicación importa directamente tipos del motor PDF. ¿Qué plantea D?",
    [
      ["Qué contrato necesita y cómo adaptar el motor.", "Revisa dirección y significado de la dependencia."],
      ["Renombrar los tipos externos.", "No cambia el conocimiento del consumidor."],
      ["Eliminar toda generación.", "La capacidad sigue siendo necesaria."],
    ],
    "D orienta hacia capacidades apropiadas.",
  ),
  question(
    6,
    "avanzado",
    "Un solo formato funciona con claridad. ¿Cómo evaluar plugins?",
    [
      ["Justificar variación y coste de las piezas nuevas.", "Valora utilidad en el contexto."],
      ["Añadirlos siempre para cumplir SOLID.", "Los principios no obligan a mecanismos especulativos."],
      ["Prohibir cualquier evolución.", "Las necesidades pueden cambiar."],
    ],
    "Las heurísticas orientan decisiones, no sustituyen el juicio.",
  ),
];

export const solidBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "SOLID",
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
