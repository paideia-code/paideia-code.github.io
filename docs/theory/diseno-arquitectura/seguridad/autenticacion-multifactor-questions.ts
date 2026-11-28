import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-seguridad-autenticacion-multifactor",
  "title": "Autenticación multifactor",
  "source": "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html",
  "prompt": "¿Qué sigue siendo necesario tras verificar un segundo factor?",
  "answers": [
    [
      "Autorizar la publicación del curso concreto.",
      "La identidad verificada no determina todos sus permisos."
    ],
    [
      "Aceptar cualquier curso que indique el cliente.",
      "El recurso solicitado requiere comprobación de acceso."
    ],
    [
      "Tratar dos contraseñas como factores de categorías distintas.",
      "Ambas pueden pertenecer al mismo factor de conocimiento."
    ]
  ],
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué parte debe protegerse junto al uso normal del factor?",
      "answers": [
        [
          "El alta, reemplazo y recuperación de acceso.",
          "Pueden convertirse en rutas de elusión."
        ],
        [
          "Solo el nombre mostrado en la pantalla.",
          "No protege la comprobación."
        ],
        [
          "La URL pública de la ficha de curso.",
          "No acredita la identidad del usuario."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Dos contraseñas representan necesariamente dos factores independientes?",
      "answers": [
        [
          "No; pueden pertenecer al mismo factor de conocimiento.",
          "La categoría e independencia importan."
        ],
        [
          "Sí, por existir dos campos.",
          "La cantidad de pasos no decide las categorías."
        ],
        [
          "Sí, si se envían en dos peticiones.",
          "El transporte no cambia el factor."
        ]
      ]
    }
  ]
});
