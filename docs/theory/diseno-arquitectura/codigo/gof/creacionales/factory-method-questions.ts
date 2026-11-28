import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-factory-method",
  "title": "Factory Method",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Dónde varía el producto concreto?",
  "answers": [
    [
      "En el método de creación redefinido por la subclase.",
      "Ese punto de extensión caracteriza Factory Method."
    ],
    [
      "En cada consumidor del documento.",
      "Eso vuelve a dispersar el conocimiento de clases concretas."
    ],
    [
      "En una clave de idempotencia.",
      "La clave reconoce solicitudes repetidas, no decide tipos de documento."
    ]
  ]
});
