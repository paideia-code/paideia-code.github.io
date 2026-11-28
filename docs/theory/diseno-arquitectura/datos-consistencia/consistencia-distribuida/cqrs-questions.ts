import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-cqrs",
  "title": "CQRS",
  "source": "https://martinfowler.com/bliki/CQRS.html",
  "prompt": "¿Qué es imprescindible para CQRS?",
  "answers": [
    [
      "Separar los modelos o responsabilidades de lectura y modificación.",
      "Las variantes pueden compartir un almacén."
    ],
    [
      "Usar siempre dos bases y un broker.",
      "Son decisiones de implementación, no requisitos universales."
    ],
    [
      "Aceptar el cupo de la proyección como reserva definitiva.",
      "El modelo de inscripción sigue protegiendo la regla."
    ]
  ],
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué justifica una lectura con un modelo distinto?",
      "answers": [
        [
          "Necesidades de consulta diferentes de las reglas de modificación.",
          "El modelo se adapta a su responsabilidad."
        ],
        [
          "La obligación de usar siempre un broker.",
          "No es un requisito universal."
        ],
        [
          "La prohibición de reutilizar un mismo almacén.",
          "Una variante puede compartir base."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué debe ocurrir si una proyección aún no refleja una matrícula confirmada?",
      "answers": [
        [
          "Conservar la confirmación y ofrecer el estado según su fuente y contrato.",
          "El desfase no invalida por sí solo la matrícula."
        ],
        [
          "Crear otra inscripción sin reconocer la primera.",
          "Puede duplicar intención y efectos."
        ],
        [
          "Usar el cupo de la proyección como reserva definitiva.",
          "La regla sigue perteneciendo al modelo autoritativo."
        ]
      ]
    }
  ]
});
