import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-comunicacion-integracion-request-response",
  "title": "Request-response",
  "source": "https://www.enterpriseintegrationpatterns.com/patterns/messaging/RequestReply.html",
  "prompt": "¿Qué sabe Ana si pierde la respuesta después de enviarla?",
  "answers": [
    [
      "Que no conoce todavía el resultado final.",
      "El cambio puede haberse confirmado."
    ],
    [
      "Que la inscripción se revirtió necesariamente.",
      "La pérdida de respuesta no demuestra rollback."
    ],
    [
      "Que debe crear otra intención independiente.",
      "Eso puede duplicar una operación confirmada."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué significa aceptar una tarea larga?",
      "answers": [
        [
          "Que se asumió su procesamiento según el contrato, no que terminó.",
          "Aceptación y finalización requieren estados distinguibles."
        ],
        [
          "Que todo efecto externo ya ocurrió.",
          "El trabajo puede seguir pendiente."
        ],
        [
          "Que ya no hace falta identificar el resultado.",
          "El cliente necesita consultar o correlacionar el avance."
        ]
      ]
    }
  ]
});
