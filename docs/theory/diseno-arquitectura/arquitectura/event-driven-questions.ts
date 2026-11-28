import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-comunicacion-integracion-event-driven",
  "title": "Event-driven architecture (EDA)",
  "source": "https://martinfowler.com/articles/201701-event-driven.html",
  "prompt": "¿Qué afirma InscripcionConfirmada en el ejemplo?",
  "answers": [
    [
      "Que la matrícula ya se confirmó en su límite autoritativo.",
      "El evento comunica un hecho comprometido."
    ],
    [
      "Que cualquier consumidor puede decidir aún si había cupo.",
      "Eso contradice la afirmación del evento."
    ],
    [
      "Que la entrega del correo ya ocurrió.",
      "El aviso es una reacción posterior."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Usar eventos exige que sean la única fuente del estado?",
      "answers": [
        [
          "No; esa es una decisión propia de Event Sourcing.",
          "EDA e historial autoritativo son conceptos diferentes."
        ],
        [
          "Sí, cualquier broker sustituye la base de datos.",
          "El broker no define por sí mismo el modelo autoritativo."
        ],
        [
          "Sí, si los eventos usan JSON.",
          "El formato no fija esa arquitectura."
        ]
      ]
    }
  ]
});
