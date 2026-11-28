import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-modularizacion-packages-vertical-slicing",
  "title": "Vertical slicing",
  "source": "https://www.jimmybogard.com/vertical-slice-architecture/",
  "prompt": "¿Qué agrupa un slice?",
  "answers": [
    [
      "Una capacidad o caso de uso con las responsabilidades necesarias.",
      "La cohesión se orienta al cambio funcional."
    ],
    [
      "Todos los controladores de toda la plataforma.",
      "Esa es una agrupación horizontal."
    ],
    [
      "Un proceso remoto obligatoriamente.",
      "Organización y despliegue son decisiones diferentes."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Dónde debe vivir la condición de dos lecciones que comparten varias entradas?",
      "answers": [
        [
          "En una política con autoridad clara reutilizada por esas entradas.",
          "La organización no justifica duplicar conocimiento."
        ],
        [
          "En una copia por cada cliente.",
          "Las reglas podrían divergir."
        ],
        [
          "En el transporte HTTP para que el importador la ignore.",
          "La regla también aplica fuera de HTTP."
        ]
      ]
    }
  ]
});
