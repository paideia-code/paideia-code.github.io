import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-composite",
  "title": "Composite",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Cómo calcula el cliente la duración del programa?",
  "answers": [
    [
      "Invoca la operación común en la raíz.",
      "Los compuestos delegan y combinan los resultados."
    ],
    [
      "Accede a los campos privados de todas las hojas.",
      "Eso expone la estructura que el contrato pretende encapsular."
    ],
    [
      "Da por hecho que una hoja puede añadir hijos.",
      "No todas las operaciones del contenedor son válidas en una hoja."
    ]
  ]
});
