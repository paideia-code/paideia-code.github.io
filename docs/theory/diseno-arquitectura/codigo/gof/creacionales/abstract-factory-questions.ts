import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-abstract-factory",
  "title": "Abstract Factory",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Qué selecciona una fábrica concreta en este ejemplo?",
  "answers": [
    [
      "Una familia compatible de productos.",
      "Renderizador y plantilla pertenecen a la misma variante."
    ],
    [
      "Solo el texto del alumno.",
      "Los datos del certificado no constituyen la familia de productos."
    ],
    [
      "El número de cupos del curso.",
      "La creación de productos no controla inscripciones."
    ]
  ]
});
