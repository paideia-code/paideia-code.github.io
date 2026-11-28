import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-observabilidad-slo",
  "title": "SLI, SLO y presupuesto de error",
  "source": "https://sre.google/sre-book/service-level-objectives/",
  "prompt": "Un SLO de disponibilidad del 99,9 % mensual, ¿cuánto tiempo de fallo permite en 30 días?",
  "answers": [
    [
      "Unos 43 minutos.",
      "0,1 % de 43 200 minutos."
    ],
    [
      "Unas 7 horas.",
      "Eso sería 99 %."
    ],
    [
      "Ninguno.",
      "Un SLO por debajo de 100 % siempre deja margen."
    ]
  ],
  "bankRevision": 1,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué hacer cuando el presupuesto de error se agota?",
      "answers": [
        [
          "Priorizar confiabilidad sobre funcionalidades nuevas hasta recuperarlo.",
          "Es el acuerdo que hace útil al presupuesto."
        ],
        [
          "Subir el SLO al 100 %.",
          "Haría imposible cualquier cambio."
        ],
        [
          "Ignorarlo hasta fin de mes.",
          "El presupuesto pierde sentido si no tiene consecuencias."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Cuál es un buen SLI para la inscripción?",
      "answers": [
        [
          "Proporción de inscripciones válidas que terminan con éxito en menos de 2 segundos.",
          "Mide lo que vive el usuario."
        ],
        [
          "Uso de CPU del servidor.",
          "Es una causa posible, no lo que percibe el usuario."
        ],
        [
          "Número de servidores activos.",
          "No dice si la experiencia es buena."
        ]
      ]
    }
  ]
});
