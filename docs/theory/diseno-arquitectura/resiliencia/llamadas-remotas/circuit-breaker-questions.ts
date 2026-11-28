import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const source = 'https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker';
const contentId = 'design-circuit-breaker';

function q(
  number: number,
  topic: string,
  level: Level,
  prompt: string,
  answers: [string, string][],
  explanation: string,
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
    options: answers.map(([text, detail], index) => ({
      id: String(index),
      text,
      explanation: detail,
    })),
    correctIds: ['0'],
    explanation,
    source,
  };
}

const questions: Question[] = [
  q(1, 'Estados del circuito', 'básico', '¿Qué ocurre con una solicitud cuando el circuito está abierto?', [
    ['Se rechaza sin llamar a la operación protegida.', 'El circuito abierto evita nuevas llamadas a esa dependencia.'],
    ['Se envía y espera hasta que la dependencia se recupere.', 'Eso mantendría los recursos ocupados esperando a la dependencia.'],
    ['Se convierte automáticamente en una llamada correcta.', 'Bloquear una llamada no produce el resultado de la operación.'],
  ], 'El rechazo en abierto permite decidir una respuesta sin ejecutar la llamada protegida.'),
  q(2, 'Estados del circuito', 'básico', '¿Para qué sirve el estado semiabierto?', [
    ['Para comprobar la recuperación con llamadas limitadas.', 'Se observa si la dependencia puede volver a recibir trabajo.'],
    ['Para permitir de inmediato todas las llamadas acumuladas.', 'Un retorno sin límites puede volver a saturar la dependencia.'],
    ['Para repetir sin límite la última operación fallida.', 'La comprobación de recuperación conserva límites explícitos.'],
  ], 'Las pruebas controladas ayudan a decidir si cerrar el circuito o volver a abrirlo.'),
  q(3, 'Estados del circuito', 'intermedio', 'En la simulación, una llamada de prueba falla en semiabierto. ¿Qué sucede?', [
    ['El circuito vuelve a abierto.', 'El fallo indica que no se cumple el criterio de recuperación del ejemplo.'],
    ['Se cierra porque ya terminó el periodo de espera.', 'La espera permite comprobar la recuperación; no la demuestra.'],
    ['Permanece cerrado hasta sumar otros tres fallos.', 'Esa es la regla de apertura desde cerrado en el ejemplo, no la de una prueba fallida.'],
  ], 'La simulación distingue el umbral inicial de la decisión tomada tras una prueba fallida.'),
  q(4, 'Estados del circuito', 'intermedio', 'En la simulación hay dos fallos seguidos y luego una llamada correcta. ¿Qué pasa con el contador?', [
    ['Vuelve a cero porque el ejemplo cuenta fallos consecutivos.', 'El resultado correcto interrumpe la secuencia de fallos del modelo.'],
    ['Abre el circuito porque ya se realizaron tres llamadas.', 'El umbral del ejemplo es de fallos consecutivos, no de llamadas totales.'],
    ['Permanece en dos en todas las implementaciones.', 'Las reglas dependen de la configuración; este modelo reinicia la secuencia.'],
  ], 'Hay que interpretar el resultado a partir de la regla de observación elegida.'),
  q(5, 'Combinar mecanismos', 'intermedio', '¿Qué pregunta responde un timeout?', [
    ['Cuánto esperar por una llamada antes de darla por agotada.', 'El timeout establece un límite para la espera de esa llamada.'],
    ['Cuántas llamadas deben fallar para abrir un circuito.', 'Ese umbral corresponde a la configuración del circuito.'],
    ['Qué respuesta alternativa acepta el negocio.', 'El timeout no define el significado de una alternativa.'],
  ], 'El límite de espera de una llamada y la decisión de permitir llamadas futuras son distintos.'),
  q(6, 'Combinar mecanismos', 'intermedio', 'Se añaden tres reintentos por solicitud. ¿Qué conviene revisar en relación con el circuito?', [
    ['Cuántas llamadas produce cada solicitud y cómo se contabilizan sus resultados.', 'Los reintentos pueden aumentar la carga y afectar a lo que observa el circuito.'],
    ['Solo si los reintentos comparten el nombre de la operación.', 'El nombre no describe su carga ni su efecto en la observación.'],
    ['Nada, porque un circuito elimina el efecto de los reintentos.', 'La combinación necesita límites y un orden de aplicación consciente.'],
  ], 'Los mecanismos combinados deben evaluarse por su efecto conjunto.'),
  q(7, 'Combinar mecanismos', 'intermedio', 'El circuito acaba de abrir, pero existen llamadas anteriores pendientes. ¿Qué debes considerar?', [
    ['Sus límites de espera y si el mecanismo permite cancelarlas.', 'Abrir el circuito no garantiza que esas llamadas se hayan liberado.'],
    ['Que todas terminaron correctamente al abrirse el circuito.', 'El estado del circuito no convierte sus resultados en éxitos.'],
    ['Que el contador de rechazos demuestra que ya no consumen recursos.', 'Los rechazos de solicitudes nuevas no describen las llamadas previas.'],
  ], 'El circuito actúa sobre nuevas llamadas; las que ya están en curso conservan sus condiciones.'),
  q(8, 'Combinar mecanismos', 'intermedio', 'Una solicitud de inscripción puede repetirse después de un fallo. ¿Qué requisito adicional conviene revisar?', [
    ['La idempotencia u otra garantía que evite duplicar efectos al reintentar.', 'Un circuito no establece por sí solo las garantías de repetición de la inscripción.'],
    ['Solo que el circuito pase a semiabierto antes de repetir.', 'Ese estado no impide duplicar un efecto ya realizado.'],
    ['Solo que la respuesta alternativa sea rápida.', 'La rapidez de una respuesta no resuelve la repetición de efectos.'],
  ], 'Resiliencia y corrección de los efectos requieren decisiones complementarias.', 2),
  q(9, 'Respuesta y operación', 'avanzado', 'El generador de certificados no está disponible y no existe un documento alternativo válido. ¿Qué respuesta es coherente?', [
    ['Informar de la indisponibilidad y permitir una recuperación posterior según el flujo.', 'La entrega del certificado requiere un documento válido.'],
    ['Entregar siempre un PDF vacío sin informar al usuario.', 'No cumple el resultado esperado aunque la respuesta sea rápida.'],
    ['Cerrar el circuito para que el usuario no vea el fallo.', 'Cambiar el estado del circuito no genera el documento que falta.'],
  ], 'El comportamiento ante un rechazo debe respetar los requisitos de la operación.', 2),
  q(10, 'Respuesta y operación', 'avanzado', 'El circuito rechaza mucho trabajo aunque la dependencia se recupera rápidamente. ¿Qué datos ayudan a revisarlo?', [
    ['Estados, rechazos, resultados de pruebas y tiempos de las llamadas.', 'Esos datos permiten relacionar la configuración con el comportamiento observado.'],
    ['Solo el número de líneas de su implementación.', 'El tamaño del código no describe el comportamiento de la dependencia.'],
    ['Solo el tiempo desde que se instaló la biblioteca.', 'La antigüedad de la biblioteca no explica los rechazos descritos.'],
  ], 'Ajustar umbrales requiere observar los resultados de la protección y de la recuperación.'),
  q(11, 'Respuesta y operación', 'avanzado', 'Dos instancias mantienen circuitos locales. Una abre y la otra sigue cerrada. ¿Qué explicación es posible?', [
    ['Cada una ha observado un conjunto distinto de llamadas y resultados.', 'El estado local depende de las observaciones que recibe esa instancia.'],
    ['Los circuitos locales están obligados a compartir estado instantáneamente.', 'El caso indica que el estado se mantiene de forma local.'],
    ['La apertura en una demuestra que la otra ya no recibe solicitudes.', 'El estado de una instancia no demuestra el tráfico de otra.'],
  ], 'La ubicación del estado importa para interpretar las métricas y los umbrales.'),
  q(12, 'Respuesta y operación', 'avanzado', '¿Qué indica que terminó el periodo de espera del circuito abierto?', [
    ['Que puede iniciarse la comprobación de recuperación según la configuración.', 'La recuperación se evalúa mediante las pruebas permitidas.'],
    ['Que la dependencia ya fue reparada por el circuito.', 'La reparación depende de mecanismos y operaciones externos al circuito.'],
    ['Que todas las operaciones rechazadas se completaron.', 'Rechazar llamadas no ejecuta el trabajo que solicitaban.'],
  ], 'La espera y la recuperación son hechos distintos que deben observarse por separado.'),
];

export const circuitBreakerBank: QuestionBank = {
  id: contentId,
  revision: 2,
  contentId,
  title: 'Circuit Breaker',
  questions,
  presets: [
    {
      id: 'conceptos',
      title: '1 · Estados del circuito',
      description: 'Interpreta las transiciones del ejemplo.',
      questionIds: questions.slice(0, 4).map(q => q.id),
    },
    {
      id: 'aplicacion',
      title: '2 · Combinar mecanismos',
      description: 'Relaciona esperas, reintentos y efectos.',
      questionIds: questions.slice(4, 8).map(q => q.id),
    },
    {
      id: 'decisiones',
      title: '3 · Respuesta y operación',
      description: 'Evalúa respuestas, métricas y estado local.',
      questionIds: questions.slice(8, 12).map(q => q.id),
    },
    {
      id: 'integrador',
      title: '4 · Repaso integrador',
      description: 'Reutiliza preguntas anteriores para conectar las ideas.',
      questionIds: [2, 4, 6, 9, 11].map(n => `${contentId}-${n}`),
    },
  ],
};
