import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = 'design-security';
const authorizationSource = 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html';
const authenticationSource = 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html';
const loggingSource = 'https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html';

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
  question(1, 'Identidad y permisos', 'básico', 'Bruno inició sesión correctamente. ¿Qué sabemos sobre su acceso a una lección del curso 42?', [
    ['Reconocemos su identidad, pero todavía hay que comprobar si puede leer esa lección.', 'La sesión no demuestra una inscripción ni una asignación docente en ese curso.'],
    ['Puede leerla porque la autenticación ya comprobó todos sus permisos.', 'Autenticar una identidad y autorizar una acción son decisiones distintas.'],
    ['Puede leerla si conoce su dirección, aunque no esté inscrito.', 'Conocer la ubicación del recurso no concede permiso.'],
  ], 'La autenticación identifica al actor; la autorización evalúa su acceso al recurso y a la acción.', authorizationSource),
  question(2, 'Identidad y permisos', 'básico', 'Lucía es docente del curso 42. ¿Qué permiso se desprende de las reglas del ejemplo?', [
    ['Puede editar el curso 42, pero no cualquier curso de la plataforma.', 'La asignación limita el alcance de la acción.'],
    ['Puede editar todos los cursos porque comparte el rol de docente.', 'El rol no elimina la necesidad de comprobar su relación con el curso.'],
    ['Puede modificar las inscripciones de Ana porque puede publicar su curso.', 'Editar y publicar no implican otros permisos que no se hayan concedido.'],
  ], 'El permiso debe delimitar la acción y el recurso, evitando privilegios más amplios que los necesarios.', authorizationSource),
  question(3, 'Identidad y permisos', 'intermedio', 'Bruno abre directamente la dirección de una lección privada del curso 42, en el que no está inscrito ni es docente. ¿Qué control resuelve ese acceso?', [
    ['Comprobar en el servidor su permiso sobre esa lección antes de entregar el contenido.', 'El control se aplica aunque la petición no proceda del botón habitual.'],
    ['Ocultar el botón de lectura y confiar en que no conozca la dirección.', 'La interfaz no impide una petición directa.'],
    ['Cambiar el identificador por uno difícil de adivinar y omitir la comprobación.', 'Un identificador complejo no sustituye la autorización si alguien lo obtiene.'],
  ], 'Cada vía que entregue el recurso debe respetar la política de acceso.', authorizationSource),
  question(4, 'Identidad y permisos', 'intermedio', 'Bruno envía un campo que dice rol: docente al intentar editar el curso 42. ¿Qué debe hacer el servidor?', [
    ['Resolver su identidad y permisos a partir de información verificada y rechazar el cambio si no está autorizado.', 'Los datos enviados por el navegador no prueban privilegios.'],
    ['Aceptar el rol si el campo tiene el formato esperado.', 'Un dato puede tener un formato válido y ser falso o no autorizado.'],
    ['Aceptar el rol si la petición usa una conexión cifrada.', 'El cifrado protege el transporte, pero no convierte una declaración del cliente en un permiso.'],
  ], 'Validar el formato o proteger la comunicación no reemplaza verificar la autorización.', authorizationSource),
  question(5, 'Controles y compromisos', 'intermedio', 'Lucía intenta publicar el curso 42, pero falla la consulta que comprueba su asignación docente. ¿Qué decisión conserva la protección acordada?', [
    ['No publicar mientras no pueda verificarse el permiso y detectar el fallo del control.', 'La falta de una decisión verificable no concede acceso.'],
    ['Permitir la publicación porque su sesión sigue siendo válida.', 'La identidad no demuestra que tenga permiso actual sobre ese curso.'],
    ['Permitir la publicación si el curso tiene dos lecciones.', 'Cumplir la regla de negocio no sustituye la autorización.'],
  ], 'Denegar ante el fallo puede afectar a la disponibilidad, pero evita convertir el fallo en una autorización.', authorizationSource),
  question(6, 'Controles y compromisos', 'intermedio', 'Queremos investigar el intento de Ana de publicar el curso 42. ¿Qué registro es adecuado para ese objetivo?', [
    ['Identificador interno, acción, curso, fecha y resultado, sin contraseñas ni tokens.', 'Aporta contexto sin copiar secretos innecesarios.'],
    ['La petición completa con su token de sesión para poder reproducirla.', 'Guardar el token expone una credencial en los registros.'],
    ['Solo el número total de publicaciones exitosas del día.', 'Ese agregado no permite revisar quién intentó la operación rechazada y sobre qué recurso.'],
  ], 'La trazabilidad necesita contexto útil y una selección de datos que proteja las credenciales.', loggingSource),
  question(7, 'Controles y compromisos', 'avanzado', 'Ana supera una verificación adicional de identidad e intenta publicar un curso con dos lecciones. ¿Qué falta para aceptar la operación?', [
    ['Comprobar el permiso sobre ese curso; como Ana solo es alumna, la publicación se rechaza.', 'Una identidad mejor verificada no obtiene privilegios nuevos.'],
    ['Nada: el segundo factor y las dos lecciones sustituyen la comprobación de permisos.', 'Son controles de identidad y de negocio, no una autorización.'],
    ['Comprobar únicamente su inscripción en el curso, porque ya verificamos su identidad.', 'La inscripción permite leer lecciones, pero no publicar el curso.'],
  ], 'Identidad, permiso sobre el recurso y condición de publicación cumplen funciones diferentes.', authenticationSource),
  question(8, 'Controles y compromisos', 'avanzado', 'La plataforma exige una verificación reciente antes de publicar, pero no en cada guardado de borrador. ¿Cómo evaluarías ese compromiso?', [
    ['Comparando el riesgo de ambas acciones con la fricción añadida, y manteniendo la autorización en las dos.', 'El control adicional debe responder al impacto sin sustituir los permisos habituales.'],
    ['Quitando la autorización del borrador porque no exige la verificación adicional.', 'Usar una sesión habitual no implica acceso sin permisos.'],
    ['Pidiendo la verificación en cada clic sin revisar su efecto en el uso.', 'La repetición innecesaria añade fricción sin justificar qué riesgo adicional reduce.'],
  ], 'La verificación adicional favorece la seguridad y puede perjudicar la usabilidad; su alcance necesita una justificación.', authenticationSource),
];

export const securityBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: 'Seguridad',
  questions,
  presets: [
    {
      id: 'comprender',
      title: '1 · Identidad y permisos',
      description: 'Distingue quién actúa, qué puede hacer y sobre qué curso.',
      questionIds: questions.slice(0, 4).map(item => item.id),
    },
    {
      id: 'decidir',
      title: '2 · Controles y compromisos',
      description: 'Evalúa fallos, registros y verificaciones adicionales.',
      questionIds: questions.slice(4, 8).map(item => item.id),
    },
    {
      id: 'integrador',
      title: '3 · Repaso integrador',
      description: 'Reutiliza preguntas anteriores para conectar las ideas.',
      questionIds: [2, 3, 5, 7].map(number => `${contentId}-${number}`),
    },
  ],
};
