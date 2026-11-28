import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-seguridad-tls",
  "title": "Protección del transporte mediante TLS",
  "source": "https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html",
  "prompt": "¿Qué garantiza HTTPS por sí solo sobre el permiso de Ana?",
  "answers": [
    [
      "No determina sus permisos sobre una matrícula.",
      "La protección del canal y la autorización son responsabilidades distintas."
    ],
    [
      "Que puede consultar cualquier matrícula cifrada.",
      "El cifrado no concede acceso al recurso."
    ],
    [
      "Que la base de datos ya está cifrada en reposo.",
      "TLS protege el tramo de conexión configurado."
    ]
  ],
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué debe revisarse al terminar TLS en un proxy?",
      "answers": [
        [
          "La protección y confianza del tramo posterior.",
          "El primer canal no define todos los siguientes."
        ],
        [
          "Solo el candado del navegador.",
          "No describe todo el recorrido."
        ],
        [
          "Que el proxy conceda cualquier permiso de negocio.",
          "TLS no define esos permisos."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué se pierde al omitir la validación del servidor?",
      "answers": [
        [
          "La garantía esperada sobre el interlocutor de esa conexión.",
          "Cifrar sin validar no conserva la misma autenticación."
        ],
        [
          "La necesidad de tener una red.",
          "El transporte sigue existiendo."
        ],
        [
          "Todo almacenamiento local necesariamente.",
          "Son controles diferentes."
        ]
      ]
    }
  ]
});
