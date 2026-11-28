import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-resiliencia-backpressure",
  "title": "Backpressure",
  "source": "https://sre.google/sre-book/handling-overload/",
  "answers": [
    [
      "Una señal o límite que reduzca efectivamente la producción o admisión.",
      "La observación por sí sola no regula el flujo."
    ],
    [
      "Aumentar indefinidamente la memoria del búfer.",
      "Eso posterga y amplía el problema."
    ],
    [
      "Marcar como procesados los avisos sin enviarlos.",
      "Eso cambia el resultado de negocio sin resolver la capacidad."
    ]
  ],
  "prompt": "¿Qué hace falta además de medir una cola que crece?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué demuestra que la señal de presión tiene efecto?",
      "answers": [
        [
          "Que reduce o acota el ingreso donde puede regularse.",
          "Observar saturación no basta."
        ],
        [
          "Que la cola tenga un dashboard.",
          "La señal necesita una acción efectiva."
        ],
        [
          "Que cada etapa tenga memoria ilimitada.",
          "Eso solo desplaza el crecimiento."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué debe conservarse sobre trabajo ya aceptado como durable?",
      "answers": [
        [
          "La garantía de almacenamiento y recuperación prometida.",
          "Regular el ritmo no autoriza perderlo."
        ],
        [
          "Solo su contador aproximado.",
          "No permite reconstruir el trabajo."
        ],
        [
          "Un resultado de éxito aunque se descarte silenciosamente.",
          "Eso rompe el contrato de aceptación."
        ]
      ]
    }
  ]
});
