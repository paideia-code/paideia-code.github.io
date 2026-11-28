import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-patrones-interoperabilidad-tolerant-reader",
  "title": "Tolerant Reader",
  "source": "https://martinfowler.com/bliki/TolerantReader.html",
  "prompt": "¿Qué podría tolerar un lector bajo un contrato compatible?",
  "answers": [
    [
      "Un campo adicional que no utiliza y que el contrato permite.",
      "Reducir dependencias innecesarias facilita evolución."
    ],
    [
      "La ausencia del identificador obligatorio de matrícula.",
      "La tolerancia no elimina datos necesarios para operar."
    ],
    [
      "Un cambio silencioso del significado de confirmado.",
      "Eso rompe la expectativa semántica del consumidor."
    ]
  ],
  "bankRevision": 2,
  "followUps": [
    {
      "id": "2",
      "prompt": "Un lector tolera campos adicionales. Falta matriculaId, que necesita para actuar. ¿Qué corresponde?",
      "answers": [
        [
          "Rechazar o apartar el mensaje según la política acordada.",
          "Tolerar ampliaciones no elimina los datos obligatorios."
        ],
        [
          "Generar una matrícula al azar para continuar.",
          "Inventar una identidad cambia el significado del mensaje."
        ],
        [
          "Usar cualquier otro identificador disponible.",
          "Distintas identidades no son intercambiables sin una regla."
        ]
      ]
    },
    {
      "id": "3",
      "prompt": "Un estado desconocido determina si se concede acceso. ¿Cómo aplicar tolerancia?",
      "answers": [
        [
          "Definir una política segura para ese caso sin convertirlo automáticamente en autorización.",
          "Los datos usados para decidir requieren una interpretación válida."
        ],
        [
          "Tratar todo estado desconocido como confirmado.",
          "Eso puede conceder acceso sin cumplir sus condiciones."
        ],
        [
          "Ignorar todo el contrato porque el lector es tolerante.",
          "El patrón limita dependencias, no elimina las necesarias."
        ]
      ]
    }
  ]
});
