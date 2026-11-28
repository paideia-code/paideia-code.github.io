import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-resiliencia-retry",
  "title": "Retry y reintentos seguros",
  "source": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
  "answers": [
    [
      "Ante un fallo clasificado como transitorio, con presupuesto y efecto protegido.",
      "Las tres condiciones limitan duplicación y amplificación de carga."
    ],
    [
      "Ante cualquier rechazo de negocio hasta que cambie.",
      "Un cupo agotado no es un fallo transitorio de transporte."
    ],
    [
      "Siempre con una clave nueva aunque la respuesta anterior se perdiera.",
      "Eso deja de identificar la misma intención."
    ]
  ],
  "prompt": "¿Cuándo es apropiado repetir automáticamente una operación?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué problema resuelve principalmente jitter?",
      "answers": [
        [
          "Desincronizar intentos de muchos clientes.",
          "No hace idempotente una escritura."
        ],
        [
          "Garantizar que toda operación termine.",
          "El servicio puede seguir fallando."
        ],
        [
          "Convertir rechazos de negocio en éxitos.",
          "No cambia las reglas del caso."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Por qué coordinar los reintentos entre capas?",
      "answers": [
        [
          "Porque sus multiplicaciones y esperas afectan carga y presupuesto total.",
          "El cliente final observa todo el recorrido."
        ],
        [
          "Porque cada capa necesita siempre intentos ilimitados.",
          "Eso puede agravar la falla."
        ],
        [
          "Porque una clave de intención reduce sola la cantidad de llamadas.",
          "Reconoce efectos, pero no limita cada invocación."
        ]
      ]
    }
  ]
});
