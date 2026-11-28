import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-confiabilidad-restricciones-integridad",
  "title": "Restricciones de integridad",
  "source": "https://www.postgresql.org/docs/current/ddl-constraints.html",
  "answers": [
    [
      "Que no se almacenen dos inscripciones para esa pareja.",
      "La clave de la restricción define el duplicado."
    ],
    [
      "Que nunca se supere la capacidad total del curso.",
      "Distintas parejas pueden competir por el mismo cupo."
    ],
    [
      "Que el correo se entregue una sola vez.",
      "Esa restricción no controla efectos externos."
    ]
  ],
  "prompt": "¿Qué garantiza la unicidad de alumno y curso?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Por qué conservar la restricción si ya consultamos que no existe matrícula?",
      "answers": [
        [
          "Porque otra operación puede escribir entre la consulta y la inserción.",
          "La consulta anticipada no reserva la ausencia."
        ],
        [
          "Porque consultar impide cualquier carrera.",
          "No ofrece esa garantía."
        ],
        [
          "Para reemplazar la transacción de reserva.",
          "La restricción no coordina por sí sola todos los cambios."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué exige incorporar unicidad cuando ya hay duplicados?",
      "answers": [
        [
          "Decidir cómo conciliar datos y aplicar la transición.",
          "La nueva regla necesita un estado inicial compatible."
        ],
        [
          "Ignorar los registros existentes.",
          "Pueden impedir aplicar o cumplir la restricción."
        ],
        [
          "Crear una clave de caché únicamente.",
          "La caché no corrige los registros autoritativos."
        ]
      ]
    }
  ]
});
