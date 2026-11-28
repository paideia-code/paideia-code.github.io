import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = 'design-reliability';
const reliabilitySource = 'https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles';
const transactionSource = 'https://www.postgresql.org/docs/current/tutorial-transactions.html';
const retrySource = 'https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/';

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
    id: `${contentId}-${number}`,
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
  question(1, 'Reglas y resultados', 'básico', '¿Qué condición permite evaluar la confiabilidad de la inscripción?', [
    ['Las inscripciones confirmadas no superan la capacidad del curso.', 'Es una regla concreta que podemos contrastar con el estado registrado.'],
    ['La página de inscripción utiliza nombres de botones comprensibles.', 'Ayuda a la usabilidad, pero no demuestra que el cupo se registre correctamente.'],
    ['El servidor responde rápido aunque confirme cupos inexistentes.', 'La rapidez no compensa un resultado contrario a la regla.'],
  ], 'La confiabilidad necesita comportamientos esperados explícitos y condiciones de evaluación.', reliabilitySource),
  question(2, 'Reglas y resultados', 'básico', 'La plataforma respondió con éxito, pero después de reiniciarse perdió la inscripción confirmada. ¿Qué ocurrió?', [
    ['Incumplió la promesa de conservar el resultado confirmado.', 'El mensaje de éxito no basta si el cambio comprometido desaparece.'],
    ['Solo hubo un problema de claridad en el mensaje.', 'La inscripción realmente perdida es un problema de estado, además de comunicación.'],
    ['La confiabilidad quedó demostrada porque la primera respuesta llegó.', 'También debemos comprobar que el resultado se conserva.'],
  ], 'La confirmación de un cambio requiere una garantía de persistencia acorde con el contrato.', transactionSource),
  question(3, 'Reglas y resultados', 'intermedio', 'Dos solicitudes leen al mismo tiempo que queda un cupo. ¿Qué debe proteger el sistema?', [
    ['La comprobación y ocupación del cupo junto con el registro de la inscripción, controlando la concurrencia.', 'Así evitamos que ambas confirmen basándose en la misma disponibilidad anterior.'],
    ['Solo la lectura de cupos que se mostró al abrir la página.', 'El estado puede cambiar antes de registrar la inscripción.'],
    ['Solo el envío de los correos, una vez confirmadas ambas inscripciones.', 'Ordenar los avisos no corrige dos inscripciones para un cupo.'],
  ], 'La operación debe preservar la capacidad también cuando varias solicitudes compiten por ella.', transactionSource),
  question(4, 'Reglas y resultados', 'intermedio', 'La solicitud de Ana termina sin respuesta por un corte de conexión. ¿Qué podemos concluir?', [
    ['Ana todavía no sabe si la inscripción se confirmó.', 'El servidor pudo guardar el cambio antes de perderse la respuesta.'],
    ['El corte demuestra que ningún dato llegó a guardarse.', 'La conexión puede fallar después de la confirmación en el servidor.'],
    ['Ana está inscrita porque el navegador alcanzó a enviar la petición.', 'Enviar la petición tampoco demuestra que se haya procesado correctamente.'],
  ], 'Una respuesta ausente deja un resultado desconocido que hay que resolver.', retrySource),
  question(5, 'Reintentos y compromisos', 'intermedio', 'El servidor confirmó la inscripción de Ana y guardó su resultado asociado a una clave, pero la respuesta se perdió. ¿Cómo debe reintentar la misma intención?', [
    ['Conservar la clave para recuperar el resultado sin ocupar otro cupo.', 'El servidor puede reconocer la operación previamente confirmada.'],
    ['Generar una clave nueva cada vez para que el servidor no reconozca la petición anterior.', 'Eso impide utilizar la clave para identificar el reintento.'],
    ['Cambiar el curso y conservar la clave para obligar al servidor a reutilizar el resultado.', 'Una misma clave no debe confundir intenciones con datos diferentes.'],
  ], 'La identidad de la solicitud debe mantenerse al repetir la misma intención, según el contrato acordado.', retrySource),
  question(6, 'Reintentos y compromisos', 'intermedio', 'La inscripción de Ana está confirmada y el correo falla. Según los supuestos de la lección, ¿qué resultado buscamos?', [
    ['Conservar su cupo y retomar el aviso pendiente sin crear otra inscripción.', 'El correo informa de un resultado que ya existe.'],
    ['Eliminar el cupo confirmado para que la inscripción coincida con el estado del correo.', 'En este caso el correo no determina la validez de la inscripción.'],
    ['Crear otra inscripción en cada reintento del aviso.', 'Repetir la notificación no justifica volver a aplicar el efecto de negocio.'],
  ], 'Separar un aviso de la operación crítica exige conservar su tarea pendiente y controlar los reintentos.', reliabilitySource),
  question(7, 'Reintentos y compromisos', 'avanzado', 'Un equipo guarda primero la inscripción y después la clave de idempotencia en otra operación. ¿Qué riesgo debe resolver?', [
    ['Un fallo entre ambas puede dejar la inscripción creada sin el registro necesario para reconocer su reintento.', 'La coordinación debe impedir un resultado parcial que permita repetir el efecto.'],
    ['La clave impide cualquier fallo aunque todavía no se haya guardado.', 'Una clave que el servidor no conserva no aporta esa garantía.'],
    ['Guardar la clave después siempre mejora la confiabilidad porque reduce la primera escritura.', 'El orden por sí solo no resuelve el fallo entre los dos cambios.'],
  ], 'El cambio y el reconocimiento de la solicitud necesitan una coordinación coherente con la garantía ofrecida.', retrySource),
  question(8, 'Reintentos y compromisos', 'avanzado', 'Añadir control de concurrencia y reconocimiento de reintentos aumenta la latencia y la lógica a mantener. ¿Cómo evaluarías la decisión?', [
    ['Comprobando las reglas que protege y midiendo sus costes de rendimiento y mantenibilidad.', 'Podemos justificar la coordinación por una garantía concreta y revisar su implementación.'],
    ['Quitando la protección de cupos porque toda reducción de latencia es preferible.', 'La rapidez no sustituye el cumplimiento de la capacidad comprometida.'],
    ['Añadiendo más mecanismos sin identificar qué fallos adicionales resuelven.', 'Cada mecanismo debe aportar una garantía que justifique su coste.'],
  ], 'Los compromisos se evalúan frente a los requisitos y al coste de cumplirlos, conservando un diseño comprensible.', reliabilitySource),
];

export const reliabilityBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: 'Confiabilidad',
  questions,
  presets: [
    {
      id: 'comprender',
      title: '1 · Reglas y resultados',
      description: 'Reconoce las garantías y los resultados desconocidos.',
      questionIds: questions.slice(0, 4).map(item => item.id),
    },
    {
      id: 'decidir',
      title: '2 · Reintentos y compromisos',
      description: 'Protege la inscripción y compara los costes de las decisiones.',
      questionIds: questions.slice(4, 8).map(item => item.id),
    },
    {
      id: 'integrador',
      title: '3 · Repaso integrador',
      description: 'Reutiliza preguntas anteriores para conectar las ideas.',
      questionIds: [3, 4, 5, 8].map(number => `${contentId}-${number}`),
    },
  ],
};
