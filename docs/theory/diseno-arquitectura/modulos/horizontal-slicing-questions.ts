import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-modularizacion-packages-horizontal-slicing",
  "title": "Organización horizontal",
  "source": "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures",
  "prompt": "¿Qué identifica principalmente una carpeta controllers?",
  "answers": [
    [
      "Un rol técnico de sus componentes.",
      "No define por sí sola una capacidad completa."
    ],
    [
      "Un límite de dominio automáticamente aislado.",
      "El aislamiento requiere contratos y dependencias controladas."
    ],
    [
      "Un servidor independiente.",
      "Las carpetas no fijan el despliegue."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué conviene compartir entre capacidades?",
      "answers": [
        [
          "Mecanismos o conocimiento realmente comunes con un contrato claro.",
          "El parecido de nombres no basta."
        ],
        [
          "Cualquier regla que tenga una firma parecida.",
          "Podrían evolucionar por motivos diferentes."
        ],
        [
          "Todas sus tablas por usar la misma base.",
          "La ubicación física no concede propiedad compartida."
        ]
      ]
    }
  ]
});
