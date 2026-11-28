import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-rendimiento-optimizacion-consultas-indices",
  "title": "Optimización de consultas e índices",
  "source": "https://www.postgresql.org/docs/current/indexes.html",
  "answers": [
    [
      "Medir el plan y el efecto sobre lecturas y escrituras relevantes.",
      "El beneficio depende de consulta y datos."
    ],
    [
      "Indexar todas las columnas por defecto.",
      "Cada índice también tiene costes."
    ],
    [
      "Suponer que cualquier índice evita todas las lecturas.",
      "La estrategia elegida depende del plan de ejecución."
    ]
  ],
  "prompt": "¿Qué justifica añadir un índice al catálogo?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "La base tiene un índice, pero el plan elige recorrer la tabla. ¿Qué concluyes?",
      "answers": [
        [
          "Hay que evaluar selectividad, volumen, estadísticas y coste del plan.",
          "Un recorrido puede ser adecuado cuando la consulta necesita gran parte de los datos."
        ],
        [
          "El optimizador siempre está equivocado.",
          "La existencia de un índice no demuestra que usarlo sea más barato."
        ],
        [
          "El índice garantiza que cualquier filtro será rápido.",
          "Las condiciones y el orden de acceso importan."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué problema presenta consultar el docente por cada una de 20 fichas?",
      "answers": [
        [
          "Puede multiplicar viajes y costes fijos de acceso.",
          "Conviene comparar una consulta o carga agrupada que conserve el resultado requerido."
        ],
        [
          "Se resuelve necesariamente con 20 índices nuevos.",
          "El problema descrito es el número de accesos, no evidencia de índices ausentes."
        ],
        [
          "Es obligatorio enviar al cliente la tabla completa de docentes.",
          "Agrupar lo necesario no exige transferir todos los datos."
        ]
      ]
    }
  ]
});
