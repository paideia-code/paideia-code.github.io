import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-escalabilidad-balanceo-carga",
  "title": "Balanceo de carga",
  "source": "https://learn.microsoft.com/en-us/azure/well-architected/performance-efficiency/scale-partition",
  "answers": [
    [
      "Que la carga sea desigual si las peticiones tienen costes diferentes.",
      "El número de peticiones es solo una aproximación al trabajo."
    ],
    [
      "Que todas consuman necesariamente la misma CPU.",
      "Sus operaciones pueden tener duraciones y costes distintos."
    ],
    [
      "Que desaparezcan los fallos de la base compartida.",
      "Repartir entrada no elimina dependencias comunes."
    ]
  ],
  "prompt": "¿Qué puede ocurrir al repartir el mismo número de peticiones por instancia?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué distingue retirar tráfico nuevo de drenar una instancia?",
      "answers": [
        [
          "Drenar también considera el trabajo que ya estaba en curso.",
          "Ambas decisiones forman parte de la transición."
        ],
        [
          "Son siempre el mismo evento instantáneo.",
          "Las operaciones pueden seguir ejecutándose."
        ],
        [
          "Drenar garantiza que ninguna respuesta se pierda.",
          "El plazo puede agotarse y exige tratamiento."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué debe representar una señal de preparación?",
      "answers": [
        [
          "Si el destino puede recibir el trabajo bajo su contrato.",
          "Debe estar vinculada a la decisión operativa."
        ],
        [
          "Solo que existe un proceso con ese nombre.",
          "Puede no estar listo o no tener capacidad."
        ],
        [
          "Que todo proveedor opcional funcione siempre.",
          "Eso puede retirar destinos útiles innecesariamente."
        ]
      ]
    }
  ]
});
