import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = "design-observability";
const source0 = "https://opentelemetry.io/docs/concepts/observability-primer/";
const source1 = "https://sre.google/sre-book/monitoring-distributed-systems/";
const source2 = "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html";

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
    "¿Qué demuestra mejor la observabilidad?",
    [
      ["Poder investigar qué falló y las operaciones afectadas.", "Las señales responden preguntas concretas."],
      ["Guardar muchos archivos.", "El volumen no demuestra utilidad."],
      ["Un panel de procesos encendidos.", "Puede ocultar degradaciones."],
    ],
    "Importa comprender el comportamiento, no solo reunir datos.",
    source0,
  ),
  question(
    2,
    "Comprender el atributo",
    "básico",
    "¿Qué aporta una traza de búsqueda?",
    [
      ["Su recorrido y etapas.", "Conecta llamadas y duraciones."],
      ["La causa demostrada automáticamente.", "La evidencia requiere interpretación."],
      ["La reparación de recomendaciones.", "Observar no equivale a reparar."],
    ],
    "Las señales cumplen funciones complementarias.",
    source0,
  ),
  question(
    3,
    "Comprender el atributo",
    "intermedio",
    "La búsqueda responde sin recomendaciones. ¿Qué señal evita ocultarlo?",
    [
      ["Activaciones de la alternativa reducida.", "Hace visible la degradación."],
      ["Solo respuestas exitosas.", "Pueden seguir siendo exitosas durante el fallo."],
      ["Solo procesos encendidos.", "No representa ese resultado del usuario."],
    ],
    "Las señales deben incluir alternativas y resultados de servicio.",
    source1,
  ),
  question(
    4,
    "Aplicar y decidir",
    "intermedio",
    "¿Para qué propagamos el contexto de traza?",
    [
      ["Para relacionar eventos de una operación.", "Permite seguir sus etapas."],
      ["Para autorizar el acceso.", "Correlación y permisos son distintos."],
      ["Para no registrar resultados.", "El identificador no demuestra éxito."],
    ],
    "La correlación conecta contexto interpretable.",
    source0,
  ),
  question(
    5,
    "Aplicar y decidir",
    "avanzado",
    "Se conserva una selección de trazas y falta la de Ana. ¿Qué concluimos?",
    [
      ["Su ausencia no demuestra que la petición no existió.", "Puede quedar fuera del muestreo."],
      ["La petición no llegó.", "El muestreo no permite concluirlo."],
      ["Las métricas son necesariamente falsas.", "Son señales distintas."],
    ],
    "El muestreo reduce volumen y detalle por petición.",
    source0,
  ),
  question(
    6,
    "Aplicar y decidir",
    "avanzado",
    "Proponen tokens en logs e identificadores de cada alumno en todas las métricas. ¿Qué revisar?",
    [
      ["Secretos, utilidad y combinaciones de etiquetas.", "Seguridad y coste requieren decisiones explícitas."],
      ["Solo cantidad de paneles.", "No responde a esos riesgos."],
      ["Solo que el token sea válido.", "Una credencial válida sigue siendo sensible."],
    ],
    "La telemetría necesita propósito y protección.",
    source2,
  ),
];

export const observabilityBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: "Observabilidad",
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
