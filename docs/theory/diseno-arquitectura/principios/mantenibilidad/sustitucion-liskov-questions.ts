import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-principles-sustitucion-liskov",
  "title": "Sustitución de Liskov (LSP)",
  "source": "https://www.cs.cmu.edu/~wing/publications/LiskovWing94.pdf",
  "prompt": "Un motor devuelve pendiente donde se prometía un PDF listo. ¿Qué se rompe?",
  "answers": [
    [
      "La garantía de éxito que utiliza el consumidor.",
      "Conservar el tipo de retorno no basta si cambia su significado."
    ],
    [
      "Necesariamente la sintaxis del lenguaje.",
      "El caso puede compilar y aun así incumplir el contrato."
    ],
    [
      "Solo una preferencia visual.",
      "El consumidor ya no recibe el resultado prometido."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué diferencia puede ser compatible con una sustitución?",
      "answers": [
        [
          "Usar otro algoritmo conservando resultados y garantías del contrato.",
          "La implementación puede variar dentro de lo permitido."
        ],
        [
          "Exigir una condición adicional a entradas que antes eran válidas.",
          "Eso refuerza las precondiciones y puede romper consumidores."
        ],
        [
          "Modificar un valor que el contrato prometía inmutable.",
          "Eso vulnera una propiedad observable del tipo."
        ]
      ]
    }
  ]
});
