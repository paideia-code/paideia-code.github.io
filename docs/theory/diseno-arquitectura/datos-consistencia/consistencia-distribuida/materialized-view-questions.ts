import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-rendimiento-materialized-view",
  "title": "Materialized View",
  "source": "https://learn.microsoft.com/en-us/azure/architecture/patterns/materialized-view",
  "answers": [
    [
      "Definir cuánto retraso se admite y cómo se detecta y recupera.",
      "El lector puede observar un estado derivado anterior."
    ],
    [
      "Que todo dato derivado sea siempre instantáneo.",
      "La actualización asíncrona permite desfase."
    ],
    [
      "Que los eventos sean necesariamente la única fuente de verdad.",
      "La vista puede derivarse de otros modelos de persistencia."
    ]
  ],
  "prompt": "¿Qué necesita definir una proyección actualizada de forma asíncrona?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "Una proyección suma una inscripción por evento. ¿Qué debe prever?",
      "answers": [
        [
          "Entregas repetidas y una forma de evitar contarlas dos veces.",
          "La entrega al menos una vez permite duplicados."
        ],
        [
          "Que el broker siempre elimina cualquier duplicado.",
          "Esa garantía no se deduce del patrón."
        ],
        [
          "Que repetir el incremento es idempotente.",
          "Dos incrementos cambian el resultado dos veces."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué hace viable reconstruir una vista?",
      "answers": [
        [
          "Disponer de fuentes suficientes y un procedimiento para regenerar su significado.",
          "No basta con saber que la vista es derivada."
        ],
        [
          "Guardar solo la vista actual y borrar todas sus fuentes.",
          "Eso puede impedir regenerar los datos perdidos."
        ],
        [
          "Usar necesariamente Event Sourcing en todo el sistema.",
          "Existen vistas derivadas de datos actuales y otros mecanismos."
        ]
      ]
    }
  ]
});
