import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-resiliencia-rechazo-carga",
  "title": "Rechazo de carga excesiva",
  "source": "https://sre.google/sre-book/handling-overload/",
  "answers": [
    [
      "Preservar la capacidad de completar el trabajo admitido.",
      "Se limita el daño aceptando una reducción explícita del servicio."
    ],
    [
      "Prometer que toda solicitud tendrá éxito inmediato.",
      "La política contempla rechazar parte de las solicitudes."
    ],
    [
      "Invitar a todos los clientes a reintentar sin espera.",
      "Eso puede agravar la sobrecarga."
    ]
  ],
  "prompt": "¿Qué busca un rechazo controlado bajo sobrecarga?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué debe distinguir la observación de rechazos?",
      "answers": [
        [
          "Los descartes deliberados por capacidad y los fallos inesperados.",
          "Tienen causas y respuestas distintas."
        ],
        [
          "Solo cuántas máquinas existen.",
          "No explica el resultado de servicio."
        ],
        [
          "La identidad de todos los secretos de cada cliente.",
          "No aporta contexto seguro."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué puede empeorar un rechazo controlado?",
      "answers": [
        [
          "Reintentos inmediatos y sincronizados de todos los clientes.",
          "La carga vuelve antes de recuperarse."
        ],
        [
          "Un contrato explícito de admisión.",
          "Ayuda a definir la respuesta."
        ],
        [
          "Conservar datos de una inscripción confirmada.",
          "Es una garantía que debe mantenerse."
        ]
      ]
    }
  ]
});
