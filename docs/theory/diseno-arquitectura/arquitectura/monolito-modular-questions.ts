import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-arquitectura-sistema-monolito-modular",
  "title": "Monolito modular",
  "source": "https://docs.spring.io/spring-modulith/reference/fundamentals.html",
  "prompt": "¿Qué preserva un límite modular efectivo?",
  "answers": [
    [
      "Que otros módulos usen capacidades públicas en vez de modificar datos internos.",
      "El propietario concentra la autoridad sobre sus reglas."
    ],
    [
      "Una carpeta distinta sin restricciones de acceso.",
      "La separación de nombres no controla dependencias."
    ],
    [
      "Una clase común con todas las entidades del negocio.",
      "Eso puede volver a acoplar los modelos."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué coste permanece frente a servicios independientes?",
      "answers": [
        [
          "El ciclo de despliegue y ciertos recursos siguen compartidos.",
          "La modularidad lógica no separa automáticamente la operación."
        ],
        [
          "Cada llamada requiere obligatoriamente una red.",
          "Los contratos internos pueden ser llamadas locales."
        ],
        [
          "Todas las tablas tienen que estar en servidores separados.",
          "La propiedad lógica no exige ese despliegue."
        ]
      ]
    }
  ]
});
