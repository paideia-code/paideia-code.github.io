import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-escalabilidad-message-queue",
  "title": "Nivelación de carga mediante colas",
  "source": "https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling",
  "answers": [
    [
      "Crece el atraso; hace falta capacidad o una política de admisión.",
      "El búfer amortigua picos, pero no corrige un déficit permanente."
    ],
    [
      "La cola genera capacidad infinita.",
      "El almacenamiento y el tiempo de espera tienen límites."
    ],
    [
      "La confirmación de inscripción debe esperar siempre al correo.",
      "El aviso sigue siendo independiente de la inscripción confirmada."
    ]
  ],
  "prompt": "¿Qué ocurre si la llegada de avisos supera sostenidamente el procesamiento?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué puede significar que la cola se vacíe?",
      "answers": [
        [
          "Procesamiento útil, traslado o descarte según la política; hay que mirar resultados.",
          "El tamaño no acredita el efecto final."
        ],
        [
          "Siempre que todos los destinatarios recibieron correo.",
          "La entrega tiene otra frontera."
        ],
        [
          "Que los consumidores nunca fallaron.",
          "Los fallos pueden haber movido mensajes."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué revisar al añadir consumidores?",
      "answers": [
        [
          "Capacidad de dependencias, orden y seguridad ante reentregas.",
          "El paralelismo cambia competencia y finalización."
        ],
        [
          "Solo cuántos procesos arrancan.",
          "Pueden competir por un recurso ya saturado."
        ],
        [
          "Que cada mensaje tenga una nueva identidad al reintentarse.",
          "Eso dificulta reconocer repeticiones."
        ]
      ]
    }
  ]
});
