import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-datos-cap-pacelc",
  "title": "CAP y PACELC",
  "source": "https://www.cs.umd.edu/~abadi/papers/abadi-pacelc.pdf",
  "prompt": "Durante una partición de red entre dos réplicas, ¿qué elige un sistema CP?",
  "answers": [
    [
      "Rechazar o demorar algunas operaciones para no devolver datos inconsistentes.",
      "Sacrifica disponibilidad para mantener la consistencia."
    ],
    [
      "Responder siempre, aunque las réplicas diverjan.",
      "Eso es AP."
    ],
    [
      "Evitar que haya particiones.",
      "Las particiones no se pueden evitar; solo se elige cómo reaccionar."
    ]
  ],
  "bankRevision": 1,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué añade PACELC a CAP?",
      "answers": [
        [
          "Que incluso sin particiones hay que elegir entre latencia y consistencia.",
          "La «E» es «else»: en operación normal, L o C."
        ],
        [
          "Una cuarta propiedad, la persistencia.",
          "No; añade la elección en ausencia de particiones."
        ],
        [
          "Que CAP solo aplica a bases SQL.",
          "CAP aplica a cualquier sistema replicado."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "Para los cupos de un curso, ¿qué consistencia conviene?",
      "answers": [
        [
          "Fuerte en la confirmación de la inscripción; eventual en el contador que se muestra en el catálogo.",
          "Cada dato puede tener una garantía distinta."
        ],
        [
          "Eventual en todo, para que sea rápido.",
          "Podría sobrevender cupos."
        ],
        [
          "Fuerte en todo, para que sea seguro.",
          "Pagaríamos latencia y disponibilidad donde no hace falta."
        ]
      ]
    }
  ]
});
