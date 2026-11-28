import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-resiliencia-timeouts-explicitos",
  "title": "Timeouts explícitos",
  "source": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
  "answers": [
    [
      "Que el cliente no obtuvo a tiempo un resultado conocido.",
      "El servidor puede haber confirmado la inscripción."
    ],
    [
      "Que ningún cambio llegó a persistirse.",
      "El timeout no demuestra esa ausencia."
    ],
    [
      "Que es seguro crear otra intención con una clave nueva.",
      "Eso puede duplicar una operación ya confirmada."
    ]
  ],
  "prompt": "¿Qué significa que una inscripción agote el tiempo de espera?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Por qué limitar cada intento no fija por sí solo el tiempo total?",
      "answers": [
        [
          "También hay esperas, varios intentos y otras etapas.",
          "El presupuesto debe cubrir el recorrido."
        ],
        [
          "Porque los timeouts nunca sirven.",
          "Sí limitan el alcance que realmente controlan."
        ],
        [
          "Porque toda operación se cancela en todas partes automáticamente.",
          "La cancelación necesita mecanismos adicionales."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué debe protegerse si el trabajo remoto sigue tras el timeout?",
      "answers": [
        [
          "La capacidad del servicio y las llamadas en curso.",
          "Dejar de esperar no elimina el consumo remoto."
        ],
        [
          "Solo el texto del error mostrado.",
          "No cambia el trabajo que continúa."
        ],
        [
          "La garantía de que la operación nunca tuvo efectos.",
          "Esa ausencia no está demostrada."
        ]
      ]
    }
  ]
});
