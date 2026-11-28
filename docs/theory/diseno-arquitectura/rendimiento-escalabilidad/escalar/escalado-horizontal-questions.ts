import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-escalabilidad-escalado-horizontal",
  "title": "Escalado horizontal",
  "source": "https://learn.microsoft.com/en-us/azure/well-architected/performance-efficiency/scale-partition",
  "answers": [
    [
      "Puede seguir existiendo un cuello de botella compartido.",
      "La base, la red o la distribución pueden limitar el conjunto."
    ],
    [
      "Porque el reparto nunca permite trabajo paralelo.",
      "El paralelismo sí puede aportar capacidad bajo condiciones adecuadas."
    ],
    [
      "Porque stateless significa no guardar matrículas.",
      "El estado persistente puede estar en servicios compartidos."
    ]
  ],
  "prompt": "¿Por qué dos instancias no garantizan duplicar capacidad?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué problema no resuelve stateless por sí solo?",
      "answers": [
        [
          "La competencia por una escritura compartida.",
          "Las instancias pueden ejecutar la misma intención concurrentemente."
        ],
        [
          "La posibilidad de dirigir peticiones a otra instancia.",
          "Puede facilitar esa intercambiabilidad."
        ],
        [
          "Separar memoria local de persistencia compartida.",
          "Ese es parte de su enfoque."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Por qué revisar conexiones al ampliar instancias?",
      "answers": [
        [
          "Cada instancia puede aumentar la presión sobre el almacén compartido.",
          "La suma importa para su capacidad."
        ],
        [
          "Porque las conexiones desaparecen al distribuir.",
          "El acceso remoto sigue existiendo."
        ],
        [
          "Porque todo pool se vuelve global automáticamente.",
          "Los límites locales no siempre se coordinan."
        ]
      ]
    }
  ]
});
