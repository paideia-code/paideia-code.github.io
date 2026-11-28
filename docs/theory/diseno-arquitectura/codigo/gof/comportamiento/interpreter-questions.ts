import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-interpreter",
  "title": "Interpreter",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Qué conviene cuando la gramática crece mucho?",
  "answers": [
    [
      "Reevaluar la representación y usar herramientas de análisis apropiadas.",
      "Muchas clases por regla pueden volver costoso este enfoque."
    ],
    [
      "Ejecutar el texto del usuario como código sin restricciones.",
      "El pequeño lenguaje debe conservar límites y semántica controlada."
    ],
    [
      "Mezclar las reglas con los permisos de matrícula.",
      "Filtrar fichas públicas no sustituye la autorización de lecciones."
    ]
  ]
});
