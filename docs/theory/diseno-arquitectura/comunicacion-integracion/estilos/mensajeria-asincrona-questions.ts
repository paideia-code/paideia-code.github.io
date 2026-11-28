import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-comunicacion-integracion-message-queues",
  "title": "Mensajería asíncrona",
  "source": "https://www.enterpriseintegrationpatterns.com/patterns/messaging/Messaging.html",
  "prompt": "¿Por qué puede repetirse un mensaje tras completar su efecto?",
  "answers": [
    [
      "Porque el proceso puede caer antes del reconocimiento.",
      "El broker puede volver a entregarlo."
    ],
    [
      "Porque una cola nunca conserva estados.",
      "La repetición depende de la ventana entre pasos."
    ],
    [
      "Porque la matrícula debe cancelarse antes de reconocerlo.",
      "El aviso es independiente de la matrícula confirmada."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué indica que baje la profundidad pero aumente la edad pendiente?",
      "answers": [
        [
          "Que puede existir trabajo atascado o resultados que requieren investigar.",
          "Una sola métrica no explica el avance útil."
        ],
        [
          "Que toda la operación funciona necesariamente bien.",
          "Puede permanecer trabajo antiguo sin resolver."
        ],
        [
          "Que debemos borrar todos los identificadores de mensajes.",
          "Eso dificulta reconocer repeticiones."
        ]
      ]
    },
    {
      "id": "evento-comando",
      "prompt": "Se publica InscribirAlumno y se espera que Inscripciones decida si hay cupo. ¿Qué expresa el mensaje?",
      "answers": [
        [
          "Un comando que solicita una acción cuyo resultado puede ser rechazo.",
          "La intención y la responsabilidad definen la solicitud, independientemente del transporte."
        ],
        [
          "Un evento que demuestra que la matrícula ya existe.",
          "Solicitar una inscripción no prueba que se haya confirmado."
        ],
        [
          "Una garantía de entrega exactamente una vez.",
          "El significado del mensaje no determina su garantía de entrega."
        ]
      ],
      "source": "https://www.enterpriseintegrationpatterns.com/patterns/messaging/CommandMessage.html"
    },
    {
      "id": "cola-topico",
      "prompt": "Avisos y una proyección necesitan cada uno el mismo flujo de eventos en Kafka. ¿Qué organización corresponde?",
      "answers": [
        [
          "Grupos diferentes para cada capacidad y miembros dentro de cada grupo para repartir su trabajo.",
          "Los grupos mantienen consumos independientes; sus miembros se reparten particiones."
        ],
        [
          "Un único grupo con una instancia de Avisos y otra de la proyección.",
          "Eso reparte las particiones entre capacidades que necesitan todo el flujo."
        ],
        [
          "Un grupo distinto por cada instancia de Avisos para repartir el trabajo.",
          "Eso crea suscriptores independientes, en lugar de repartir el trabajo de Avisos."
        ]
      ],
      "source": "https://kafka.apache.org/42/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html"
    }
  ],
  "bankRevision": 2
});
