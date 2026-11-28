import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-observer",
  "title": "Observer",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Qué ocurre con una suscripción que nunca se retira?",
  "answers": [
    [
      "Puede retener objetos y seguir recibiendo notificaciones.",
      "El ciclo de vida forma parte del mecanismo."
    ],
    [
      "Se convierte en una cola durable.",
      "Observer local no añade persistencia ni reentrega."
    ],
    [
      "Garantiza que el correo al alumno llegue.",
      "Una notificación local no acredita efectos remotos."
    ]
  ]
});
