import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-resiliencia-control-admision",
  "title": "Control de admisión y límites de concurrencia",
  "source": "https://sre.google/sre-book/handling-overload/",
  "answers": [
    [
      "La cantidad de trabajos simultáneos bajo su alcance.",
      "La duración determina también el ritmo final."
    ],
    [
      "Exactamente las peticiones por minuto en cualquier caso.",
      "Una tasa y una concurrencia son magnitudes diferentes."
    ],
    [
      "La capacidad de todas las instancias sin coordinación.",
      "Un límite local no es automáticamente global."
    ]
  ],
  "prompt": "¿Qué controla un límite de concurrencia?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Por qué un límite local puede ser insuficiente?",
      "answers": [
        [
          "Varias instancias pueden superar juntas la capacidad protegida.",
          "El alcance del límite tiene que coincidir con el recurso."
        ],
        [
          "Porque toda regulación debe eliminar el paralelismo.",
          "Puede admitirse paralelismo dentro del presupuesto."
        ],
        [
          "Porque una tasa y una concurrencia siempre son iguales.",
          "La duración relaciona ambas magnitudes."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Cuándo debe recuperarse un permiso?",
      "answers": [
        [
          "En todas las salidas que terminan el trabajo bajo el contrato.",
          "Errores y cancelaciones también necesitan liberación."
        ],
        [
          "Solo en ejecuciones exitosas.",
          "Eso puede filtrar capacidad."
        ],
        [
          "Cuando el cliente envía otra clave de negocio.",
          "La identidad no determina el ciclo del recurso."
        ]
      ]
    }
  ]
});
