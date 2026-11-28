import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-strategy",
  "title": "Strategy",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Cuándo encaja Strategy?",
  "answers": [
    [
      "Cuando queremos intercambiar el algoritmo de ordenación.",
      "El contexto delega en la política elegida."
    ],
    [
      "Cuando necesitamos guardar una inscripción atómicamente.",
      "Eso requiere garantías de persistencia."
    ],
    [
      "Cuando queremos saltarnos los permisos de lectura.",
      "Cambiar un algoritmo no cambia la política de acceso."
    ]
  ]
});
