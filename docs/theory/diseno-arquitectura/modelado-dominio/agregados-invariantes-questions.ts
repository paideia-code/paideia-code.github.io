import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-modelado-dominio-agregados-invariantes",
  "title": "Agregados e invariantes",
  "source": "https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/microservice-domain-model",
  "prompt": "¿Qué debe guiar el tamaño de un agregado?",
  "answers": [
    [
      "Las invariantes y el límite de coordinación que necesita el negocio.",
      "Una relación técnica no basta para decidir el límite."
    ],
    [
      "Todas las claves foráneas alcanzables.",
      "Eso puede crear un agregado innecesariamente grande."
    ],
    [
      "Una entidad por cada tabla siempre.",
      "La persistencia y el modelo no tienen una equivalencia universal."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué requiere proteger una raíz en memoria ante dos procesos?",
      "answers": [
        [
          "Una estrategia de concurrencia al confirmar el estado persistente.",
          "Cada proceso puede haber cargado una versión distinta."
        ],
        [
          "Solo que sus campos sean privados.",
          "La privacidad local no coordina procesos."
        ],
        [
          "Eliminar cualquier restricción del almacenamiento.",
          "Las restricciones pueden complementar el contrato del dominio."
        ]
      ]
    }
  ]
});
