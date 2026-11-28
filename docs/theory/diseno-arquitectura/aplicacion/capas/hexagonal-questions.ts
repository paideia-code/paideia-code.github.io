import type {Level, Question, QuestionBank} from '@site/src/lib/learning/types';

const source = 'https://alistair.cockburn.us/hexagonal-architecture';
const contentId = 'design-hexagonal';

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
  q(1, 'Aplicación, puertos y adaptadores', 'básico', '¿Qué frontera destaca la arquitectura hexagonal?', [
    ['La que separa la aplicación de los mecanismos externos con los que interactúa.', 'Los adaptadores traducen las interacciones a través de puertos.'],
    ['La que obliga a desplegar cada módulo en una máquina distinta.', 'La distribución del despliegue es otra decisión.'],
    ['La que exige seis componentes conectados en círculo.', 'El número de lados del dibujo no fija la cantidad de componentes.'],
  ], 'Puertos y adaptadores organiza la relación entre interior y exterior de la aplicación.'),
  q(2, 'Aplicación, puertos y adaptadores', 'básico', '¿Qué representa un puerto de salida?', [
    ['El contrato de una capacidad que necesita la aplicación.', 'La implementación concreta puede suministrarse mediante un adaptador.'],
    ['Una conexión de red obligatoria hacia otro servidor.', 'Un puerto arquitectónico puede ser un contrato entre objetos del mismo proceso.'],
    ['La biblioteca concreta de la base de datos.', 'Esa biblioteca pertenece al mecanismo que utiliza un adaptador.'],
  ], 'La palabra puerto describe una conversación con propósito, expresada mediante un contrato.'),
  q(3, 'Aplicación, puertos y adaptadores', 'básico', '¿Qué hace un adaptador de entrada HTTP?', [
    ['Prepara la interacción HTTP e invoca una operación de la aplicación.', 'Traduce entre el mecanismo externo y la entrada de la aplicación.'],
    ['Implementa necesariamente el almacenamiento de la operación.', 'La persistencia corresponde a una necesidad de salida y su adaptador.'],
    ['Define todas las reglas que deben compartir las distintas entradas.', 'Las reglas comunes deben poder reutilizarse desde las operaciones de la aplicación.'],
  ], 'El adaptador HTTP conserva las responsabilidades de su formato y conecta con un caso de uso.'),
  q(4, 'Aplicación, puertos y adaptadores', 'intermedio', '¿Cuál puede ser una forma válida de expresar un puerto de entrada?', [
    ['Un método público que ofrece un caso de uso con un contrato claro.', 'La forma concreta depende del lenguaje y del diseño.'],
    ['Únicamente una interfaz con una clase adicional por cada operación.', 'El estilo no impone esa cantidad de piezas para todos los casos.'],
    ['Únicamente una ruta HTTP accesible desde Internet.', 'La operación también puede invocarse desde otras entradas.'],
  ], 'El contrato y el propósito del puerto importan más que una forma única de implementarlo.'),
  q(5, 'Recorrido y dependencias', 'intermedio', 'Se añade la inscripción mediante un archivo a una aplicación que ya recibe HTTP. ¿Qué diseño permite reutilizar sus reglas?', [
    ['Un adaptador de archivo que invoca la misma operación de inscripción.', 'La entrada cambia y la operación de la aplicación conserva sus reglas.'],
    ['Copiar las reglas del controlador HTTP al lector del archivo.', 'La duplicación dificulta mantener una sola definición de las reglas.'],
    ['Hacer que el lector construya obligatoriamente una petición HTTP interna.', 'Compartir el caso de uso permite reutilizarlo sin depender del formato HTTP.'],
  ], 'Varias entradas pueden iniciar la misma operación a través de un puerto.'),
  q(6, 'Recorrido y dependencias', 'intermedio', 'El caso de uso solicita guardar una inscripción mediante un puerto. ¿Qué conoce el adaptador SQL?', [
    ['El contrato del puerto que implementa y el mecanismo SQL que utiliza.', 'El adaptador conecta el contrato de la aplicación con una tecnología.'],
    ['Solo el controlador HTTP que inició la operación.', 'La persistencia debe funcionar también para otras formas de entrada.'],
    ['Solo la biblioteca SQL; no necesita conocer el contrato de la aplicación.', 'Necesita implementar la capacidad acordada con la aplicación.'],
  ], 'El adaptador traduce entre dos lados y necesita conocer el contrato que satisface.'),
  q(7, 'Recorrido y dependencias', 'intermedio', 'Durante la ejecución, el caso de uso llama al adaptador SQL. ¿Qué dependencia del código mantiene el límite descrito?', [
    ['El caso de uso conoce el puerto y el adaptador SQL implementa ese puerto.', 'La llamada en ejecución puede resolverse sin importar la biblioteca SQL en el caso de uso.'],
    ['El caso de uso importa los tipos SQL para identificar al adaptador.', 'Eso introduce la tecnología de persistencia en el interior.'],
    ['El puerto depende del controlador HTTP para seleccionar la tabla.', 'Acoplaría el contrato de salida a una forma concreta de entrada.'],
  ], 'El flujo de ejecución y las dependencias del código describen relaciones diferentes.'),
  q(8, 'Recorrido y dependencias', 'intermedio', '¿Qué responsabilidad conecta un puerto con su adaptador concreto al iniciar la aplicación?', [
    ['La configuración de arranque que compone las colaboraciones.', 'Ahí puede elegirse la implementación que recibirá el caso de uso.'],
    ['Cada regla del negocio al consultar directamente la biblioteca SQL.', 'Eso haría que las reglas conocieran el detalle que se busca aislar.'],
    ['La solicitud HTTP, enviando el nombre de la clase interna.', 'El cliente externo no debe decidir esa composición interna.'],
  ], 'La composición permite entregar implementaciones sin fijarlas dentro de las reglas.'),
  q(9, 'Límites y decisiones', 'avanzado', 'Un adaptador en memoria implementa el mismo puerto que uno SQL. ¿Qué debes considerar al usarlo para una operación real?', [
    ['Sus garantías de durabilidad y concurrencia frente a lo que exige la operación.', 'Compartir el contrato necesita acompañarse de garantías adecuadas al contexto.'],
    ['Solo que ambos métodos devuelven Promise<void>.', 'La firma por sí sola no demuestra que las garantías sean suficientes.'],
    ['Que usar memoria elimina cualquier necesidad de revisar reglas.', 'La operación conserva sus reglas y requisitos.'],
  ], 'Sustituir la tecnología exige revisar las condiciones bajo las que cumple el contrato.'),
  q(10, 'Límites y decisiones', 'avanzado', 'Una carpeta dominio importa entidades de la biblioteca SQL. ¿Qué conviene revisar?', [
    ['Si los tipos de persistencia están atravesando el límite de la aplicación.', 'Las dependencias reales permiten evaluar el aislamiento descrito.'],
    ['Solo si se dibujó un hexágono en la documentación.', 'El dibujo no modifica las dependencias del código.'],
    ['Solo mover los mismos archivos a una carpeta llamada core.', 'Cambiar el nombre de la carpeta conserva los mismos imports.'],
  ], 'Los nombres y las carpetas deben corresponder a límites sostenidos por el código.'),
  q(11, 'Límites y decisiones', 'avanzado', '¿Qué decisión sigue pendiente después de adoptar puertos y adaptadores?', [
    ['Cómo garantizar reglas de la operación ante cambios concurrentes.', 'El estilo organiza dependencias, pero esas garantías requieren decisiones adicionales.'],
    ['Si la aplicación tendrá exactamente seis adaptadores.', 'El estilo no fija esa cantidad.'],
    ['Si hay que sustituir todos los métodos por llamadas de red.', 'Los contratos pueden utilizarse dentro del mismo proceso.'],
  ], 'Los límites arquitectónicos deben acompañarse de decisiones sobre comportamiento y datos.'),
  q(12, 'Límites y decisiones', 'avanzado', '¿Cómo evaluarías aplicar arquitectura hexagonal a una aplicación pequeña?', [
    ['Identificando qué reglas o entradas conviene aislar y cuánto cuestan las piezas añadidas.', 'Los límites deben responder a responsabilidades y necesidades concretas.'],
    ['Añadiendo el máximo número de capas para anticipar todas las integraciones.', 'Las capas y conversiones también introducen complejidad.'],
    ['Exigiendo microservicios antes de diseñar los puertos.', 'La organización interna puede aplicarse dentro de un monolito.'],
  ], 'El beneficio de aislar mecanismos debe contrastarse con el coste de contratos y adaptadores.'),
];

export const hexagonalBank: QuestionBank = {
  id: contentId,
  revision: 1,
  contentId,
  title: 'Hexagonal',
  questions,
  presets: [
    {
      id: 'conceptos',
      title: '1 · Aplicación, puertos y adaptadores',
      description: 'Distingue las responsabilidades de cada parte.',
      questionIds: questions.slice(0, 4).map(q => q.id),
    },
    {
      id: 'aplicacion',
      title: '2 · Recorrido y dependencias',
      description: 'Sigue una operación y la composición de sus piezas.',
      questionIds: questions.slice(4, 8).map(q => q.id),
    },
    {
      id: 'decisiones',
      title: '3 · Límites y decisiones',
      description: 'Revisa garantías y el coste de los límites.',
      questionIds: questions.slice(8, 12).map(q => q.id),
    },
    {
      id: 'integrador',
      title: '4 · Repaso integrador',
      description: 'Reutiliza preguntas anteriores para conectar las ideas.',
      questionIds: [2, 5, 7, 9, 11].map(n => `${contentId}-${n}`),
    },
  ],
};
