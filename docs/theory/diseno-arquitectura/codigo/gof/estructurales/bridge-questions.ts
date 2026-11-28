import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-bridge",
  "title": "Bridge",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Qué dos dimensiones pueden variar?",
  "answers": [
    [
      "El tipo de certificado y su renderizador.",
      "La composición permite combinarlos sin multiplicar subclases."
    ],
    [
      "La identidad del alumno y su contraseña.",
      "Esos datos no representan los ejes de esta colaboración."
    ],
    [
      "Los cupos y el permiso de publicación.",
      "Son reglas distintas al diseño del generador."
    ]
  ]
});
