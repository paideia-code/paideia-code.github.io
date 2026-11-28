import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-proxy",
  "title": "Proxy",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Qué necesita esta variante de protección?",
  "answers": [
    [
      "Que el control no pueda eludirse y use permisos vigentes.",
      "La estructura del proxy necesita un límite de seguridad efectivo."
    ],
    [
      "Confiar en que la URL de la lección sea secreta.",
      "Conocer una dirección no concede ni impide permisos."
    ],
    [
      "Asumir que cualquier proxy autentica usuarios.",
      "Las variantes remota o virtual no incorporan ese control automáticamente."
    ]
  ]
});
