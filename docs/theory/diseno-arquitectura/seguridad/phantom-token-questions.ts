import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-seguridad-phantom-token",
  "title": "Phantom Token",
  "source": "https://curity.io/resources/learn/phantom-token-pattern/",
  "prompt": "¿De dónde obtiene el gateway la identidad y permisos internos?",
  "answers": [
    [
      "De una respuesta confiable del servidor de autorización.",
      "El token opaco se resuelve mediante una integración autorizada."
    ],
    [
      "De los claims que el cliente escribe sin validación.",
      "El cliente no puede afirmar sus propios permisos."
    ],
    [
      "Del nombre de la ruta solicitada.",
      "Una ruta no prueba identidad ni autorización."
    ]
  ],
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué compromiso introduce cachear una introspección?",
      "answers": [
        [
          "Menos llamadas a cambio de mantener información cuya vigencia debe definirse.",
          "La actualización de permisos puede tener una ventana."
        ],
        [
          "Permisos siempre instantáneos sin invalidación.",
          "La caché puede estar atrasada."
        ],
        [
          "La eliminación de toda validación interna.",
          "El servicio conserva su contrato de confianza."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué debe impedir el perímetro del ejemplo?",
      "answers": [
        [
          "Que un cliente eluda los controles presentando directamente un token no aceptable.",
          "La topología debe corresponder a los límites definidos."
        ],
        [
          "Que el servidor de autorización tenga una identidad propia.",
          "Esa identidad es parte de la confianza."
        ],
        [
          "Que exista un contrato de destinatario del token.",
          "Ayuda a limitar dónde se acepta."
        ]
      ]
    }
  ]
});
