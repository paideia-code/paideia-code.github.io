import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-confiabilidad-consistencia-idempotent-receiver",
  "title": "Idempotent Receiver",
  "source": "https://www.enterpriseintegrationpatterns.com/patterns/messaging/IdempotentReceiver.html",
  "answers": [
    [
      "Registrar el mensaje y el cambio en una garantía coordinada.",
      "Un fallo no debe separar ambos resultados."
    ],
    [
      "Guardar el identificador solo en memoria de un proceso.",
      "Un reinicio pierde ese historial."
    ],
    [
      "Suponer que la cola jamás reentrega.",
      "La premisa del patrón contempla entregas repetidas."
    ]
  ],
  "prompt": "¿Qué permite reconocer una segunda entrega sin repetir el cambio local?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Por qué consultar un historial antes del efecto puede ser insuficiente?",
      "answers": [
        [
          "Dos receptores pueden leer la ausencia al mismo tiempo.",
          "La consulta y la decisión necesitan coordinación."
        ],
        [
          "Porque todo historial es inmutable automáticamente.",
          "El historial también tiene operaciones concurrentes."
        ],
        [
          "Porque el broker convierte todas las llamadas en una transacción.",
          "No ofrece esa garantía universal."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué operación suele requerir más cuidado ante reentregas?",
      "answers": [
        [
          "Incrementar un valor por cada mensaje recibido.",
          "Repetir aplica de nuevo el efecto si no hay protección."
        ],
        [
          "Conservar un estado ya alcanzado bajo el mismo contrato.",
          "Puede ser naturalmente estable según su semántica."
        ],
        [
          "Consultar un resultado sin modificarlo.",
          "Esa consulta no aplica el mismo tipo de efecto."
        ]
      ]
    }
  ]
});
