import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-confiabilidad-idempotency-key",
  "title": "Claves de idempotencia",
  "source": "https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/",
  "answers": [
    [
      "La clave de esa intención y sus parámetros.",
      "Así el servidor puede reconocer el resultado previo."
    ],
    [
      "Una clave distinta en cada intento.",
      "Eso aparenta intenciones independientes."
    ],
    [
      "Solo un trace ID de telemetría.",
      "Una traza relaciona señales, pero no garantiza deduplicación del efecto."
    ]
  ],
  "prompt": "¿Qué debe conservar Ana al repetir la misma inscripción tras perder la respuesta?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Por qué incluir la identidad autorizada en el alcance?",
      "answers": [
        [
          "Para que la misma clave no permita recuperar resultados de otro actor.",
          "Reconocer una intención debe respetar los límites de acceso."
        ],
        [
          "Para convertir la clave en una contraseña permanente.",
          "La clave no sustituye autenticación."
        ],
        [
          "Para evitar cualquier restricción de datos.",
          "Las reglas autoritativas siguen siendo necesarias."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué hacer si la misma clave llega con parámetros diferentes?",
      "answers": [
        [
          "Aplicar el contrato de conflicto definido, normalmente rechazando la reutilización.",
          "La clave no puede representar silenciosamente dos intenciones."
        ],
        [
          "Ejecutar siempre el nuevo efecto.",
          "Eso deja de conservar el significado de la clave."
        ],
        [
          "Devolver cualquier matrícula de la base.",
          "El resultado debe corresponder a la intención autorizada."
        ]
      ]
    }
  ]
});
