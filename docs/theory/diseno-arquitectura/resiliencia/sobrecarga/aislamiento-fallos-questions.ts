import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-resiliencia-aislamiento-fallos",
  "title": "Aislamiento de fallos",
  "source": "https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead",
  "answers": [
    [
      "Que la saturación de recomendaciones no consume los recursos reservados a búsqueda.",
      "La frontera debe incluir los recursos que propagan el problema."
    ],
    [
      "Que el código está en dos carpetas.",
      "Las carpetas no imponen límites de ejecución."
    ],
    [
      "Que ambas rutas usan siempre un único pool sin límites.",
      "Ese recurso puede seguir propagando la saturación."
    ]
  ],
  "prompt": "¿Qué demuestra que el aislamiento de recomendaciones es efectivo?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué guía una frontera de aislamiento?",
      "answers": [
        [
          "El recurso o dependencia que puede propagar el fallo.",
          "La separación debe contener un escenario real."
        ],
        [
          "El número de carpetas del repositorio.",
          "No impone límites de ejecución."
        ],
        [
          "La promesa de evitar cualquier fallo posible.",
          "El alcance del aislamiento debe especificarse."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué conserva un grupo de recursos independiente?",
      "answers": [
        [
          "Capacidad para otras operaciones bajo el escenario previsto.",
          "El límite reduce la competencia entre grupos."
        ],
        [
          "Un protocolo global de consistencia sin configuración.",
          "No es su responsabilidad."
        ],
        [
          "La eliminación de toda dependencia compartida.",
          "Hay que revisar cada una."
        ]
      ]
    }
  ]
});
