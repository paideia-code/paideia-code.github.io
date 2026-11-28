import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-modelado-dominio-eventos-servicios-dominio",
  "title": "Eventos y servicios de dominio",
  "source": "https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/domain-events-design-implementation",
  "prompt": "¿Qué afirma un evento externo CursoPublicado en este contrato?",
  "answers": [
    [
      "Un resultado comprometido del que el productor es responsable.",
      "El consumidor no debe interpretar una intención aún reversible como confirmación."
    ],
    [
      "Que basta con haber intentado cambiar el estado.",
      "El intento puede fallar antes de confirmar."
    ],
    [
      "Que cualquier entidad interna puede enviarse completa.",
      "El contrato externo requiere seleccionar datos y significado."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué pertenece a coordinación de aplicación?",
      "answers": [
        [
          "Obtener datos, comprobar permisos y organizar la operación.",
          "La aplicación conecta reglas y mecanismos para cumplir un caso de uso."
        ],
        [
          "El algoritmo puro de elegibilidad por sí solo.",
          "Esa es una decisión de dominio."
        ],
        [
          "El código del SDK PDF.",
          "Ese es un mecanismo de infraestructura."
        ]
      ]
    }
  ]
});
