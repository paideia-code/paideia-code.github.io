import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-confiabilidad-consistencia-saga",
  "title": "Saga",
  "source": "https://learn.microsoft.com/en-us/azure/architecture/patterns/saga",
  "answers": [
    [
      "Una operación de negocio que corrige un paso ya confirmado.",
      "Debe diseñarse y también puede fallar."
    ],
    [
      "La desaparición garantizada de toda observación intermedia.",
      "Otras partes pueden haber visto el paso confirmado."
    ],
    [
      "Un rollback global automático de cualquier servicio.",
      "Las transacciones locales no forman esa garantía."
    ]
  ],
  "prompt": "¿Qué representa una compensación en una saga?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Una compensación elimina todas las consecuencias observadas?",
      "answers": [
        [
          "No; es otra operación de negocio con sus propios límites.",
          "No equivale a aislamiento global ni a borrar la historia."
        ],
        [
          "Sí, como si ningún paso hubiera confirmado.",
          "Otros actores pueden haber visto o usado el resultado."
        ],
        [
          "Sí, si se llama rollback en el código.",
          "El nombre no añade esa garantía."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué necesita el coordinador después de reiniciar?",
      "answers": [
        [
          "Estado suficiente para reconocer progreso y continuar sin duplicar acciones.",
          "La recuperación debe decidir qué ya ocurrió."
        ],
        [
          "Solo la lista de nombres de servicios.",
          "No permite conocer resultados comprometidos."
        ],
        [
          "Volver a ejecutar todos los pasos con identidades nuevas.",
          "Puede repetir efectos ya realizados."
        ]
      ]
    }
  ]
});
