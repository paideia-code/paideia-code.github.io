import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-singleton",
  "title": "Singleton",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Cuántas instancias podría haber entre dos procesos?",
  "answers": [
    [
      "Dos, una por proceso.",
      "La unicidad local no implica una instancia global distribuida."
    ],
    [
      "Una necesariamente en toda la plataforma.",
      "El patrón no coordina procesos independientes."
    ],
    [
      "Ninguna dependencia compartida.",
      "El acceso compartido sigue siendo una dependencia."
    ]
  ]
});
