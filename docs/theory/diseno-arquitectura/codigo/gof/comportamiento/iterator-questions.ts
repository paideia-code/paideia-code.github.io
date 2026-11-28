import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-iterator",
  "title": "Iterator",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Qué decisión sigue siendo necesaria?",
  "answers": [
    [
      "Definir qué observa el recorrido si cambia la colección.",
      "El iterador necesita una política ante modificaciones."
    ],
    [
      "Prometer una instantánea consistente por usar Iterator.",
      "La instantánea requiere una garantía adicional."
    ],
    [
      "Exponer todos los nodos internos al consumidor.",
      "Eso vuelve a acoplarlo a la representación."
    ]
  ]
});
