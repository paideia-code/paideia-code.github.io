import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = 'design-maintainability';
const architectureSource = 'https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles';
const reviewSource = 'https://google.github.io/eng-practices/review/reviewer/looking-for.html';

function question(
  number: number,
  topic: string,
  level: Level,
  prompt: string,
  answers: [string, string][],
  explanation: string,
  source: string,
  revision = 1,
): Question {
  return {
    id: `${contentId}-${number}`,
    revision,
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
  question(1, 'Comprender la mantenibilidad', 'básico', '¿Qué necesitamos evaluar para hablar de mantenibilidad?', [
    ['El esfuerzo para comprender, modificar y verificar un cambio concreto.', 'Estas actividades permiten estudiar el coste y el riesgo del cambio.'],
    ['La rapidez con la que responde una búsqueda bajo carga.', 'Ese resultado describe principalmente el rendimiento de la operación.'],
    ['El número de capas que declara la arquitectura.', 'La cantidad de capas no demuestra qué cambios facilita ni cómo se comprueban.'],
  ], 'La mantenibilidad se evalúa frente a necesidades de cambio y sus condiciones.', architectureSource),
  question(2, 'Comprender la mantenibilidad', 'básico', 'Un código tiene nombres claros, pero utiliza configuración oculta y reglas dispersas. ¿Qué podemos concluir?', [
    ['La legibilidad ayuda, pero todavía hay dificultades para comprender y modificar el sistema.', 'La configuración y la dispersión también condicionan el mantenimiento.'],
    ['La claridad de los nombres basta para demostrar mantenibilidad.', 'También importa localizar responsabilidades y dependencias.'],
    ['Los nombres dejan de aportar valor cuando existe configuración.', 'La legibilidad sigue siendo útil aunque no resuelva todas las dificultades.'],
  ], 'Los nombres son una ayuda dentro de un conjunto más amplio de decisiones.', reviewSource),
  question(3, 'Comprender la mantenibilidad', 'intermedio', 'Tres entradas deben aplicar la misma condición de publicación. Ahora la condición cambia. ¿Qué ventaja tiene concentrarla en una operación compartida?', [
    ['El ajuste de esa regla queda en un lugar reconocible.', 'Esto reduce la dispersión de la responsabilidad.'],
    ['Ya no hace falta comprobar las entradas que llaman a la operación.', 'Todavía hay que verificar que la utilizan y tratan su resultado correctamente.'],
    ['Todas las políticas de publicación futuras deberán ser iguales.', 'El diseño actual no elimina la posibilidad de necesidades distintas.'],
  ], 'Concentrar una responsabilidad facilita el cambio, sin sustituir su comprobación.', architectureSource),
  question(4, 'Comprender la mantenibilidad', 'intermedio', 'La nueva regla se modificó en un único archivo. ¿Qué falta antes de considerar adecuado el cambio?', [
    ['Comprobar el comportamiento nuevo y el que debe conservarse en sus consumidores.', 'El alcance físico del cambio no demuestra su corrección.'],
    ['Reducir otra vez el número de archivos afectados.', 'Modificar pocos archivos no es el único criterio.'],
    ['Nada: un cambio localizado demuestra que todas las entradas funcionan.', 'Los consumidores pueden usar mal la operación o no estar utilizándola.'],
  ], 'Localizar una regla y verificar sus efectos son tareas complementarias.', reviewSource),
  question(5, 'Evaluar cambios y compromisos', 'intermedio', 'Dos entradas parecen similares, pero deben cumplir políticas de publicación distintas. ¿Qué conviene hacer?', [
    ['Representar explícitamente sus diferencias antes de decidir qué compartir.', 'La reutilización debe respetar el significado de cada responsabilidad.'],
    ['Obligarlas a utilizar una sola regla porque sus pantallas se parecen.', 'El parecido visual no demuestra que compartan la misma política.'],
    ['Copiar toda la aplicación para evitar cualquier colaboración.', 'Una diferencia de política no obliga a duplicar el sistema completo.'],
  ], 'El motivo y significado de una regla importan al repartir responsabilidades.', architectureSource),
  question(6, 'Evaluar cambios y compromisos', 'intermedio', 'Para comprobar si un curso puede publicarse, guardamos un contador de lecciones en lugar de contarlas al publicar. ¿Qué compromiso debemos evaluar?', [
    ['La consulta puede requerir menos trabajo, pero debemos mantener el contador al añadir, eliminar o importar lecciones.', 'La mejora potencial de rendimiento incorpora responsabilidades de sincronización.'],
    ['La mantenibilidad mejora automáticamente porque publicar consulta un solo número.', 'También hay que comprender y verificar cómo se actualiza ese número.'],
    ['Contar al publicar siempre es preferible, aunque el coste medido sea inaceptable.', 'La decisión depende de la carga real y del coste de ambas alternativas.'],
  ], 'El contador puede favorecer el rendimiento y aumentar el esfuerzo para comprender, modificar y verificar la publicación y los cambios de lecciones.', reviewSource, 2),
  question(7, 'Evaluar cambios y compromisos', 'avanzado', 'Un equipo propone varias capas para un cambio futuro que todavía no puede describir. ¿Cómo evaluarías la propuesta?', [
    ['Pidiendo qué variación concreta pretende aislar y comparando el beneficio con su complejidad.', 'El coste actual debe justificarse por una necesidad reconocible.'],
    ['Aceptándola porque más capas siempre facilitan cualquier cambio.', 'Las capas también introducen piezas y relaciones que comprender.'],
    ['Rechazando toda separación de responsabilidades en el sistema.', 'Una propuesta injustificada no invalida las separaciones que sí responden a necesidades.'],
  ], 'El diseño para el cambio necesita un contexto; no exige anticipar cualquier posibilidad.', reviewSource),
  question(8, 'Evaluar cambios y compromisos', 'avanzado', 'Un cambio tardó dos horas y otro dos días en sistemas diferentes. ¿Podemos decidir cuál es más mantenible solo con esos tiempos?', [
    ['No; hay que considerar la complejidad de las tareas, el conocimiento del equipo y la comprobación realizada.', 'Los tiempos necesitan contexto para ser comparables.'],
    ['Sí; el sistema con el cambio de dos horas siempre es más mantenible.', 'Las tareas y las condiciones podrían ser muy diferentes.'],
    ['No se puede utilizar el tiempo como parte de ninguna evaluación.', 'El tiempo aporta evidencia cuando se interpreta junto con las condiciones del cambio.'],
  ], 'Una cifra aislada no sustituye la evaluación del cambio, sus condiciones y su resultado.', reviewSource),
];

export const maintainabilityBank: QuestionBank = {
  id: contentId,
  revision: 2,
  contentId,
  title: 'Mantenibilidad',
  questions,
  presets: [
    {
      id: 'comprender',
      title: '1 · Comprender la mantenibilidad',
      description: 'Reconoce el atributo y sigue el alcance de un cambio.',
      questionIds: questions.slice(0, 4).map(item => item.id),
    },
    {
      id: 'decidir',
      title: '2 · Evaluar cambios y compromisos',
      description: 'Compara responsabilidades, beneficios y costes.',
      questionIds: questions.slice(4, 8).map(item => item.id),
    },
    {
      id: 'integrador',
      title: '3 · Repaso integrador',
      description: 'Reutiliza preguntas anteriores para conectar las ideas.',
      questionIds: [2, 3, 6, 8].map(number => `${contentId}-${number}`),
    },
  ],
};
