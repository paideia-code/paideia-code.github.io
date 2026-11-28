import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-decisiones-adr",
  "title": "Registro de decisiones arquitectónicas (ADR)",
  "source": "https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/adr-process.html",
  "prompt": "Un ADR dice usaremos microservicios sin contexto ni alternativas. ¿Qué falta?",
  "answers": [
    [
      "El problema, los criterios y las consecuencias que justifican la elección.",
      "El nombre de la solución no conserva el razonamiento."
    ],
    [
      "Un diagrama con más iconos del proveedor.",
      "La forma visual no explica por sí sola por qué se eligió."
    ],
    [
      "Una promesa de que nunca cambiará.",
      "Las decisiones dependen de un contexto que puede evolucionar."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "Una decisión aceptada deja de ser adecuada. ¿Cómo conservarías su historia?",
      "answers": [
        [
          "Con un registro que la sustituya y enlace al contexto anterior.",
          "Así se identifica la opción vigente y se conserva el razonamiento previo."
        ],
        [
          "Borrando toda explicación anterior.",
          "Se perdería el contexto que motivó las elecciones."
        ],
        [
          "Dejando ambos registros como vigentes sin relación.",
          "Eso impide saber qué decisión debe seguirse."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "La reserva del catálogo todavía no tiene objetivos de recuperación concretos. ¿Qué estado corresponde al ejemplo?",
      "answers": [
        [
          "Propuesto, con criterios pendientes antes de aceptar.",
          "El ejemplo todavía no demuestra que satisfaga un objetivo definido."
        ],
        [
          "Aceptado automáticamente porque hay una reserva.",
          "Una alternativa existente no demuestra que cumpla la necesidad."
        ],
        [
          "Rechazado para siempre.",
          "Completar los criterios y la evidencia puede permitir evaluarlo."
        ]
      ]
    }
  ]
});
