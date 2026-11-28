import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-confiabilidad-consistencia-correlation-identifier",
  "title": "Correlation Identifier",
  "source": "https://www.enterpriseintegrationpatterns.com/patterns/messaging/CorrelationIdentifier.html",
  "answers": [
    [
      "Su identificador de correlación y la solicitud pendiente correspondiente.",
      "El orden temporal no define qué solicitud recibe el resultado."
    ],
    [
      "La posición de llegada exclusivamente.",
      "Las respuestas pueden completarse en distinto orden."
    ],
    [
      "Una credencial compartida por todos los usuarios.",
      "Una credencial no identifica cada solicitud."
    ]
  ],
  "prompt": "¿Qué permite asociar una respuesta que llega fuera de orden?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué hace falta además de propagar un identificador?",
      "answers": [
        [
          "Conservar una asociación con la solicitud y su estado.",
          "La respuesta necesita un destinatario y significado conocidos."
        ],
        [
          "Confiar solo en el orden de llegada.",
          "El orden puede cambiar."
        ],
        [
          "Usar el identificador como autorización permanente.",
          "No acredita acceso al resultado."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué demuestra que una respuesta llegó después del timeout?",
      "answers": [
        [
          "Que el plazo local terminó antes de recibir ese resultado.",
          "El efecto externo puede haberse completado."
        ],
        [
          "Que la operación no llegó a ejecutarse.",
          "El plazo no demuestra esa ausencia."
        ],
        [
          "Que es seguro entregar el resultado a cualquier sesión.",
          "La autorización sigue siendo necesaria."
        ]
      ]
    }
  ]
});
