import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-confiabilidad-consistencia-transactional-outbox",
  "title": "Transactional Outbox",
  "source": "https://microservices.io/patterns/data/transactional-outbox.html",
  "answers": [
    [
      "Puede reenviar; el consumidor necesita tolerar duplicados.",
      "Publicación y marcado no son una única transacción externa."
    ],
    [
      "El aviso desaparece siempre.",
      "El registro pendiente permite volver a intentarlo."
    ],
    [
      "Se revierte automáticamente la inscripción confirmada.",
      "La publicación posterior no deshace la transacción de negocio."
    ]
  ],
  "prompt": "¿Qué pasa si el publicador cae después de enviar y antes de marcar el aviso?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué vuelve atómico Outbox en este ejemplo?",
      "answers": [
        [
          "El cambio de negocio y la creación del registro pendiente.",
          "Ambos pertenecen a la misma transacción del almacén."
        ],
        [
          "La entrega final a cualquier servicio externo.",
          "Los consumidores tienen otra frontera."
        ],
        [
          "Toda publicación y reconocimiento del relay.",
          "Esos pasos pueden quedar separados por un fallo."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué identidad debe conservar una republicación del mismo evento?",
      "answers": [
        [
          "La identidad estable del evento original.",
          "Permite reconocer que se trata del mismo hecho."
        ],
        [
          "Una identidad nueva para aparentar progreso.",
          "Eso dificulta deduplicar."
        ],
        [
          "La contraseña del alumno.",
          "Un secreto no es identidad de evento admisible."
        ]
      ]
    }
  ]
});
