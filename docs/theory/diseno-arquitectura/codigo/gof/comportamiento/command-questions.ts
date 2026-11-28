import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-command",
  "title": "Command",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Qué hace falta para ofrecer deshacer?",
  "answers": [
    [
      "Diseñar la información y las condiciones de reversión.",
      "Representar una petición no la vuelve reversible automáticamente."
    ],
    [
      "Solo llamar ejecutar dos veces.",
      "Repetir puede aplicar otra vez el efecto."
    ],
    [
      "Un nombre de clase terminado en Command.",
      "El nombre no define cómo recuperar el estado previo."
    ]
  ]
});
