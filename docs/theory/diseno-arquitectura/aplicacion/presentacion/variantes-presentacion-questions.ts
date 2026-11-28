import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-presentacion-variantes",
  "title": "Variantes de presentación",
  "source": "https://martinfowler.com/eaaDev/uiArchs.html",
  "prompt": "En una pantalla, el presentador decide todo, incluso el texto de cada etiqueta, y la vista no tiene ninguna lógica. ¿Qué variante es?",
  "answers": [
    [
      "Passive View.",
      "La vista es completamente pasiva; el presentador la controla por completo."
    ],
    [
      "Supervising Controller.",
      "Ahí la vista se enlaza sola a los datos simples y el controlador solo interviene en los casos complejos."
    ],
    [
      "Presentation Model.",
      "Ahí la vista observa un modelo de presentación; no recibe órdenes."
    ]
  ],
  "bankRevision": 1,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Cuál de las tres es el antecedente directo de MVVM?",
      "answers": [
        [
          "Presentation Model.",
          "MVVM es Presentation Model con data binding del framework."
        ],
        [
          "Passive View.",
          "Es una forma de MVP."
        ],
        [
          "Supervising Controller.",
          "También es una forma de MVP."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué ganas con Passive View respecto de Supervising Controller?",
      "answers": [
        [
          "Puedes probar toda la lógica de presentación sin la vista.",
          "A cambio, escribes más código de sincronización."
        ],
        [
          "Menos código en el presentador.",
          "Es al revés: el presentador hace todo."
        ],
        [
          "No necesitas una interfaz de vista.",
          "Passive View la necesita."
        ]
      ]
    }
  ]
});
