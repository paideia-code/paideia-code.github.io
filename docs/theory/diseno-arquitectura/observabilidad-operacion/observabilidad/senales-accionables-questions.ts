import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-observabilidad-senales-accionables",
  "title": "Definición de alertas accionables",
  "source": "https://sre.google/sre-book/service-level-objectives/",
  "answers": [
    [
      "Relacionar impacto, ventana, responsable y una acción de investigación.",
      "El aviso tiene una respuesta operativa definida."
    ],
    [
      "Avisar por cada cambio sin distinguir su impacto.",
      "Eso puede producir ruido que dificulte atender problemas reales."
    ],
    [
      "Mezclar cualquier retraso de correo con inscripciones perdidas.",
      "Son resultados de operaciones diferentes."
    ]
  ],
  "prompt": "¿Qué hace útil la alerta sobre inscripciones?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué hay que definir antes de alertar por porcentaje de inscripciones fallidas?",
      "answers": [
        [
          "Qué solicitudes cuentan y qué resultados representan un incumplimiento.",
          "El significado del indicador depende de su contrato."
        ],
        [
          "Solo el color del gráfico.",
          "La presentación no define el resultado medido."
        ],
        [
          "Que cualquier rechazo por falta de cupos sea una caída técnica.",
          "Un rechazo de negocio puede ser correcto."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué aporta una alerta accionable además de un umbral?",
      "answers": [
        [
          "Impacto, responsable y una respuesta concreta.",
          "La señal debe guiar una intervención útil."
        ],
        [
          "La garantía de que ya se conoce toda la causa raíz.",
          "Detectar un síntoma no demuestra su causa completa."
        ],
        [
          "La obligación de reiniciar todo el sistema.",
          "La acción depende del problema y puede ser otra."
        ]
      ]
    }
  ]
});
