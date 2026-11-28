import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-seguridad-modelado-amenazas",
  "title": "Modelado de amenazas",
  "source": "https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html",
  "prompt": "¿Qué resultado debe producir la revisión del acceso directo de Bruno?",
  "answers": [
    [
      "Una amenaza concreta con una respuesta y un modo de revisar su control.",
      "El análisis debe conducir a decisiones aplicables."
    ],
    [
      "Una lista fija de herramientas sin relacionarlas con el flujo.",
      "La herramienta no justifica por sí sola la protección."
    ],
    [
      "La certeza de que nunca aparecerán amenazas nuevas.",
      "El modelo tiene alcance y necesita evolución."
    ]
  ],
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué justifica actualizar el modelo de amenazas?",
      "answers": [
        [
          "Un cambio relevante en flujos, exposición o responsabilidades.",
          "Las hipótesis del análisis pueden dejar de valer."
        ],
        [
          "Solo que transcurra exactamente un año.",
          "El contexto puede cambiar antes."
        ],
        [
          "Añadir una herramienta sin modificar el sistema.",
          "La herramienta no reemplaza el análisis del alcance."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué debe producir una amenaza priorizada?",
      "answers": [
        [
          "Una respuesta con responsable y criterio de revisión.",
          "El análisis tiene que conducir a decisiones."
        ],
        [
          "Solo un nombre de categoría.",
          "No define un tratamiento."
        ],
        [
          "Una certeza de riesgo cero permanente.",
          "El modelo conserva alcance e incertidumbre."
        ]
      ]
    }
  ]
});
