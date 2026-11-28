import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-seguridad-validacion-en-limites",
  "title": "Validación de entradas en límites de confianza",
  "source": "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html",
  "prompt": "¿Qué debe validar el servidor si el navegador ya revisó el título?",
  "answers": [
    [
      "El contrato y los límites de los datos recibidos.",
      "Un cliente puede omitir o alterar las comprobaciones del navegador."
    ],
    [
      "Nada, la validación del cliente es una garantía de confianza.",
      "El servidor no controla qué cliente le envía datos."
    ],
    [
      "Solo si el título parece contener una contraseña.",
      "El contrato debe aplicarse a todas las entradas correspondientes."
    ]
  ],
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Por qué validar tamaño antes de procesar una entrada costosa?",
      "answers": [
        [
          "Para acotar recursos consumidos por datos no confiables.",
          "El límite también protege la capacidad."
        ],
        [
          "Para conceder permisos automáticamente.",
          "El tamaño no demuestra autorización."
        ],
        [
          "Porque un texto corto no puede causar inyección.",
          "La prevención requiere mecanismos específicos."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué debe acordarse sobre normalización?",
      "answers": [
        [
          "Qué cambios son aceptables y qué significado conserva el dato.",
          "Una conversión puede alterar la intención."
        ],
        [
          "Que cualquier valor se convierta sin avisar.",
          "Puede ocultar una entrada inválida."
        ],
        [
          "Que solo el navegador la aplique.",
          "Otros clientes pueden enviar datos directamente."
        ]
      ]
    }
  ]
});
