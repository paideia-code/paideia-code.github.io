import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-resiliencia-bulkhead",
  "title": "Bulkhead",
  "source": "https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead",
  "answers": [
    [
      "Un grupo puede saturarse aunque otro tenga capacidad libre.",
      "El aislamiento intercambia utilización global por contención del impacto."
    ],
    [
      "Todos los grupos comparten capacidad ilimitada.",
      "El patrón establece fronteras y límites."
    ],
    [
      "Ya no existen dependencias compartidas posibles.",
      "La separación debe analizar el recorrido completo."
    ]
  ],
  "prompt": "¿Qué compromiso aparece al reservar recursos por grupo?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué demuestra separar solo el pool de hilos?",
      "answers": [
        [
          "Que existe un límite sobre ese recurso, no sobre todos los demás.",
          "Memoria y dependencias comunes pueden seguir propagando fallos."
        ],
        [
          "Que ningún documento puede agotar memoria.",
          "Hace falta otro límite."
        ],
        [
          "Que el proceso nunca puede caer.",
          "El alcance no es universal."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué se sacrifica al reservar capacidad por grupo?",
      "answers": [
        [
          "Parte de la flexibilidad de uso global en favor de aislamiento.",
          "Puede quedar capacidad libre donde no se necesita."
        ],
        [
          "Toda posibilidad de procesar en paralelo.",
          "Los grupos pueden ejecutar trabajo simultáneamente."
        ],
        [
          "La necesidad de observar saturación.",
          "El dimensionamiento sigue requiriendo señales."
        ]
      ]
    }
  ]
});
