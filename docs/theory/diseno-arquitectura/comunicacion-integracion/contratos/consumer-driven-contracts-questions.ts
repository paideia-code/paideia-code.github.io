import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-patrones-interoperabilidad-consumer-driven-contracts",
  "title": "Consumer-Driven Contracts",
  "source": "https://martinfowler.com/articles/consumerDrivenContracts.html",
  "prompt": "¿Qué información aporta el contrato de un consumidor?",
  "answers": [
    [
      "Qué expectativas del proveedor necesita conservar para funcionar.",
      "Esto hace visibles obligaciones que un esquema aislado puede no expresar."
    ],
    [
      "Que todos los consumidores futuros ya están cubiertos.",
      "La evidencia depende del alcance conocido y mantenido."
    ],
    [
      "Que la integración nunca tendrá fallos de red.",
      "La compatibilidad del contrato no garantiza disponibilidad."
    ]
  ],
  "bankRevision": 2,
  "followUps": [
    {
      "id": "2",
      "prompt": "Un contrato verifica los campos de un evento. ¿Demuestra que se publica después de confirmar la transacción?",
      "answers": [
        [
          "No: esa condición requiere evidencia del comportamiento correspondiente.",
          "La forma del documento no demuestra el momento real de publicación."
        ],
        [
          "Sí: cualquier campo confirmado prueba la secuencia de operaciones.",
          "El nombre del campo puede existir incluso en una implementación incorrecta."
        ],
        [
          "Sí, siempre que productor y consumidor usen el mismo esquema.",
          "Compartir estructura no demuestra la semántica de la emisión."
        ]
      ]
    },
    {
      "id": "3",
      "prompt": "Avisos no usa cursoId, pero una proyección sí. ¿Puede el proveedor eliminarlo basándose solo en Avisos?",
      "answers": [
        [
          "No: debe considerar también las obligaciones con la proyección.",
          "Las expectativas relevantes abarcan a los consumidores soportados."
        ],
        [
          "Sí: basta con verificar un consumidor representativo.",
          "Los consumidores pueden depender de partes distintas del contrato."
        ],
        [
          "Sí: eliminar un campo siempre es compatible con lectores tolerantes.",
          "Un lector tolerante sigue necesitando los campos que utiliza."
        ]
      ]
    }
  ]
});
