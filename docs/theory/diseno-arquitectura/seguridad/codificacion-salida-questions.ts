import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-seguridad-codificacion-salida",
  "title": "Codificación de salida según el contexto",
  "source": "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
  "prompt": "¿Qué cambia al permitir HTML en la descripción?",
  "answers": [
    [
      "Hace falta una política apropiada de sanitización y renderizado.",
      "Un texto plano y un documento HTML permitido tienen contratos diferentes."
    ],
    [
      "Todo contenido debe ejecutarse para conservar el formato.",
      "Aceptar formato no exige permitir código arbitrario."
    ],
    [
      "Basta aplicar la misma transformación en cualquier contexto.",
      "Las reglas dependen de dónde se inserta el contenido."
    ]
  ],
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué exige reutilizar un dato en otro contexto de salida?",
      "answers": [
        [
          "Evaluar el tratamiento adecuado para ese nuevo contexto.",
          "Una protección puede no conservar su significado al cambiar de lugar."
        ],
        [
          "Conservar siempre el mismo escape sin revisión.",
          "Las reglas pueden ser diferentes."
        ],
        [
          "Eliminar todas las comprobaciones del renderizado.",
          "Son parte del límite de presentación."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Cuándo se necesita sanitización de HTML permitido?",
      "answers": [
        [
          "Cuando el contrato acepta marcado y debe limitar sus capacidades.",
          "No basta con tratarlo como texto si se quiere interpretar una parte."
        ],
        [
          "Siempre como sustituto de toda autorización.",
          "Son responsabilidades distintas."
        ],
        [
          "Para ejecutar cualquier atributo del documento.",
          "La política busca restringir lo que puede interpretarse."
        ]
      ]
    }
  ]
});
