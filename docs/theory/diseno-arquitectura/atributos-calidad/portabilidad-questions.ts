import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-portability";
const source0 = "https://12factor.net/config";
const source1 = "https://docs.docker.com/build/building/multi-platform/";

function question(
  number: number,
  topic: string,
  level: Level,
  prompt: string,
  answers: [string, string][],
  explanation: string,
  source: string,
): Question {
  return {
    id: contentId + '-' + number,
    revision: 1,
    contentId,
    topic,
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
    "Comprender el atributo",
    "básico",
    "¿Qué permite evaluar portabilidad del generador?",
    [
      ["Un traslado Windows x86-64 a Linux x86-64 con resultado y esfuerzo definidos.", "Delimita un cambio comprobable."],
      ["Decir que funciona en cualquier plataforma.", "No define destinos ni límites."],
      ["Contar contenedores.", "No demuestra un traslado."],
    ],
    "Necesitamos origen, destino y criterios.",
    source1,
  ),
  question(
    2,
    "Comprender el atributo",
    "básico",
    "¿Qué hacer con direcciones y credenciales por despliegue?",
    [
      ["Separarlas del código y gestionarlas con seguridad.", "Adapta el entorno sin mezclarlo con el negocio."],
      ["Fijarlas en la elegibilidad del certificado.", "Mezcla responsabilidades."],
      ["Copiarlas a los registros.", "Expone secretos sin resolver la adaptación."],
    ],
    "Externalizar configuración no elimina su protección.",
    source0,
  ),
  question(
    3,
    "Comprender el atributo",
    "intermedio",
    "Arranca en Linux, pero los acentos del certificado salen mal. ¿Se cumplió el traslado?",
    [
      ["No: falta conservar la legibilidad.", "El resultado estaba en los criterios."],
      ["Sí: arrancar basta.", "Omite lo acordado sobre el documento."],
      ["Depende solo del tamaño del PDF.", "El tamaño no demuestra legibilidad."],
    ],
    "Hay que comprobar comportamiento y dependencias.",
    source1,
  ),
  question(
    4,
    "Aplicar y decidir",
    "intermedio",
    "¿Por qué una imagen x86-64 no demuestra soporte ARM64?",
    [
      ["Necesita una variante compatible o una estrategia adecuada.", "El empaquetado no elimina la arquitectura."],
      ["Los contenedores eliminan toda diferencia.", "La compatibilidad sigue importando."],
      ["Basta cambiar la dirección de la base.", "No transforma bibliotecas nativas."],
    ],
    "El destino incluye sistema operativo y procesador.",
    source1,
  ),
  question(
    5,
    "Aplicar y decidir",
    "avanzado",
    "Separamos el motor PDF de la elegibilidad. ¿Qué compromiso evaluamos?",
    [
      ["Portabilidad frente al coste de contratos y adaptadores.", "La separación tiene beneficio y mantenimiento."],
      ["Adaptadores para cualquier proveedor antes de necesitarlos.", "Falta justificar ese coste."],
      ["Cambiar elegibilidad en cada motor.", "Incumple la regla que debía conservarse."],
    ],
    "Una separación se justifica por el cambio que facilita.",
    source0,
  ),
  question(
    6,
    "Aplicar y decidir",
    "avanzado",
    "El generador funciona en destino. ¿Demuestra una transición sin interrupciones?",
    [
      ["No: mover tráfico y datos necesita un plan propio.", "Delimita qué se comprobó."],
      ["Sí: no puede interrumpirse nada.", "No se ha evaluado la transición."],
      ["Sí: los permisos dejan de importar.", "Siguen siendo condiciones del destino."],
    ],
    "Portabilidad no demuestra continuidad de la migración.",
    source1,
  ),
];

export const portabilityBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Portabilidad",
  questions,
  presets: [
    {
      id: "comprender",
      title: "1 · Comprender el atributo",
      description: "Reconoce el concepto y sus criterios.",
      questionIds: questions.slice(0, 3).map(item => item.id),
    },
    {
      id: "decidir",
      title: "2 · Aplicar y decidir",
      description: "Evalúa situaciones y compromisos.",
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
