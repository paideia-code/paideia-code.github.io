import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-confiabilidad-deduplicacion",
  "title": "Deduplicación",
  "source": "https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/",
  "answers": [
    [
      "Que un fallo deje el mensaje marcado sin realizar el efecto.",
      "El registro y el efecto no forman una transacción automática."
    ],
    [
      "Que desaparezca toda necesidad de reentrega.",
      "El fallo puede requerir recuperación."
    ],
    [
      "Que dos mensajes distintos deban tener el mismo identificador.",
      "Las identidades deben reflejar los mensajes o intenciones definidos."
    ]
  ],
  "prompt": "¿Qué riesgo tiene marcar un mensaje como procesado antes de realizar un efecto externo?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué diferencia una identidad de mensaje de una de intención?",
      "answers": [
        [
          "Reconocen repeticiones bajo alcances distintos.",
          "Varios mensajes pueden pertenecer a una misma intención."
        ],
        [
          "Siempre son equivalentes por tener el mismo formato.",
          "El formato no define el significado."
        ],
        [
          "Una sirve necesariamente como permiso de acceso.",
          "Ninguna concede permisos por sí sola."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué limita la eliminación del historial de duplicados?",
      "answers": [
        [
          "Qué repeticiones antiguas podemos reconocer.",
          "La retención forma parte de la garantía."
        ],
        [
          "El número de lecciones de un curso.",
          "No define esa ventana de recuperación."
        ],
        [
          "La necesidad de identificar mensajes futuros.",
          "Los mensajes nuevos siguen requiriendo identidad."
        ]
      ]
    }
  ]
});
