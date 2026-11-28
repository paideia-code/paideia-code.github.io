import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-decorator",
  "title": "Decorator",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Qué puede cambiar al invertir los decoradores?",
  "answers": [
    [
      "El comportamiento y qué parte del trabajo se mide.",
      "Las capas se ejecutan en un orden concreto."
    ],
    [
      "Nada, el patrón hace conmutativas todas las operaciones.",
      "Las responsabilidades añadidas pueden depender del orden."
    ],
    [
      "La condición de finalización del curso automáticamente.",
      "Esa regla no cambia por envolver el generador."
    ]
  ]
});
