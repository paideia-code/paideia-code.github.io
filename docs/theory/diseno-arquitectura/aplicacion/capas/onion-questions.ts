import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-arquitectura-interna-onion",
  "title": "Onion",
  "source": "https://jeffreypalermo.com/2008/07/the-onion-architecture-part-1/",
  "prompt": "¿Qué debe desconocer la política de elegibilidad?",
  "answers": [
    [
      "Los detalles concretos de transporte y almacenamiento.",
      "Necesita capacidades y semántica, no cada mecanismo externo."
    ],
    [
      "El significado de completar un curso.",
      "Esa es una regla relevante de su dominio."
    ],
    [
      "Todos los resultados de sus colaboradores.",
      "La política necesita resultados con un contrato comprensible."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué filtra infraestructura hacia el centro?",
      "answers": [
        [
          "Un contrato que obliga a manejar detalles del motor concreto.",
          "La abstracción sigue acoplada a la representación externa."
        ],
        [
          "Un resultado de progreso definido por el negocio.",
          "Ese resultado puede ser una capacidad apropiada."
        ],
        [
          "La composición externa de adaptadores.",
          "El ensamblado es el lugar previsto para elegir implementaciones."
        ]
      ]
    }
  ]
});
