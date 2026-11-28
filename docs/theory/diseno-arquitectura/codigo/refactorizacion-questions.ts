import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-mantenibilidad-refactorizacion",
  "title": "Refactorización",
  "source": "https://refactoring.com/",
  "answers": [
    [
      "Extraer la regla común conservando resultados y permisos.",
      "La estructura cambia y el comportamiento acordado se mantiene."
    ],
    [
      "Permitir publicar un curso sin lecciones.",
      "Eso modifica la regla de negocio."
    ],
    [
      "Eliminar la comprobación de permisos al extraer el método.",
      "Eso cambia el comportamiento de seguridad."
    ]
  ],
  "prompt": "¿Cuál de las alternativas es una refactorización bajo estos supuestos?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué puede cambiar el comportamiento aunque se conserve la firma?",
      "answers": [
        [
          "El orden de comprobaciones, efectos o confirmaciones.",
          "El contrato incluye más que nombres y tipos."
        ],
        [
          "Mover un comentario sin significado operativo.",
          "No cambia por sí mismo el resultado del caso."
        ],
        [
          "Usar un nombre más claro para una variable local.",
          "No implica cambiar la semántica."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Cuándo conviene unificar dos fragmentos parecidos?",
      "answers": [
        [
          "Cuando representan conocimiento común y su variación justifica el contrato.",
          "La semejanza visual es solo una señal inicial."
        ],
        [
          "Siempre que tengan igual cantidad de líneas.",
          "El tamaño no demuestra el mismo motivo de cambio."
        ],
        [
          "Antes de conocer sus reglas distintas.",
          "Podemos crear una abstracción que mezcle políticas."
        ]
      ]
    }
  ]
});
