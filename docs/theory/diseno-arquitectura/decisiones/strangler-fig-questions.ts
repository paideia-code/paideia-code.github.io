import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-decisiones-strangler-fig",
  "title": "Strangler Fig",
  "source": "https://martinfowler.com/bliki/StranglerFigApplication.html",
  "prompt": "¿Cuál es la idea central de Strangler Fig?",
  "answers": [
    [
      "Reemplazar un sistema por partes, desviando poco a poco el tráfico hacia lo nuevo hasta retirar lo viejo.",
      "La migración es incremental y reversible."
    ],
    [
      "Reescribir el sistema completo y cambiarlo un fin de semana.",
      "Eso es el «big bang» que el patrón evita."
    ],
    [
      "Mantener ambos sistemas para siempre.",
      "El objetivo es retirar el antiguo."
    ]
  ],
  "bankRevision": 1,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué pieza hace posible desviar el tráfico?",
      "answers": [
        [
          "Una fachada o proxy delante de ambos sistemas que decide a cuál enviar cada petición.",
          "Los clientes no notan el cambio."
        ],
        [
          "Cambiar la URL en todos los clientes.",
          "Obligaría a coordinar a todos los clientes."
        ],
        [
          "Copiar la base de datos cada noche.",
          "Puede ser parte de la migración, pero no desvía tráfico."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Cuál es un riesgo típico?",
      "answers": [
        [
          "Que la migración se detenga a medias y queden dos sistemas que mantener.",
          "Hay que planificar el retiro de lo viejo."
        ],
        [
          "Que sea demasiado rápida.",
          "El riesgo habitual es el contrario."
        ],
        [
          "Que no se pueda volver atrás.",
          "Precisamente permite volver atrás por partes."
        ]
      ]
    }
  ]
});
