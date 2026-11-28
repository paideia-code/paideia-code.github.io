import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-rendimiento-profiling",
  "title": "Profiling",
  "source": "https://nodejs.org/learn/getting-started/profiling",
  "answers": [
    [
      "Dónde se consume CPU durante la observación.",
      "Las esperas externas requieren otras señales."
    ],
    [
      "Toda la latencia del usuario en cualquier entorno.",
      "No incluye automáticamente cada fase ni cada carga."
    ],
    [
      "Que la función más larga siempre debe reescribirse.",
      "Primero hay que explicar qué trabajo o espera contiene."
    ]
  ],
  "prompt": "¿Qué explica un perfil de CPU por sí solo?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "Un certificado tarda 4 s y consume 80 ms de CPU. ¿Qué conviene investigar?",
      "answers": [
        [
          "Las esperas que explican el resto del tiempo.",
          "El tiempo transcurrido incluye trabajo y esperas; el perfil de CPU no atribuye ambas cosas."
        ],
        [
          "Solo el método con más muestras, porque explica los 4 s.",
          "Las muestras de CPU no representan necesariamente toda la espera."
        ],
        [
          "Añadir CPU garantiza reducir a la mitad los 4 s.",
          "La mejora depende del recurso que limita la operación."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Cómo compararías dos versiones de la búsqueda?",
      "answers": [
        [
          "Con una carga comparable y las mismas métricas de resultado y recursos.",
          "Cambiar carga y versión a la vez impide atribuir claramente la diferencia."
        ],
        [
          "Sumando el tiempo acumulado de todos los nodos del perfil.",
          "Los padres ya incluyen a sus hijos: esa suma cuenta trabajo más de una vez."
        ],
        [
          "Con una única solicitud rápida de la nueva versión.",
          "Un caso aislado no describe la distribución ni otras condiciones de carga."
        ]
      ]
    }
  ]
});
