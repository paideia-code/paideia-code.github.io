import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-confiabilidad-control-concurrencia",
  "title": "Control de concurrencia",
  "source": "https://www.postgresql.org/docs/current/transaction-iso.html",
  "answers": [
    [
      "Reevaluar el estado y aplicar la política de conflicto acordada.",
      "El cupo puede haberse agotado durante la operación."
    ],
    [
      "Confirmar usando la lectura antigua.",
      "Eso ignora el cambio concurrente."
    ],
    [
      "Reenviar efectos externos sin revisar su identidad.",
      "El reintento podría duplicarlos."
    ]
  ],
  "prompt": "¿Qué debe hacer quien encuentra un conflicto de versión?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué evita un control de versión optimista?",
      "answers": [
        [
          "Confirmar silenciosamente una modificación basada en una versión reemplazada.",
          "El conflicto obliga a decidir qué hacer con el estado nuevo."
        ],
        [
          "La necesidad de comprobar reglas de negocio.",
          "Las reglas deben reevaluarse."
        ],
        [
          "Todo conflicto entre operaciones para siempre.",
          "Detectarlo no impide que ocurra."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué coste tiene retener un bloqueo durante una llamada remota?",
      "answers": [
        [
          "Puede aumentar esperas y prolongar la contención.",
          "La duración externa retiene el recurso protegido."
        ],
        [
          "Garantiza que la llamada remota forme parte del rollback.",
          "La red no incorpora ese efecto a la transacción."
        ],
        [
          "Elimina los fallos parciales.",
          "Pueden seguir existiendo dos resultados distintos."
        ]
      ]
    }
  ]
});
