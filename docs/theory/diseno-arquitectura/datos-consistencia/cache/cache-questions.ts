import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-rendimiento-cache",
  "title": "Uso de caché",
  "source": "https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside",
  "answers": [
    [
      "De la operación coordinada sobre el estado autoritativo.",
      "La caché solo informa la búsqueda bajo su plazo de frescura."
    ],
    [
      "Del valor guardado en cualquier navegador.",
      "Ese valor puede estar desactualizado o manipulado."
    ],
    [
      "De una copia sin invalidación por ser más rápida.",
      "La rapidez no aporta la garantía de reserva."
    ]
  ],
  "prompt": "¿De dónde debe salir la decisión final sobre el último cupo?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "Una ficha en caché muestra un cupo. ¿Cómo se confirma la inscripción?",
      "answers": [
        [
          "Con la operación que comprueba y reserva el cupo en el estado autoritativo.",
          "La copia puede estar atrasada y no coordina la reserva."
        ],
        [
          "Confiando en la ficha mientras no expire.",
          "Un plazo vigente no garantiza que el origen no haya cambiado."
        ],
        [
          "Restando uno únicamente en la caché del navegador.",
          "Ese cambio no coordina otras solicitudes ni registra la inscripción."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "Una caché tiene 99 % de aciertos. ¿Qué falta para evaluar su utilidad?",
      "answers": [
        [
          "Latencia, frescura, errores y efecto sobre el origen.",
          "Los aciertos describen una parte del comportamiento."
        ],
        [
          "Nada: el porcentaje garantiza el objetivo de la pantalla.",
          "Una copia puede acertarse y ser lenta u obsoleta."
        ],
        [
          "Solo aumentar el tamaño hasta que no haya expulsiones.",
          "Más espacio no corrige cualquier problema de política o coste."
        ]
      ]
    }
  ]
});
