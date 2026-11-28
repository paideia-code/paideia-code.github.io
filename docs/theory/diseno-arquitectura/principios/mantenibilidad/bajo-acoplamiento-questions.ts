import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const source = 'https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles';
const contentId = 'design-loose-coupling';

function q(
  number: number,
  topic: string,
  level: Level,
  prompt: string,
  answers: [string, string][],
  explanation: string,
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
  q(1, 'Dependencias y contratos', 'básico', '¿Qué busca el principio de bajo acoplamiento?', [
    ['Limitar el conocimiento que las partes necesitan para colaborar.', 'Un límite útil reduce la dependencia de detalles ajenos.'],
    ['Separar cada función en un módulo distinto.', 'La cantidad de módulos no indica cuánto necesitan conocer unos de otros.'],
    ['Eliminar las llamadas entre módulos.', 'Las partes pueden colaborar mediante contratos explícitos.'],
  ], 'El objetivo es controlar las dependencias que amplían el efecto de los cambios.'),
  q(2, 'Dependencias y contratos', 'básico', '¿Qué describe un contrato entre dos módulos?', [
    ['Las operaciones, datos, resultados y errores relevantes que acuerdan.', 'El contrato expresa cómo colaboran y qué significado tiene esa colaboración.'],
    ['Todos los detalles internos de ambos módulos.', 'Exponer esos detalles hace que el consumidor necesite conocer más de lo necesario.'],
    ['Solo el nombre público de cada método.', 'Los tipos y el significado de los resultados también afectan al consumidor.'],
  ], 'La estabilidad de un contrato incluye su significado, además de su forma.'),
  q(3, 'Dependencias y contratos', 'intermedio', 'Una interfaz devuelve directamente tipos del SDK externo. ¿Qué dependencia conserva el consumidor?', [
    ['Necesita conocer los tipos del proveedor que atraviesan el contrato.', 'La interfaz mantiene detalles externos visibles para quien la utiliza.'],
    ['Solo depende de datos propios de la aplicación.', 'Los tipos descritos pertenecen al SDK externo.'],
    ['Ninguna dependencia, porque utiliza una interfaz.', 'Una interfaz puede seguir exponiendo detalles de otro componente.'],
  ], 'La existencia de una interfaz no garantiza que se haya aislado el contrato externo.'),
  q(4, 'Dependencias y contratos', 'básico', '¿Qué permite el encapsulamiento en una colaboración estable?', [
    ['Cambiar detalles internos respetando el contrato externo.', 'El consumidor puede seguir utilizando lo que el contrato promete.'],
    ['Cambiar el significado de cualquier resultado sin revisar consumidores.', 'Un cambio de significado puede romper el contrato aunque mantenga los tipos.'],
    ['Evitar definir qué errores puede recibir el consumidor.', 'Los errores relevantes forman parte de la colaboración acordada.'],
  ], 'Ocultar detalles internos resulta útil cuando las partes pueden apoyarse en el contrato.'),
  q(5, 'Límites en un caso', 'intermedio', 'En el ejemplo de pagos, el proveedor renombra un campo de su solicitud. El contrato propio sigue igual. ¿Dónde concentrarías el ajuste?', [
    ['En el adaptador que traduce al contrato del proveedor.', 'Ese adaptador concentra el formato externo.'],
    ['En todas las reglas que calculan el importe de un pedido.', 'El cambio descrito afecta al formato de integración, no al cálculo del importe.'],
    ['En el consumidor, añadiendo el nuevo nombre externo a su contrato.', 'Eso volvería a introducir el detalle externo en el consumidor.'],
  ], 'Un límite útil mantiene las traducciones externas en la responsabilidad que las conoce.'),
  q(6, 'Límites en un caso', 'intermedio', 'Cambia la regla de negocio que calcula el total, pero el proveedor mantiene su contrato. ¿Qué responsabilidad debe revisarse primero?', [
    ['La que calcula el importe del pedido.', 'La regla pertenece al cálculo del negocio.'],
    ['El adaptador, porque cualquier cambio de pagos pertenece a él.', 'El adaptador traduce la integración; no concentra todas las reglas relacionadas con pagos.'],
    ['La interfaz externa del SDK, para reflejar la regla del negocio.', 'El proveedor no ha cambiado su contrato y la regla es propia de la aplicación.'],
  ], 'Identificar el motivo del cambio ayuda a ubicar la responsabilidad afectada.'),
  q(7, 'Límites en un caso', 'intermedio', 'Dos módulos consultan y modifican directamente las mismas tablas. ¿Qué conviene revisar?', [
    ['Qué reglas y formatos compartidos obligan a coordinar sus cambios.', 'El acceso compartido puede crear dependencias aunque no existan llamadas directas.'],
    ['Solo si sus nombres de carpetas son distintos.', 'La separación de carpetas no describe el conocimiento compartido.'],
    ['Solo las llamadas entre ambos; las tablas quedan fuera del análisis.', 'Los datos compartidos también pueden condicionar la evolución de los módulos.'],
  ], 'Las dependencias pueden aparecer mediante datos o estado compartido.'),
  q(8, 'Límites en un caso', 'intermedio', 'Un módulo recibe una pasarela de pagos desde su configuración. ¿Qué queda por evaluar?', [
    ['Si el contrato recibido expresa la capacidad necesaria sin filtrar detalles externos.', 'Entregar la dependencia desde fuera no decide por sí solo la calidad de su contrato.'],
    ['Únicamente si la dependencia fue creada con una clase.', 'La forma de construcción no basta para evaluar el límite.'],
    ['Nada: recibir la dependencia demuestra bajo acoplamiento.', 'La inyección y el diseño del contrato son decisiones distintas.'],
  ], 'La inyección de dependencias permite suministrar una colaboración; el contrato todavía debe diseñarse.'),
  q(9, 'Costes y decisiones', 'avanzado', 'Una colaboración pequeña es estable y fácil de entender. ¿Cómo evaluarías añadir varias interfaces y adaptadores?', [
    ['Comparando el cambio que se quiere aislar con el coste de las piezas nuevas.', 'El límite debe responder a una necesidad reconocible.'],
    ['Añadiéndolos siempre para preparar cualquier cambio imaginable.', 'Las piezas adicionales también tienen un coste de comprensión y mantenimiento.'],
    ['Descartándolos siempre, porque las colaboraciones pequeñas nunca evolucionan.', 'El tamaño actual no elimina la necesidad de evaluar sus dependencias.'],
  ], 'La simplicidad y el aislamiento deben valorarse en el contexto concreto.'),
  q(10, 'Costes y decisiones', 'avanzado', 'Una nueva implementación respeta las firmas del contrato, pero devuelve un cobro pendiente donde se prometía uno confirmado. ¿Qué ocurre?', [
    ['Ha cambiado el significado del resultado y debe revisarse el contrato.', 'La promesa de confirmación afecta a lo que el consumidor puede hacer después.'],
    ['Es sustituible sin revisión porque los tipos coinciden.', 'La compatibilidad de tipos no garantiza el significado acordado.'],
    ['Basta con cambiar el nombre de la clase adaptadora.', 'El nombre no corrige una diferencia de comportamiento.'],
  ], 'Un contrato expresa comportamiento y garantías relevantes para la operación.'),
  q(11, 'Costes y decisiones', 'avanzado', 'Cambiar un proveedor solo exige modificar su adaptador. ¿Qué falta comprobar antes de considerar adecuada la sustitución?', [
    ['Que sus errores, tiempos y garantías satisfacen el contrato necesario.', 'Una sustitución debe cumplir las condiciones que usa la aplicación.'],
    ['Solo que el nuevo adaptador tiene menos líneas.', 'El tamaño del código no demuestra compatibilidad de comportamiento.'],
    ['Nada más, porque los consumidores no fueron modificados.', 'No cambiar consumidores no demuestra que sus supuestos sigan siendo válidos.'],
  ], 'Reducir cambios de código y conservar el comportamiento son comprobaciones relacionadas pero distintas.'),
  q(12, 'Costes y decisiones', 'avanzado', 'Un equipo separa responsabilidades que cambian juntas y ahora necesita coordinar muchas llamadas. ¿Qué conviene reconsiderar?', [
    ['La cohesión de los módulos y los límites entre ellos.', 'Agrupar responsabilidades relacionadas puede reducir conversaciones innecesarias.'],
    ['Solo añadir interfaces a cada llamada existente.', 'Eso conserva la división que está provocando la coordinación excesiva.'],
    ['Reducir el tamaño de los archivos sin revisar responsabilidades.', 'El tamaño de los archivos no corrige por sí solo los límites del diseño.'],
  ], 'La cohesión y el acoplamiento se evalúan juntos al repartir responsabilidades.'),
];

export const looseCouplingBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: 'Bajo acoplamiento',
  questions,
  presets: [
    {
      id: 'conceptos',
      title: '1 · Dependencias y contratos',
      description: 'Reconoce qué comparten dos módulos.',
      questionIds: questions.slice(0, 4).map(q => q.id),
    },
    {
      id: 'aplicacion',
      title: '2 · Límites en un caso',
      description: 'Identifica dónde debe quedar cada cambio.',
      questionIds: questions.slice(4, 8).map(q => q.id),
    },
    {
      id: 'decisiones',
      title: '3 · Costes y decisiones',
      description: 'Evalúa contratos, sustituciones y complejidad.',
      questionIds: questions.slice(8, 12).map(q => q.id),
    },
    {
      id: 'integrador',
      title: '4 · Repaso integrador',
      description: 'Reutiliza preguntas anteriores para conectar las ideas.',
      questionIds: [3, 5, 8, 10, 12].map(n => `${contentId}-${n}`),
    },
  ],
};
