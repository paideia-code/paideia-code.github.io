import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-mediator",
  "title": "Mediator",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Qué riesgo debe vigilarse?",
  "answers": [
    [
      "Que el mediador acumule reglas ajenas a la coordinación.",
      "Reducir referencias entre paneles no justifica concentrar todo el negocio."
    ],
    [
      "Que los paneles compartan un contrato de notificación.",
      "Ese contrato permite desacoplar sus referencias concretas."
    ],
    [
      "Que el mediador no conozca la contraseña del alumno.",
      "La coordinación del editor no necesita ese secreto."
    ]
  ]
});
