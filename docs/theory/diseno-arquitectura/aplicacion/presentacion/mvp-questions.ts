import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-arquitectura-presentacion-mvp",
  "title": "MVP — Model-View-Presenter",
  "source": "https://martinfowler.com/eaaDev/PassiveScreen.html",
  "prompt": "En la variante de vista pasiva, ¿quién coordina la actualización de la pantalla tras el caso de uso?",
  "answers": [
    [
      "El presentador, usando el contrato de la vista.",
      "La vista comunica acciones y recibe la actualización coordinada."
    ],
    [
      "La vista modifica directamente el cupo autoritativo.",
      "Presentar no otorga autoridad para confirmar la inscripción."
    ],
    [
      "El modelo debe depender de cada widget.",
      "Ese acoplamiento contradice la separación propuesta."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué demuestra deshabilitar el botón mientras se envía una inscripción?",
      "answers": [
        [
          "Un control de interacción, pero no una garantía de efecto único en el servidor.",
          "Las repeticiones pueden originarse fuera de ese botón."
        ],
        [
          "Que jamás habrá reintentos de red.",
          "La red y los clientes pueden repetir solicitudes."
        ],
        [
          "Que se puede omitir la identidad del intento.",
          "La identidad sigue siendo necesaria según el contrato de repetición."
        ]
      ]
    }
  ]
});
