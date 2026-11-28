import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-rendimiento-flyweight",
  "title": "Flyweight",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Qué estado puede compartirse?",
  "answers": [
    [
      "La descripción del icono independiente de la tarjeta.",
      "Ese estado intrínseco es común y estable."
    ],
    [
      "La selección mutable de una tarjeta.",
      "Compartirla mezclaría contextos independientes."
    ],
    [
      "La posición de cada tarjeta como si fuera idéntica.",
      "La posición es estado extrínseco del contexto."
    ]
  ]
});
