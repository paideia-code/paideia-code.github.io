import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-arquitectura-interna-layered",
  "title": "Layered",
  "source": "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures",
  "prompt": "¿Una capa implica necesariamente otro servidor?",
  "answers": [
    [
      "No; separación lógica y distribución física son decisiones distintas.",
      "Separar por red introduce condiciones nuevas."
    ],
    [
      "Sí, cada interfaz exige una red.",
      "Una interfaz puede conectar objetos locales."
    ],
    [
      "Sí, si el código tiene un repositorio.",
      "El patrón de persistencia no fija el despliegue."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué debe justificar una capa intermedia?",
      "answers": [
        [
          "Una responsabilidad o un límite que aporte valor.",
          "Reenviar sin semántica adicional puede añadir complejidad."
        ],
        [
          "Tener siempre el mismo número de clases que la capa inferior.",
          "La simetría de archivos no es el objetivo."
        ],
        [
          "Eliminar toda colaboración entre capas.",
          "La aplicación necesita colaboraciones controladas."
        ]
      ]
    }
  ]
});
