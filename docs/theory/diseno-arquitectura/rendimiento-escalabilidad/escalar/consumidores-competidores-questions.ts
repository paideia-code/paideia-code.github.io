import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-patrones-escalabilidad-consumidores-competidores",
  "title": "Consumidores competidores y grupos de consumo",
  "source": "https://kafka.apache.org/42/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html",
  "prompt": "¿Qué diferencia dos instancias del mismo grupo de dos grupos de Kafka?",
  "answers": [
    [
      "En un grupo se reparte trabajo; grupos distintos conservan consumos independientes.",
      "Un grupo actúa como un suscriptor lógico con varios participantes."
    ],
    [
      "Cada miembro del grupo debe recibir siempre una copia independiente de todo.",
      "Eso confunde reparto de trabajo con varios suscriptores."
    ],
    [
      "Crear dos grupos obliga a compartir el mismo avance.",
      "Los grupos mantienen consumos independientes."
    ]
  ],
  "bankRevision": 2,
  "followUps": [
    {
      "id": "2",
      "prompt": "Un grupo clásico de Kafka tiene tres particiones y cinco miembros. ¿Qué cabe esperar?",
      "answers": [
        [
          "Como máximo tres miembros tienen particiones asignadas simultáneamente en ese grupo.",
          "Las particiones limitan el reparto de lectura descrito."
        ],
        [
          "Los cinco leen cada mensaje como suscriptores independientes.",
          "Eso describe grupos distintos, no miembros del mismo grupo."
        ],
        [
          "Cada partición se divide automáticamente entre todos los miembros.",
          "En ese modelo una partición se asigna a un miembro del grupo."
        ]
      ]
    },
    {
      "id": "3",
      "prompt": "Se quiere que Avisos y una proyección procesen todos los eventos por separado. ¿Cómo organizar sus grupos?",
      "answers": [
        [
          "Usar grupos distintos para ambas capacidades y repartir instancias dentro de cada grupo.",
          "Cada capacidad conserva un consumo independiente."
        ],
        [
          "Poner todas sus instancias en un único grupo.",
          "Entonces repartirían las particiones entre capacidades que necesitan el flujo completo."
        ],
        [
          "Crear un grupo nuevo por cada instancia de Avisos.",
          "Eso haría que sus instancias fueran suscriptores independientes."
        ]
      ]
    }
  ]
});
