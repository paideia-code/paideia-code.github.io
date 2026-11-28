import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-facade",
  "title": "Facade",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Qué mantiene la fachada?",
  "answers": [
    [
      "Una entrada sencilla que coordina el subsistema.",
      "Los detalles siguen delegados en sus colaboradores."
    ],
    [
      "Una garantía automática de transacción distribuida.",
      "Una interfaz sencilla no añade atomicidad entre servicios."
    ],
    [
      "El permiso de saltarse la elegibilidad.",
      "La simplificación debe conservar las reglas del caso de uso."
    ]
  ]
});
