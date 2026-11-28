import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-comunicacion-integracion-pub-sub",
  "title": "Publish-subscribe y fan-out",
  "source": "https://www.enterpriseintegrationpatterns.com/patterns/messaging/PublishSubscribeChannel.html",
  "prompt": "¿Cómo reciben el mismo hecho Avisos y la proyección de actividad?",
  "answers": [
    [
      "Mediante suscripciones independientes con sus propias garantías.",
      "Cada capacidad conserva su avance."
    ],
    [
      "Suponiendo que dos consumidores competidores reciben siempre todos los mensajes.",
      "Una cola competida reparte trabajo en lugar de replicarlo a todos."
    ],
    [
      "Haciendo que la confirmación de uno pruebe el resultado del otro.",
      "Los avances pertenecen a cada suscripción."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué dependencia permanece aunque el productor no conozca los suscriptores?",
      "answers": [
        [
          "El contrato y significado del evento.",
          "Los consumidores deben interpretar los mismos datos."
        ],
        [
          "Una llamada local obligatoria a cada consumidor.",
          "La publicación evita esa invocación directa."
        ],
        [
          "La obligación de almacenar todos los datos en una sola tabla.",
          "No es una consecuencia del estilo."
        ]
      ]
    }
  ]
});
