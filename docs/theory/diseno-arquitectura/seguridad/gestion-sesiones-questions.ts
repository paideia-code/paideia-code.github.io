import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-seguridad-gestion-sesiones",
  "title": "Gestión segura de sesiones",
  "source": "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html",
  "prompt": "¿Qué debe revisarse al exigir cierre de sesión inmediato?",
  "answers": [
    [
      "Cómo deja de aceptarse el identificador o token todavía vigente.",
      "La revocación necesita un mecanismo efectivo."
    ],
    [
      "Solo que desaparezca el botón del navegador.",
      "Un identificador robado podría seguir utilizándose."
    ],
    [
      "Que toda firma digital expire al cerrar una pestaña.",
      "La firma no depende del estado de esa pestaña."
    ]
  ],
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Borrar una cookie del navegador demuestra revocación del lado servidor?",
      "answers": [
        [
          "No; debe dejar de aceptarse la credencial bajo el mecanismo acordado.",
          "Otra copia puede seguir circulando."
        ],
        [
          "Sí, todos los tokens remotos desaparecen.",
          "El navegador no elimina sus copias externas."
        ],
        [
          "Sí, si la cookie se llama session.",
          "El nombre no establece la garantía."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué no sustituye HttpOnly?",
      "answers": [
        [
          "Toda la defensa frente a acciones indebidas o ejecución de scripts.",
          "Limita ciertos accesos a la cookie, no todos los riesgos."
        ],
        [
          "Su función de impedir lecturas de esa cookie desde scripts bajo su contrato.",
          "Esa sí es parte de su propósito."
        ],
        [
          "La necesidad de definir el ciclo de vida.",
          "La sesión sigue necesitando expiración y revocación."
        ]
      ]
    }
  ]
});
