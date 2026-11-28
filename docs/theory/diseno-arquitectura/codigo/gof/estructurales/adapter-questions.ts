import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-adapter",
  "title": "Adapter",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Qué queda concentrado en el adaptador?",
  "answers": [
    [
      "La traducción entre los contratos.",
      "El consumidor puede seguir usando su contrato esperado."
    ],
    [
      "La decisión de si Ana terminó el curso.",
      "Esa regla pertenece al caso de uso, no a la traducción técnica."
    ],
    [
      "Todas las reglas de publicación.",
      "Añadir reglas ajenas mezclaría responsabilidades."
    ]
  ]
});
