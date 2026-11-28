import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-visitor",
  "title": "Visitor",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Qué cambio obliga a revisar los visitantes?",
  "answers": [
    [
      "Añadir un nuevo tipo de lección.",
      "Cada visitante necesita definir qué hace con ese tipo."
    ],
    [
      "Añadir otro visitante sobre los mismos tipos.",
      "Esa variación es la que el patrón facilita."
    ],
    [
      "Cambiar la matrícula de Ana.",
      "La matrícula no altera por sí misma los tipos de la estructura."
    ]
  ]
});
