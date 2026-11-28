import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-disponibilidad-copias-restauracion",
  "title": "Copias de seguridad y restauración",
  "source": "https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery",
  "answers": [
    [
      "Una recuperación completa observada para el escenario definido.",
      "Debe incluir datos, dependencias y retorno de la operación."
    ],
    [
      "La duración de copiar un archivo solamente.",
      "Puede faltar reconstruir y habilitar el servicio."
    ],
    [
      "La cantidad de réplicas conectadas.",
      "Ese número no mide la restauración desde respaldo."
    ]
  ],
  "prompt": "¿Qué evidencia permite evaluar el RTO?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué demuestra que la copia nocturna terminó correctamente?",
      "answers": [
        [
          "Que se completó esa tarea, pero aún falta evidencia de restauración.",
          "Recuperar requiere otras piezas y procedimientos."
        ],
        [
          "Que el servicio completo volverá en el RTO.",
          "El tiempo de recuperación no se deduce del éxito de la copia."
        ],
        [
          "Que no puede perderse ningún cambio del día.",
          "La recuperación depende del punto disponible y de los cambios conservados."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "Tras restaurar la base, ¿qué ocurre con correos ya enviados después del punto recuperado?",
      "answers": [
        [
          "Siguen existiendo y deben considerarse en la conciliación.",
          "La restauración de datos locales no revierte efectos externos."
        ],
        [
          "Se eliminan automáticamente de los buzones.",
          "La base no controla ese estado externo."
        ],
        [
          "Demuestran por sí solos que todas las inscripciones están recuperadas.",
          "Un correo no sustituye el estado autoritativo."
        ]
      ]
    }
  ]
});
