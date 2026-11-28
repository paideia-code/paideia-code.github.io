import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-escalabilidad-escalado-vertical",
  "title": "Escalado vertical",
  "source": "https://learn.microsoft.com/en-us/azure/well-architected/performance-efficiency/scale-partition",
  "answers": [
    [
      "Cuando la memoria limita el trabajo y la medición confirma el beneficio.",
      "El recurso añadido debe responder al cuello de botella."
    ],
    [
      "Cuando el retraso proviene exclusivamente de un proveedor externo.",
      "Más memoria no reduce por sí misma esa espera."
    ],
    [
      "Cuando queremos garantizar tolerancia a la caída de la única instancia.",
      "Aumentar su tamaño no crea redundancia."
    ]
  ],
  "prompt": "¿Cuándo tiene sentido añadir memoria bajo los supuestos del ejemplo?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Más núcleos reducen siempre el tiempo de una operación secuencial?",
      "answers": [
        [
          "No; depende del paralelismo y del recurso limitante.",
          "Una operación puede seguir usando un solo hilo de cálculo."
        ],
        [
          "Sí, en proporción exacta al número de núcleos.",
          "No existe esa garantía general."
        ],
        [
          "Sí, aunque la espera sea de red.",
          "Ese recurso puede seguir dominando."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué decisión operativa debe incluirse?",
      "answers": [
        [
          "Cómo realizar el cambio y qué interrupción puede introducir.",
          "La capacidad nueva tiene un proceso de transición."
        ],
        [
          "Solo el nuevo nombre comercial de la instancia.",
          "No describe continuidad ni rendimiento."
        ],
        [
          "Que aumentar tamaño crea otra copia independiente.",
          "Redimensionar no implica redundancia."
        ]
      ]
    }
  ]
});
