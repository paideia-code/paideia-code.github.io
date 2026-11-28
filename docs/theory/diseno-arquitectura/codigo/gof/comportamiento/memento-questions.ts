import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-memento",
  "title": "Memento",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Qué no resuelve esta instantánea local?",
  "answers": [
    [
      "Restaurar una base distribuida o deshacer correos ya enviados.",
      "Su alcance es el estado capturado del objeto."
    ],
    [
      "Ocultar la representación al cuidador.",
      "La opacidad del memento permite conservar esa separación."
    ],
    [
      "Volver a una versión anterior del borrador bajo las reglas acordadas.",
      "Ese es el uso previsto del ejemplo."
    ]
  ]
});
