import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-arquitectura-sistema-microservicios",
  "title": "Microservicios",
  "source": "https://martinfowler.com/articles/microservices.html",
  "prompt": "¿Qué indica independencia de despliegue?",
  "answers": [
    [
      "Que cambios compatibles puedan publicarse sin actualizar todos los consumidores a la vez.",
      "La autonomía requiere contratos y datos bajo control."
    ],
    [
      "Que cada carpeta tenga un proceso propio.",
      "Los procesos pueden seguir muy acoplados."
    ],
    [
      "Que todos los servicios escriban en las mismas tablas.",
      "Las escrituras compartidas pueden impedir esa autonomía."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Por qué conservar reserva y matrícula en Inscripciones?",
      "answers": [
        [
          "Porque protegen conjuntamente una invariante local del ejemplo.",
          "Separarlas exigiría otra estrategia de coordinación."
        ],
        [
          "Porque los microservicios prohíben tener varios almacenes.",
          "El estilo no impone esa prohibición universal."
        ],
        [
          "Porque el correo debe confirmar el cupo.",
          "La inscripción confirmada no depende de la entrega del aviso."
        ]
      ]
    }
  ]
});
