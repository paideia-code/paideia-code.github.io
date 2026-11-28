import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-encapsulation";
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
    "¿Qué protege el encapsulamiento?",
    [
      ["Representación y reglas mediante un contrato controlado.", "Permite colaborar sin manipular el interior."],
      ["Solo nombres privados con setters sin restricciones.", "La regla puede seguir desprotegida."],
      ["Todos los detalles frente a cualquier consulta.", "El consumidor necesita resultados relevantes."],
    ],
    "Importa el comportamiento que garantiza el límite.",
  ),
  question(
    2,
    "intermedio",
    "Una importación asigna publicado sin revisar lecciones. ¿Qué ocurre?",
    [
      ["Puede saltarse la condición de publicación.", "Modifica directamente el estado protegido."],
      ["Solo cambia la presentación.", "Afecta a la regla del negocio."],
      ["Un campo privado ajeno impide siempre la escritura.", "La protección debe cubrir el camino real."],
    ],
    "Las entradas deben respetar un límite que conserve la regla.",
  ),
  question(
    3,
    "intermedio",
    "Devolvemos la lista interna mutable de lecciones. ¿Qué riesgo hay?",
    [
      ["Cambios que evitan las operaciones del curso.", "El consumidor puede modificar el estado compartido."],
      ["Ninguno si el método se llama consultar.", "El nombre no restringe el resultado."],
      ["La referencia se convierte automáticamente en una copia.", "Devolver una referencia no crea una copia."],
    ],
    "Un contrato de consulta también considera qué estado expone.",
  ),
  question(
    4,
    "avanzado",
    "La firma no cambia, pero publicado pasa a significar pendiente. ¿Qué revisar?",
    [
      ["El significado y las expectativas de sus consumidores.", "La promesa observable puede haber cambiado."],
      ["Solo la compilación.", "Los tipos no demuestran equivalencia semántica."],
      ["Únicamente el nombre de la clase.", "El nombre no corrige el comportamiento."],
    ],
    "Los contratos incluyen resultados y garantías.",
  ),
];

export const encapsulationBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Encapsulamiento",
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
