import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-confiabilidad-transacciones",
  "title": "Transacciones",
  "source": "https://www.postgresql.org/docs/current/tutorial-transactions.html",
  "answers": [
    [
      "La reserva, la inscripción y el aviso pendiente en la misma base.",
      "Son los cambios participantes del recurso transaccional."
    ],
    [
      "La entrega final de un correo ajeno a esa base.",
      "El proveedor externo no participa automáticamente."
    ],
    [
      "Cualquier escritura de otro servicio por llamarlo desde el código.",
      "Una llamada no integra sus datos en la transacción."
    ]
  ],
  "prompt": "¿Qué puede incluir atómicamente la transacción del ejemplo?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué rompe el contrato del ejemplo?",
      "answers": [
        [
          "Que el repositorio confirme la reserva en otra transacción independiente.",
          "El rollback de la inscripción ya no devuelve ese cupo."
        ],
        [
          "Que haya una restricción única por alumno y curso.",
          "Esa restricción complementa la garantía."
        ],
        [
          "Que el aviso permanezca pendiente tras el commit.",
          "El aviso se procesa después."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Cuándo debe anunciarse una inscripción confirmada?",
      "answers": [
        [
          "Después de que se confirme su transacción.",
          "Antes todavía puede fallar el commit."
        ],
        [
          "Después de ejecutar solo el UPDATE de cupos.",
          "Faltan matrícula y registro pendiente."
        ],
        [
          "Solo después de la entrega final del correo.",
          "La confirmación no depende de ese efecto opcional."
        ]
      ]
    }
  ]
});
