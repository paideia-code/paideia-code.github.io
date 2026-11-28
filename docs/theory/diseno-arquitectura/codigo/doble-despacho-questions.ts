import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-double-dispatch";
const source = "https://people.csail.mit.edu/addy/pattern/pat5k.htm";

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
    topic: number <= 3 ? 'Mecanismo y ejemplo' : 'Garantías y decisiones',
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
    "¿Qué considera el doble despacho?",
    [
      ["Los tipos dinámicos de dos participantes mediante la colaboración.", "El recorrido combina lección y resumen."],
      ["Solo el tipo de un argumento elegido automáticamente por una anotación TypeScript.", "Las anotaciones no producen ese mecanismo en ejecución."],
      ["Solo el número de métodos llamados.", "Dos llamadas cualesquiera no demuestran selección por dos participantes."],
    ],
    "La colaboración determina una combinación de comportamientos.",
  ),
  question(
    2,
    "intermedio",
    "En una LeccionVideo, ¿qué hace aceptar?",
    [
      ["Invoca video en el resumen recibido.", "Expresa su tipo y delega el segundo despacho."],
      ["Decide que todos los resúmenes serán breves.", "La implementación del resumen recibido también interviene."],
      ["Cambia automáticamente el tipo de lección a texto.", "No modifica el tipo del receptor."],
    ],
    "La primera implementación conduce a la operación específica del segundo participante.",
  ),
  question(
    3,
    "intermedio",
    "LeccionVideo recibe ResumenDetallado. ¿Qué resultado se elige?",
    [
      ["La implementación de video del resumen detallado.", "Intervienen los objetos concretos."],
      ["La de texto porque ambos devuelven string.", "Compartir retorno no cambia el método seleccionado."],
      ["La del resumen breve por estar declarado antes.", "El orden de declaración no decide esa colaboración."],
    ],
    "Las llamadas del ejemplo hacen explícita la combinación.",
  ),
  question(
    4,
    "intermedio",
    "Añadimos otro resumen con la misma interfaz. ¿Qué cambia principalmente?",
    [
      ["La nueva implementación de resumen.", "Puede implementar las operaciones ya conocidas."],
      ["Todas las lecciones existentes necesariamente.", "No cambia el contrato aceptado por las lecciones."],
      ["La duración de todos los vídeos.", "Añadir una operación de resumen no altera esos datos."],
    ],
    "La estructura facilita nuevas operaciones sobre tipos estables.",
  ),
  question(
    5,
    "intermedio",
    "Añadimos una lección de cuestionario. ¿Qué coste aparece?",
    [
      ["Ampliar el contrato y las implementaciones que deben tratar ese tipo.", "Cada operación necesita su comportamiento para la nueva variante."],
      ["Ninguno porque el patrón elimina toda modificación.", "La matriz de tipos sigue existiendo."],
      ["Solo renombrar un resumen existente.", "El nombre no define el caso nuevo."],
    ],
    "La facilidad de extensión depende de qué dimensión cambie.",
  ),
  question(
    6,
    "avanzado",
    "Solo hay dos casos y una selección pequeña es clara. ¿Cómo decidir?",
    [
      ["Comparar claridad y cambios esperados con el coste del doble despacho.", "La técnica necesita una presión reconocible."],
      ["Adoptarlo siempre para quitar cualquier condicional.", "La ausencia de condicionales no demuestra mantenibilidad."],
      ["Crear una clase por cada dato de entrada.", "No responde necesariamente a una variación de comportamiento."],
    ],
    "El mecanismo debe justificarse frente a alternativas más sencillas.",
  ),
];

export const doubleDispatchBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Doble despacho",
  questions,
  presets: [
    {
      id: "mecanismo",
      title: "1 · Mecanismo y ejemplo",
      description: "Sigue la colaboración y el resultado del caso.",
      questionIds: questions.slice(0, 3).map(item => item.id),
    },
    {
      id: "decidir",
      title: "2 · Garantías y decisiones",
      description: "Distingue límites y compromisos de la técnica.",
      questionIds: questions.slice(3, 6).map(item => item.id),
    },
    {
      id: "integrador",
      title: "3 · Repaso integrador",
      description: "Reutiliza preguntas anteriores para conectar ideas.",
      questionIds: [2, 4, 6].map(number => contentId + '-' + number),
    },
  ],
};
