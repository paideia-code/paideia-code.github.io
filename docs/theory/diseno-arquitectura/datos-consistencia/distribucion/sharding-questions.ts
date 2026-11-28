import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-escalabilidad-sharding",
  "title": "Sharding",
  "source": "https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding",
  "answers": [
    [
      "La posibilidad de coordinar localmente las reglas de ese curso.",
      "Las operaciones globales siguen teniendo otro coste."
    ],
    [
      "Una transacción global automática entre todos los nodos.",
      "Distribuir datos no crea esa garantía."
    ],
    [
      "Un reparto necesariamente uniforme de matrículas.",
      "Los cursos pueden tener popularidades muy distintas."
    ]
  ],
  "prompt": "¿Qué conserva la ubicación por curso bajo los supuestos del ejemplo?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Cuál es la diferencia entre shard y réplica?",
      "answers": [
        [
          "El shard divide datos; la réplica copia un conjunto bajo un protocolo.",
          "Pueden combinarse con fines distintos."
        ],
        [
          "Ambos significan siempre duplicar todas las filas.",
          "El shard conserva un subconjunto."
        ],
        [
          "Una réplica elimina la necesidad de decidir quién escribe.",
          "La autoridad de escritura sigue importando."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Por qué puede permanecer un curso caliente al añadir shards?",
      "answers": [
        [
          "Porque todas sus operaciones siguen en la misma clave.",
          "La capacidad de otras particiones no reparte esa carga automáticamente."
        ],
        [
          "Porque el número total de cursos deja de importar para siempre.",
          "Otras cargas siguen teniendo costes."
        ],
        [
          "Porque sharding prohíbe balancear datos.",
          "El límite está en la distribución y el acceso del caso."
        ]
      ]
    }
  ]
});
