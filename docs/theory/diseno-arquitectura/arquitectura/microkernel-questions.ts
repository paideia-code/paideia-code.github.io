import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-sistemas-microkernel",
  "title": "Microkernel",
  "source": "https://www.oreilly.com/library/view/software-architecture-patterns/9781491971437/",
  "prompt": "¿Qué caracteriza a una arquitectura de microkernel?",
  "answers": [
    [
      "Un núcleo mínimo y estable, y funcionalidades que se agregan como plugins a través de puntos de extensión.",
      "El núcleo no conoce los plugins concretos."
    ],
    [
      "Muchos servicios pequeños desplegados por separado.",
      "Eso describe microservicios."
    ],
    [
      "Un kernel de sistema operativo dentro de la aplicación.",
      "El nombre viene de ahí, pero se refiere a la estructura de la aplicación."
    ]
  ],
  "bankRevision": 1,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué es lo más difícil de mantener en esta arquitectura?",
      "answers": [
        [
          "El contrato de los puntos de extensión, que los plugins existentes necesitan estable.",
          "Cambiarlo rompe todos los plugins."
        ],
        [
          "El número de clases del núcleo.",
          "El núcleo suele ser pequeño."
        ],
        [
          "La base de datos.",
          "No es lo característico del estilo."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué ejemplo NO es un microkernel?",
      "answers": [
        [
          "Una API REST con un controlador por recurso.",
          "No tiene núcleo ni puntos de extensión."
        ],
        [
          "VS Code con sus extensiones.",
          "Es un ejemplo clásico."
        ],
        [
          "Un sitio Docusaurus con plugins.",
          "También lo es."
        ]
      ]
    }
  ]
});
