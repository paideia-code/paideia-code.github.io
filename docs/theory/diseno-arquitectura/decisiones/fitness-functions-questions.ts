import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-decisiones-fitness-functions",
  "title": "Fitness functions",
  "source": "https://www.thoughtworks.com/insights/books/building-evolutionary-architectures-second-edition",
  "prompt": "¿Qué es una fitness function de arquitectura?",
  "answers": [
    [
      "Una comprobación automática y objetiva de que el sistema mantiene una característica de arquitectura.",
      "Por ejemplo, «el dominio no depende de la infraestructura»."
    ],
    [
      "Un test unitario de una regla de negocio.",
      "Las reglas de negocio se prueban aparte; aquí se protegen características de arquitectura."
    ],
    [
      "Una métrica de rendimiento del equipo.",
      "No mide personas."
    ]
  ],
  "bankRevision": 1,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Cuál de estas es una fitness function?",
      "answers": [
        [
          "Un test de ArchUnit que falla si un paquete de dominio importa Spring.",
          "Protege automáticamente una regla de dependencias."
        ],
        [
          "Un diagrama C4 actualizado.",
          "Documenta, pero no comprueba nada."
        ],
        [
          "Un ADR que dice «el dominio no depende de Spring».",
          "Registra la decisión, pero no la verifica."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Dónde conviene ejecutarlas?",
      "answers": [
        [
          "En la integración continua, para detectar la desviación el mismo día.",
          "Así la arquitectura no se degrada de forma silenciosa."
        ],
        [
          "Una vez al año, en una auditoría.",
          "Para entonces, la desviación ya es costosa."
        ],
        [
          "Solo en producción.",
          "Muchas se pueden comprobar antes de desplegar."
        ]
      ]
    }
  ]
});
