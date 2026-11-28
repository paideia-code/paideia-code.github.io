import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-escalabilidad-particionamiento",
  "title": "Particionamiento",
  "source": "https://learn.microsoft.com/en-us/azure/well-architected/performance-efficiency/scale-partition",
  "answers": [
    [
      "Un punto caliente que exige revisar la distribución.",
      "Tener varias particiones no garantiza equilibrio."
    ],
    [
      "Que todas las particiones se saturarán igual.",
      "La clave puede concentrar trabajo en una sola."
    ],
    [
      "Que la clave deja de importar al añadir servidores.",
      "La distribución sigue dependiendo de esa decisión."
    ]
  ],
  "prompt": "¿Qué revela un curso que concentra casi toda la carga?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué favorece la localidad de una clave de partición?",
      "answers": [
        [
          "Resolver juntos los datos o trabajos que suelen consultarse o coordinarse.",
          "La elección depende de patrones de acceso."
        ],
        [
          "Una igualdad automática de carga entre todos sus valores.",
          "La popularidad puede estar sesgada."
        ],
        [
          "Que ninguna operación necesite otras particiones.",
          "Puede haber consultas globales."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué requiere mover datos en operación?",
      "answers": [
        [
          "Un contrato de localización y transición ante lecturas y escrituras concurrentes.",
          "Copiar archivos no define todo el recorrido."
        ],
        [
          "Asumir que nadie escribirá sin impedirlo ni comprobarlo.",
          "La carga puede continuar."
        ],
        [
          "Asignar nuevas identidades de negocio a cada copia.",
          "Se necesita conservar el significado original."
        ]
      ]
    }
  ]
});
