import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-decisiones-vistas-documentacion",
  "title": "Vistas y documentación de arquitectura",
  "source": "https://c4model.com/",
  "prompt": "¿Qué significa contenedor en C4?",
  "answers": [
    [
      "Una aplicación o almacén dentro del modelo de arquitectura.",
      "No es sinónimo de un contenedor Docker."
    ],
    [
      "Una clase del dominio necesariamente.",
      "Los componentes y el código tienen otros niveles."
    ],
    [
      "Una máquina física obligatoria.",
      "La vista de despliegue sitúa unidades sobre infraestructura."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué debe aclarar una flecha de un diagrama?",
      "answers": [
        [
          "El tipo y sentido de la relación que representa.",
          "Llamada, dependencia y flujo de datos no son siempre la misma relación."
        ],
        [
          "Solo el color de la tecnología.",
          "La notación visual no sustituye su significado."
        ],
        [
          "Que ambos nodos comparten una transacción.",
          "Esa garantía debe definirse y justificarse."
        ]
      ]
    }
  ]
});
