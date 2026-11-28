import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const contentId = 'design-availability';
const objectives = 'https://sre.google/sre-book/service-level-objectives/';
const redundancy = 'https://learn.microsoft.com/en-us/azure/well-architected/reliability/redundancy';

function q(
  number: number,
  topic: string,
  level: Level,
  prompt: string,
  answers: [string, string][],
  explanation: string,
  source = objectives,
): Question {
  return {
    id: `${contentId}-${number}`,
    revision: 1,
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
  q(1, 'Operaciones e indicadores', 'básico', '¿Qué necesitas definir para evaluar disponibilidad?', [
    ['La operación, el éxito aceptable, el punto de observación y el periodo.', 'Esas condiciones delimitan qué se está observando.'],
    ['Solo si el proceso de aplicación está encendido.', 'El proceso puede seguir funcionando sin completar la operación necesaria.'],
    ['Solo el número total de servidores instalados.', 'La cantidad de servidores no describe el resultado que recibe quien usa el servicio.'],
  ], 'La disponibilidad debe vincularse a un servicio utilizable bajo condiciones explícitas.'),
  q(2, 'Operaciones e indicadores', 'intermedio', 'Una API responde a su comprobación de proceso, pero no puede consultar el catálogo. ¿Qué permite concluir el caso?', [
    ['La comprobación de proceso no demuestra disponibilidad de la consulta.', 'La consulta depende de más elementos que el proceso.'],
    ['La consulta está disponible porque el proceso responde.', 'El caso indica que la operación requerida no puede completarse.'],
    ['La disponibilidad solo puede medirse en el almacén de datos.', 'Puede medirse desde un punto que represente la operación del usuario.'],
  ], 'Hay que observar la operación y las condiciones que se quieren garantizar.'),
  q(3, 'Operaciones e indicadores', 'básico', '9 990 de 10 000 consultas válidas cumplen el criterio de éxito. ¿Qué expresa el indicador por solicitudes?', [
    ['99,9 % de consultas satisfactorias en esa ventana.', 'El cociente es 9 990 dividido por 10 000.'],
    ['Que la interrupción duró exactamente 10 minutos.', 'El número de solicitudes fallidas no indica cuántos minutos duró el incidente.'],
    ['Que cada usuario observó exactamente la misma disponibilidad.', 'El agregado no describe por sí solo la experiencia de cada usuario.'],
  ], 'El indicador resume solicitudes bajo las reglas elegidas y tiene ese alcance.'),
  q(4, 'Operaciones e indicadores', 'básico', '¿Qué distingue un SLI de un SLO?', [
    ['El SLI mide una propiedad del servicio y el SLO fija su objetivo.', 'El objetivo debe relacionarse con el indicador y su ventana.'],
    ['El SLI es una alternativa de infraestructura y el SLO una réplica.', 'Ambos términos describen medición y objetivos de servicio.'],
    ['El SLO es siempre un contrato con compensaciones.', 'El acuerdo de servicio y sus consecuencias corresponden al SLA.'],
  ], 'Indicador, objetivo y acuerdo cumplen funciones distintas.'),
  q(5, 'Redundancia y dependencias', 'intermedio', 'En el modelo interactivo, falla la instancia A y hay una instancia B operativa con acceso al almacén. ¿Qué ocurre bajo sus supuestos?', [
    ['La consulta puede completarse mediante B.', 'El modelo supone reparto inmediato y capacidad suficiente.'],
    ['La consulta queda interrumpida hasta reparar A en cualquier caso.', 'B es una alternativa utilizable bajo las condiciones indicadas.'],
    ['La consulta queda garantizada ante cualquier fallo futuro.', 'El modelo conserva dependencias y supuestos que pueden dejar de cumplirse.'],
  ], 'Una alternativa sirve para los escenarios que cubre y bajo sus condiciones de funcionamiento.', redundancy),
  q(6, 'Redundancia y dependencias', 'intermedio', 'Las dos instancias necesitan un almacén único que deja de estar operativo. ¿Qué muestra el modelo?', [
    ['El almacén sigue siendo un punto único de fallo para la consulta.', 'Ambas rutas de aplicación necesitan esa dependencia.'],
    ['B puede consultar datos aunque el almacén sea inaccesible.', 'El modelo no incluye una copia local ni otra fuente de datos.'],
    ['Añadir una tercera instancia de aplicación resuelve ese fallo.', 'Otra instancia seguiría necesitando el mismo almacén inaccesible.'],
  ], 'La redundancia de una capa debe evaluarse junto con las dependencias de la operación.', redundancy),
  q(7, 'Redundancia y dependencias', 'intermedio', 'Dos procesos están en una misma máquina. ¿Qué fallo común conserva esa organización?', [
    ['La pérdida de esa máquina puede detener ambos procesos.', 'Los procesos comparten ese dominio de fallo.'],
    ['La pérdida de un proceso obliga siempre a detener el otro.', 'Son procesos distintos; el caso no establece esa dependencia.'],
    ['Ya no existe una dependencia de infraestructura compartida.', 'La máquina es precisamente un recurso compartido.'],
  ], 'La cantidad de unidades y su distribución entre dominios de fallo son decisiones distintas.', redundancy),
  q(8, 'Redundancia y dependencias', 'intermedio', '¿Qué aporta la conmutación ante fallos además de mantener una réplica?', [
    ['El cambio de trabajo hacia una alternativa preparada.', 'Para usar la alternativa se necesita detectar el problema y dirigirle trabajo.'],
    ['La garantía de que ningún dato puede perderse.', 'Las garantías de datos dependen del mecanismo y del escenario.'],
    ['La eliminación de cualquier periodo de interrupción.', 'Detección y conmutación pueden consumir tiempo.'],
  ], 'Una réplica existente necesita condiciones y mecanismos que permitan utilizarla.', redundancy),
  q(9, 'Recuperación y decisiones', 'avanzado', 'Dos unidades activas reparten una carga que una sola no puede atender. ¿Qué hay que revisar para soportar la pérdida de una?', [
    ['La capacidad restante frente a las condiciones de servicio requeridas.', 'La unidad disponible puede quedar sobrecargada.'],
    ['Solo el mecanismo de reparto, porque la capacidad no cambia.', 'Perder una unidad reduce la capacidad disponible.'],
    ['Solo que ambas versiones de software tienen el mismo nombre.', 'Eso no demuestra que una unidad pueda atender la carga necesaria.'],
  ], 'La continuidad requiere una alternativa con capacidad utilizable tras el fallo.', redundancy),
  q(10, 'Recuperación y decisiones', 'avanzado', 'La capa de aplicación es activo/activo. ¿Qué puede afirmarse sobre la capa de datos?', [
    ['Hay que analizar por separado sus roles, dependencias y garantías.', 'Las capas pueden utilizar organizaciones distintas.'],
    ['Todas las bases de datos deben aceptar escrituras simultáneamente.', 'La organización de la aplicación no obliga a esa distribución de escrituras.'],
    ['La capa de datos deja de afectar a la disponibilidad.', 'La operación puede seguir necesitando datos para completarse.'],
  ], 'Describe la organización y los requisitos de cada capa, además de su relación.', redundancy),
  q(11, 'Recuperación y decisiones', 'avanzado', 'Una reserva existe, pero le faltan permisos para acceder a los datos. ¿Qué conclusión es válida?', [
    ['Su existencia no demuestra que pueda asumir la operación.', 'La preparación incluye accesos, datos, configuración y capacidad.'],
    ['La conmutación corregirá necesariamente los permisos.', 'Cambiar el destino no concede por sí mismo el acceso necesario.'],
    ['Puede contarse como alternativa completa mientras el proceso arranque.', 'El proceso no puede completar la operación sin el acceso requerido.'],
  ], 'La alternativa debe ser utilizable para el trabajo que necesita asumir.', redundancy),
  q(12, 'Recuperación y decisiones', 'avanzado', 'Un porcentaje por solicitudes mejora, pero un grupo de usuarios sigue fallando. ¿Qué conviene investigar?', [
    ['El comportamiento de la operación por ubicación o grupo relevante, además del agregado.', 'El alcance agregado puede ocultar diferencias entre experiencias.'],
    ['Solo el valor global, porque describe a todos los usuarios individualmente.', 'Un agregado no asegura resultados iguales para cada grupo.'],
    ['Solo aumentar réplicas sin revisar dónde fallan las solicitudes.', 'La causa puede estar en una dependencia o ruta compartida.'],
  ], 'El punto de observación y la segmentación deben corresponder al servicio que interesa evaluar.'),
];

export const availabilityBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: 'Disponibilidad',
  questions,
  presets: [
    {
      id: 'conceptos',
      title: '1 · Operaciones e indicadores',
      description: 'Define el alcance de lo que se observa.',
      questionIds: questions.slice(0, 4).map(q => q.id),
    },
    {
      id: 'aplicacion',
      title: '2 · Redundancia y dependencias',
      description: 'Sigue la operación y sus alternativas.',
      questionIds: questions.slice(4, 8).map(q => q.id),
    },
    {
      id: 'decisiones',
      title: '3 · Recuperación y decisiones',
      description: 'Evalúa capacidad, preparación y alcance de la medición.',
      questionIds: questions.slice(8, 12).map(q => q.id),
    },
    {
      id: 'integrador',
      title: '4 · Repaso integrador',
      description: 'Reúne preguntas ya incluidas en otros quizzes para relacionar los temas de la lección.',
      questionIds: [2, 4, 6, 9, 12].map(n => `${contentId}-${n}`),
    },
  ],
};
