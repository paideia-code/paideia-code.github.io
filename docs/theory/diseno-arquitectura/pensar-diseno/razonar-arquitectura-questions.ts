import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-razonar-arquitectura",
  "title": "Cómo diseñar y evaluar una arquitectura",
  "source": "https://arc42.org/overview/",
  "prompt": "¿Qué hace comparable una decisión entre dos estilos?",
  "answers": [
    [
      "Evaluarlos frente a los mismos escenarios y restricciones.",
      "Los beneficios deben relacionarse con necesidades observables."
    ],
    [
      "Contar cuántas tecnologías modernas utiliza cada uno.",
      "La cantidad no demuestra calidad."
    ],
    [
      "Elegir primero un estilo y adaptar después todos los requisitos.",
      "Eso puede ocultar restricciones decisivas."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué demuestra una búsqueda rápida sin fallos y con caché caliente?",
      "answers": [
        [
          "Su comportamiento bajo esas condiciones observadas.",
          "Otras condiciones necesitan evidencia propia."
        ],
        [
          "Que toda inscripción conserva cupos concurrentes.",
          "Es otra operación y otra garantía."
        ],
        [
          "Que cualquier caída de la base será transparente.",
          "Ese escenario no ha sido demostrado."
        ]
      ]
    }
  ]
});
