import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-dependency-injection";
const source = "https://martinfowler.com/articles/injection.html";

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
    "¿Qué caracteriza la inyección de dependencias?",
    [
      ["Recibir colaboraciones construidas fuera de la lógica que las usa.", "Separa ensamblado y uso."],
      ["Crear el proveedor dentro de cada operación.", "Conserva construcción y decisión dentro del consumidor."],
      ["Usar obligatoriamente un contenedor.", "Puede hacerse mediante composición explícita."],
    ],
    "La técnica suministra colaboraciones desde el exterior.",
  ),
  question(
    2,
    "intermedio",
    "¿Quién decide el canal de ProcesadorAvisos en el ejemplo?",
    [
      ["El ensamblado que lo construye.", "Conecta la implementación apropiada."],
      ["El alumno mediante un campo de la petición.", "El dato del cliente no debe decidir una colaboración privilegiada."],
      ["Cada método buscando por nombre en un registro global.", "Oculta dependencias y no describe el constructor mostrado."],
    ],
    "El componente usa la capacidad recibida y la configuración la conecta.",
  ),
  question(
    3,
    "intermedio",
    "¿Recibir un SDK concreto demuestra inversión de dependencias?",
    [
      ["No; puede ser inyección conservando el contrato externo.", "La calidad del límite es otra decisión."],
      ["Sí, inyección e inversión son idénticas.", "Responden preguntas diferentes."],
      ["Sí, porque desaparecen los tipos del proveedor.", "El consumidor puede seguir conociendo esos tipos."],
    ],
    "Suministrar una dependencia no diseña por sí solo su contrato.",
  ),
  question(
    4,
    "intermedio",
    "¿Aceptar un aviso demuestra que llegó al destinatario?",
    [
      ["No; depende de la garantía explícita del canal.", "Aceptación y entrega pueden ser estados distintos."],
      ["Sí, por usar una interfaz.", "La interfaz no crea garantías inexistentes."],
      ["Sí, por recibirse en el constructor.", "La construcción no decide el resultado remoto."],
    ],
    "Las implementaciones deben conservar el significado acordado.",
  ),
  question(
    5,
    "intermedio",
    "Un colaborador se comparte entre peticiones. ¿Qué revisar?",
    [
      ["Su ciclo de vida, recursos y comportamiento concurrente.", "La composición también decide cómo se utiliza y conserva."],
      ["Solo el nombre de su clase.", "No demuestra seguridad de uso."],
      ["Asumir que toda dependencia inyectada es inmutable.", "La técnica no impone esa propiedad."],
    ],
    "La duración de una colaboración es parte de la configuración correcta.",
  ),
  question(
    6,
    "avanzado",
    "Un constructor acumula muchas dependencias ajenas. ¿Qué reconsiderar?",
    [
      ["Las responsabilidades del componente y sus límites.", "Puede estar coordinando demasiadas capacidades."],
      ["Añadir un registro global para ocultarlas sin revisar nada.", "Oculta el problema en lugar de explicarlo."],
      ["Crear más interfaces manteniendo la misma mezcla.", "El número de interfaces no corrige la responsabilidad."],
    ],
    "La inyección hace visibles necesidades; todavía requiere un diseño comprensible.",
  ),
];

export const dependencyInjectionBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Inyección de dependencias",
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
