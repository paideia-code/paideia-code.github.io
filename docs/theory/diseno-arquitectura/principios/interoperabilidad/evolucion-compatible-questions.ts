import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-principios-interoperabilidad-evolucion-compatible",
  "title": "Evolución compatible",
  "source": "https://martinfowler.com/articles/consumerDrivenContracts.html",
  "prompt": "¿Por qué añadir un campo no es siempre compatible?",
  "answers": [
    [
      "Un consumidor puede rechazar campos desconocidos.",
      "La compatibilidad depende de su contrato y comportamiento real."
    ],
    [
      "Porque los campos nuevos siempre cambian todos los valores anteriores.",
      "No es una consecuencia necesaria de añadir un campo."
    ],
    [
      "Porque versionar elimina la necesidad de conocer consumidores.",
      "Una etiqueta de versión no migra consumidores automáticamente."
    ]
  ],
  "bankRevision": 2,
  "followUps": [
    {
      "id": "2",
      "prompt": "Todos los productores dejaron de emitir la versión antigua de un evento. ¿Basta para retirar su lector?",
      "answers": [
        [
          "No: hay que considerar mensajes pendientes, retenidos o que puedan reprocesarse.",
          "La vida de los datos puede superar la de la versión que los produjo."
        ],
        [
          "Sí: la actualización borra automáticamente todos los eventos anteriores.",
          "Actualizar productores no elimina datos ya almacenados."
        ],
        [
          "Sí: cualquier lector nuevo entiende por definición versiones antiguas.",
          "La compatibilidad necesita un acuerdo e implementación concretos."
        ]
      ]
    },
    {
      "id": "3",
      "prompt": "Se añade un estado a una respuesta y un consumidor rechaza estados desconocidos. ¿Cómo evaluarlo?",
      "answers": [
        [
          "Como un cambio potencialmente incompatible para ese consumidor.",
          "El lector tiene una expectativa exhaustiva que el nuevo valor puede romper."
        ],
        [
          "Como compatible siempre que el estado siga siendo un texto.",
          "El tipo no conserva por sí solo los valores esperados."
        ],
        [
          "Como incompatible únicamente si también cambia la URL.",
          "El contrato puede romperse sin cambiar su dirección."
        ]
      ]
    }
  ]
});
