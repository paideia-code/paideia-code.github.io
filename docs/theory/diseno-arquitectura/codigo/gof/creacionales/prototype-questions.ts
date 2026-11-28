import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-prototype",
  "title": "Prototype",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Qué requiere copiar una configuración con listas anidadas?",
  "answers": [
    [
      "Definir qué referencias se copian y cuáles se comparten.",
      "Una copia superficial puede conservar referencias mutables compartidas."
    ],
    [
      "Suponer independencia completa por crear otro objeto exterior.",
      "Las referencias internas pueden seguir siendo las mismas."
    ],
    [
      "Copiar también la identidad del certificado emitido.",
      "Una nueva configuración no debe confundirse con un certificado ya emitido."
    ]
  ]
});
