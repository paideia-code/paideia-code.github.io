import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-escalabilidad-planificacion-capacidad",
  "title": "Planificación de capacidad",
  "source": "https://learn.microsoft.com/en-us/azure/well-architected/performance-efficiency/scale-partition",
  "answers": [
    [
      "El recurso limitante, la carga y el margen requerido.",
      "La capacidad total no depende solo del número de procesos."
    ],
    [
      "Solo el promedio de CPU de una instancia.",
      "Puede haber otros límites y picos que el promedio oculta."
    ],
    [
      "Que toda dependencia compartida escale automáticamente.",
      "Cada dependencia tiene sus propias restricciones."
    ]
  ],
  "prompt": "¿Qué debemos revisar antes de duplicar instancias?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué define una capacidad útil?",
      "answers": [
        [
          "La carga sostenible bajo objetivos y condiciones declarados.",
          "El límite debe incluir comportamiento de servicio."
        ],
        [
          "La última solicitud antes de una caída.",
          "Puede existir degradación inaceptable mucho antes."
        ],
        [
          "El promedio de CPU de cualquier ventana.",
          "Puede ocultar otros recursos y picos."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué riesgo tiene ampliar procesos con la base ya saturada?",
      "answers": [
        [
          "Aumentar la competencia por el mismo recurso.",
          "El cuello compartido puede empeorar."
        ],
        [
          "Garantizar una reducción lineal de todas las esperas.",
          "La capacidad no crece así por definición."
        ],
        [
          "Eliminar la necesidad de un límite de concurrencia.",
          "Sigue siendo una protección relevante."
        ]
      ]
    }
  ]
});
