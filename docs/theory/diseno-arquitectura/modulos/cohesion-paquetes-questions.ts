import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-modulos-cohesion-paquetes",
  "title": "Cohesión de paquetes",
  "source": "https://en.wikipedia.org/wiki/Package_principles",
  "prompt": "El paquete «comun» contiene validadores de RUT, el cliente HTTP de pagos y las plantillas de correo. ¿Qué principio incumple más claramente?",
  "answers": [
    [
      "CCP: sus clases cambian por motivos muy distintos.",
      "Un cambio en pagos obliga a publicar un paquete que también usan quienes solo validan RUT."
    ],
    [
      "ADP, porque seguro tiene ciclos.",
      "No hay información sobre ciclos; el problema visible es la mezcla de motivos de cambio."
    ],
    [
      "Ninguno: agrupar utilidades es una buena práctica.",
      "Agrupar por «es útil» y no por motivo de cambio produce paquetes poco cohesivos."
    ]
  ],
  "bankRevision": 1,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "El módulo de reportes solo usa una clase del paquete «catalogo», pero cada cambio en catalogo obliga a recompilar y desplegar reportes. ¿Qué principio ayuda?",
      "answers": [
        [
          "CRP: no obligues a depender de lo que no se usa.",
          "Reportes depende de todo el paquete por usar una sola clase."
        ],
        [
          "REP: hay que versionar el paquete.",
          "Versionar ayuda a publicar, pero no evita que reportes dependa de clases que no usa."
        ],
        [
          "SAP: el paquete debería ser más abstracto.",
          "La abstracción no es el problema aquí."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Por qué REP, CCP y CRP están en tensión?",
      "answers": [
        [
          "REP y CCP tienden a agrandar los paquetes; CRP tiende a achicarlos.",
          "Hay que elegir un punto según la etapa del proyecto."
        ],
        [
          "Porque los tres dicen lo mismo con otras palabras.",
          "Cada uno mira un aspecto distinto: publicación, cambio y uso."
        ],
        [
          "Porque solo aplican a Java.",
          "Aplican a cualquier unidad de publicación: paquetes npm, módulos de Maven, librerías."
        ]
      ]
    }
  ]
});
