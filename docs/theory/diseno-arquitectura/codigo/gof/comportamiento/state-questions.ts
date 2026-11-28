import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-state",
  "title": "State",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Qué aporta representar estados?",
  "answers": [
    [
      "Hacer explícitos comportamientos y transiciones válidas.",
      "Las reglas y su persistencia deben implementarse."
    ],
    [
      "Eliminar la necesidad de validar la publicación.",
      "El patrón organiza esa validación, no la reemplaza."
    ],
    [
      "Evitar toda carrera entre dos procesos.",
      "La concurrencia persistente requiere coordinación adicional."
    ]
  ]
});
