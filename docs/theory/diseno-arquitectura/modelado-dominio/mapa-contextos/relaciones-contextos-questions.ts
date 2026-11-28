import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-ddd-relaciones-contextos",
  "title": "Relaciones entre contextos",
  "source": "https://github.com/ddd-crew/context-mapping",
  "prompt": "El contexto de Facturación usa el modelo de clientes del ERP corporativo tal cual, porque el equipo del ERP no acepta cambios. ¿Qué relación es?",
  "answers": [
    [
      "Conformist.",
      "El equipo de abajo adopta el modelo del de arriba sin traducirlo."
    ],
    [
      "Partnership.",
      "En una asociación ambos equipos coordinan y negocian."
    ],
    [
      "Shared Kernel.",
      "No comparten código: uno simplemente adopta el modelo del otro."
    ]
  ],
  "bankRevision": 1,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué pondrías entre Facturación y el ERP si su modelo distorsiona demasiado el tuyo?",
      "answers": [
        [
          "Una Anti-Corruption Layer que traduzca al modelo propio.",
          "Protege el lenguaje de Facturación."
        ],
        [
          "Un Shared Kernel con el ERP.",
          "Requiere un acuerdo que el equipo del ERP no da."
        ],
        [
          "Nada: Conformist siempre es suficiente.",
          "Solo conviene si el modelo de arriba es razonable para ti."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "Dos contextos casi no se necesitan y la integración cuesta más de lo que aporta. ¿Qué relación conviene?",
      "answers": [
        [
          "Separate Ways.",
          "Cada uno resuelve su necesidad por su cuenta."
        ],
        [
          "Customer-Supplier.",
          "Implica una dependencia real que hay que gestionar."
        ],
        [
          "Open Host Service.",
          "Es para cuando muchos consumidores necesitan integrarse."
        ]
      ]
    }
  ]
});
