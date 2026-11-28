import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-datos-hashing-consistente",
  "title": "Hashing consistente",
  "source": "https://en.wikipedia.org/wiki/Consistent_hashing",
  "prompt": "Con hash(clave) % N, ¿qué pasa al agregar un nodo a 4 existentes?",
  "answers": [
    [
      "Cambia de nodo la gran mayoría de las claves.",
      "Al cambiar N, cambia el resto de casi todas las divisiones."
    ],
    [
      "Solo se mueven las claves del nuevo nodo.",
      "Eso es lo que logra el hashing consistente."
    ],
    [
      "Ninguna clave se mueve.",
      "Sin moverse, el nodo nuevo no recibiría trabajo."
    ]
  ],
  "bankRevision": 1,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Para qué sirven los nodos virtuales?",
      "answers": [
        [
          "Repartir la carga de forma más uniforme entre nodos.",
          "Cada nodo ocupa muchos puntos del anillo."
        ],
        [
          "Duplicar los datos para tener respaldo.",
          "Eso es replicación."
        ],
        [
          "Evitar usar una función hash.",
          "La siguen usando."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Dónde se usa hashing consistente?",
      "answers": [
        [
          "Repartir claves de caché o datos entre nodos que cambian (Cassandra, DynamoDB, balanceadores).",
          "Su ventaja es mover pocas claves al cambiar el número de nodos."
        ],
        [
          "Guardar contraseñas.",
          "Para eso se usan funciones de hash de contraseñas."
        ],
        [
          "Ordenar resultados de búsqueda.",
          "No tiene relación."
        ]
      ]
    }
  ]
});
