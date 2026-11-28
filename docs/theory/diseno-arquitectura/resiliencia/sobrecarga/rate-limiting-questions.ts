import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-resiliencia-rate-limiting",
  "title": "Rate limiting",
  "source": "https://datatracker.ietf.org/doc/html/rfc6585#section-4",
  "prompt": "En un cubo de fichas con capacidad 10 y recarga de 2 por segundo, ¿qué se permite?",
  "answers": [
    [
      "Ráfagas de hasta 10 peticiones y 2 por segundo de forma sostenida.",
      "La capacidad define la ráfaga; la recarga, el ritmo sostenido."
    ],
    [
      "Exactamente 10 peticiones por minuto.",
      "Eso se parecería a una ventana fija."
    ],
    [
      "2 peticiones en total.",
      "Las fichas se recargan."
    ]
  ],
  "bankRevision": 1,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué debe responder la API al rechazar por límite?",
      "answers": [
        [
          "429 Too Many Requests, idealmente con Retry-After.",
          "Así el cliente sabe que debe esperar y cuánto."
        ],
        [
          "500 Internal Server Error.",
          "No es un error del servidor."
        ],
        [
          "200 con una lista vacía.",
          "Ocultaría el rechazo."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "Con 6 réplicas de la API, cada una con su propio contador en memoria, ¿qué pasa?",
      "answers": [
        [
          "El límite real es hasta 6 veces mayor que el configurado.",
          "Cada réplica cuenta por su lado; hace falta un contador compartido o dividir el límite."
        ],
        [
          "El límite se aplica correctamente.",
          "Solo si las peticiones de un cliente siempre van a la misma réplica."
        ],
        [
          "Las réplicas se bloquean entre sí.",
          "No; simplemente no coordinan."
        ]
      ]
    }
  ]
});
