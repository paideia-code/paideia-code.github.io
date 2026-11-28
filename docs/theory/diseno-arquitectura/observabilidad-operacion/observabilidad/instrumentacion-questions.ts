import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-observabilidad-instrumentacion",
  "title": "Instrumentación: logs, métricas y trazas",
  "source": "https://opentelemetry.io/docs/concepts/observability-primer/",
  "answers": [
    [
      "En una traza con contexto propagado.",
      "Permite seguir el recorrido entre componentes."
    ],
    [
      "En una etiqueta métrica distinta por cada solicitud sin considerar cardinalidad.",
      "Eso puede crear un número excesivo de series."
    ],
    [
      "En logs que incluyan contraseñas para facilitar la búsqueda.",
      "Los secretos no son contexto de diagnóstico admisible."
    ]
  ],
  "prompt": "¿Dónde encaja relacionar las etapas de una inscripción?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Por qué separar sin cupos de base no disponible en la telemetría?",
      "answers": [
        [
          "Son resultados distintos y requieren decisiones distintas.",
          "Un rechazo correcto de negocio no equivale a un fallo técnico."
        ],
        [
          "Porque los rechazos de negocio nunca deben observarse.",
          "Pueden ser útiles, aunque su significado sea diferente."
        ],
        [
          "Porque todo resultado sin inscripción significa caída.",
          "Eso confunde funcionamiento correcto con indisponibilidad."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué riesgo tiene usar un ID único por solicitud como etiqueta métrica?",
      "answers": [
        [
          "Crear un número muy alto de series y aumentar coste.",
          "La cardinalidad combina los valores de las etiquetas."
        ],
        [
          "Impedir que los logs registren eventos.",
          "El problema descrito afecta al diseño de series métricas."
        ],
        [
          "Garantizar que todas las trazas se conserven.",
          "Las etiquetas no deciden por sí solas el muestreo de trazas."
        ]
      ]
    }
  ]
});
