import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-comunicacion-integracion-contratos-evolucion",
  "title": "Contratos y evolución",
  "source": "https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design",
  "prompt": "¿Puede romperse un contrato sin cambiar sus campos?",
  "answers": [
    [
      "Sí, si cambia el significado o las garantías de sus valores.",
      "La semántica también forma parte del acuerdo."
    ],
    [
      "No; el contrato solo es JSON válido.",
      "La estructura no explica todos los efectos."
    ],
    [
      "No, mientras todos compartan un nombre de clase.",
      "El nombre no conserva comportamiento."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Añadir un valor de enum siempre es compatible?",
      "answers": [
        [
          "No; un consumidor puede tener decisiones exhaustivas.",
          "La estrategia de evolución debe considerar a los lectores."
        ],
        [
          "Sí, porque no se elimina ningún valor anterior.",
          "Un valor nuevo puede ser desconocido para clientes existentes."
        ],
        [
          "Sí, si el transporte es asíncrono.",
          "La asincronía no determina compatibilidad."
        ]
      ]
    }
  ]
});
