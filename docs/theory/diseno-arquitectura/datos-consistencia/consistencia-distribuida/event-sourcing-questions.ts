import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-confiabilidad-consistencia-event-sourcing",
  "title": "Event Sourcing",
  "source": "https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing",
  "answers": [
    [
      "Los eventos persistidos son la fuente autoritativa del estado.",
      "La fila actual puede ser una proyección reconstruible."
    ],
    [
      "Que todo mensaje use formato JSON.",
      "El formato no determina el modelo de persistencia."
    ],
    [
      "Que ya no haga falta coordinar escrituras.",
      "Las invariantes siguen requiriendo control de concurrencia."
    ]
  ],
  "prompt": "¿Qué distingue Event Sourcing de publicar un mensaje tras actualizar una fila?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué papel tiene una instantánea en este diseño?",
      "answers": [
        [
          "Acelerar la reconstrucción de un estado derivado de la historia.",
          "Debe relacionarse con una versión o posición conocida."
        ],
        [
          "Reemplazar sin más todo contrato de eventos antiguos.",
          "La historia sigue necesitando interpretación."
        ],
        [
          "Garantizar que dos escritores nunca compitan.",
          "La escritura necesita coordinación de versión."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué debe resolver la evolución del esquema de eventos?",
      "answers": [
        [
          "Cómo interpretar de forma consistente hechos ya guardados.",
          "El historial puede durar más que una implementación."
        ],
        [
          "Solo renombrar las clases actuales.",
          "Los datos antiguos no se actualizan por ese nombre."
        ],
        [
          "Borrar la proyección para borrar también toda historia.",
          "Proyección e historial autoritativo tienen papeles distintos."
        ]
      ]
    }
  ]
});
