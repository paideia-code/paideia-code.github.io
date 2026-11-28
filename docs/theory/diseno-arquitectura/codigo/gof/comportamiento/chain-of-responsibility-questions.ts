import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-chain-of-responsibility",
  "title": "Chain of Responsibility",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Qué exige el final de la cadena?",
  "answers": [
    [
      "Definir qué sucede si nadie atiende la solicitud.",
      "El recorrido puede finalizar sin encontrar un receptor."
    ],
    [
      "Suponer que siempre habrá un receptor.",
      "La configuración puede dejar casos sin manejar."
    ],
    [
      "Ejecutar todos los receptores aunque uno haya respondido.",
      "El contrato del recorrido debe decidir cuándo detenerse."
    ]
  ]
});
