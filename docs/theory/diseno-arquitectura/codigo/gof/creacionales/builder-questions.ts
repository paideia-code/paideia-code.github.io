import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-builder",
  "title": "Builder",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Cuándo conviene comprobar los datos obligatorios?",
  "answers": [
    [
      "Antes de entregar el certificado construido.",
      "Así el resultado cumple el contrato de construcción."
    ],
    [
      "Solo después de enviarlo al alumno.",
      "Sería demasiado tarde para impedir un resultado incompleto."
    ],
    [
      "Nunca, porque usar Builder valida automáticamente.",
      "La validación debe implementarse; el patrón no la añade solo."
    ]
  ]
});
