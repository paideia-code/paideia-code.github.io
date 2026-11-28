import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-disponibilidad-redundancia",
  "title": "Redundancia",
  "source": "https://learn.microsoft.com/en-us/azure/well-architected/reliability/redundancy",
  "answers": [
    [
      "La capacidad y dependencias necesarias para la operación acordada.",
      "El número de copias no basta para sostener el servicio."
    ],
    [
      "Solo existir con el mismo nombre.",
      "La existencia no demuestra preparación."
    ],
    [
      "Todos los fallos posibles por duplicar el proceso.",
      "Pueden persistir fallos comunes."
    ]
  ],
  "prompt": "¿Qué debe cubrir la alternativa tras perder una instancia?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "Dos instancias soportan 60 solicitudes/s cada una y reciben 100 en total. ¿Toleran perder una manteniendo la misma carga y objetivo?",
      "answers": [
        [
          "No con la capacidad indicada: quedaría una capacidad de 60 para una demanda de 100.",
          "La capacidad normal y la capacidad tras el fallo son escenarios diferentes."
        ],
        [
          "Sí, porque dos instancias siempre eliminan la interrupción.",
          "El número no garantiza margen suficiente."
        ],
        [
          "Sí, si ambas usaban exactamente la misma configuración.",
          "La configuración común no aumenta la capacidad restante."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué obliga a revisar un fallo de zona?",
      "answers": [
        [
          "Que las alternativas y sus dependencias no dependan todas de esa zona.",
          "La independencia se evalúa respecto al fallo definido."
        ],
        [
          "Solo el número de procesos en una máquina.",
          "Muchos procesos pueden perderse juntos en ese escenario."
        ],
        [
          "Únicamente que haya copias con nombres distintos.",
          "El nombre no describe independencia operativa."
        ]
      ]
    }
  ]
});
