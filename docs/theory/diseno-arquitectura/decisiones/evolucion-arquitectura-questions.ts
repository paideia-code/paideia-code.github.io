import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-decisiones-evolucion-arquitectura",
  "title": "Evolución de una arquitectura",
  "source": "https://martinfowler.com/bliki/StranglerFigApplication.html",
  "prompt": "¿Qué debe quedar claro durante una migración de datos?",
  "answers": [
    [
      "Qué componente tiene autoridad para escribir en cada paso.",
      "La transición puede romper garantías aunque el destino final sea correcto."
    ],
    [
      "Que ambos almacenes acepten escrituras sin coordinación.",
      "Eso puede producir estados divergentes."
    ],
    [
      "Solo el diagrama del estado final.",
      "El diseño también debe cubrir los estados intermedios."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Cuándo puede retirarse una representación antigua de un contrato?",
      "answers": [
        [
          "Cuando se haya migrado su uso y exista evidencia compatible con la política de retirada.",
          "Añadir una forma nueva no elimina automáticamente a los consumidores anteriores."
        ],
        [
          "Al desplegar el primer proveedor que conoce la forma nueva.",
          "Todavía pueden existir consumidores antiguos."
        ],
        [
          "Solo después de dividir todo en microservicios.",
          "La retirada de contratos no exige esa topología."
        ]
      ]
    }
  ]
});
