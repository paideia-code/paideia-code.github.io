import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-resiliencia-degradacion-controlada",
  "title": "Degradación controlada",
  "source": "https://sre.google/sre-book/handling-overload/",
  "answers": [
    [
      "Las recomendaciones opcionales.",
      "La búsqueda sigue siendo útil sin ellas."
    ],
    [
      "La reserva coordinada del cupo.",
      "Eso rompe una garantía de la inscripción."
    ],
    [
      "La autorización para acceder a lecciones privadas.",
      "La degradación no concede permisos."
    ]
  ],
  "prompt": "¿Qué puede omitirse bajo los supuestos del ejemplo?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué debe evaluarse también en un fallback?",
      "answers": [
        [
          "Su capacidad, coste y política de fallo.",
          "Una alternativa puede convertirse en otra fuente de saturación."
        ],
        [
          "Solo que exista un método con ese nombre.",
          "No demuestra un resultado útil."
        ],
        [
          "Que omita permisos para ser más rápido.",
          "La degradación no concede acceso."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué diferencia una degradación válida de un éxito engañoso?",
      "answers": [
        [
          "Un resultado reducido cuyo alcance está acordado y puede observarse.",
          "La reducción debe conservar las garantías obligatorias."
        ],
        [
          "Que todo error devuelva una lista vacía sin contexto.",
          "Puede ocultar una falla de negocio."
        ],
        [
          "Que el estado confirmado se borre si tarda una dependencia opcional.",
          "Eso altera una garantía ya comprometida."
        ]
      ]
    }
  ]
});
