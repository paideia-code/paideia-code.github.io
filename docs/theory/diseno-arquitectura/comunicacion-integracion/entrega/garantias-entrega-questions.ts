import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-patrones-confiabilidad-garantias-entrega",
  "title": "Garantías de entrega y confirmaciones",
  "source": "https://www.rabbitmq.com/docs/confirms",
  "prompt": "El broker confirma una publicación de InscripcionConfirmada. ¿Qué puede concluir el productor?",
  "answers": [
    [
      "Que el broker la aceptó bajo la garantía configurada; todavía no que Avisos completó su trabajo.",
      "La confirmación al publicador cubre una etapa distinta del procesamiento del consumidor."
    ],
    [
      "Que Avisos ya guardó y envió el aviso.",
      "La confirmación del broker no demuestra esos efectos."
    ],
    [
      "Que el consumidor nunca podrá recibirla de nuevo.",
      "La confirmación no elimina todas las causas de repetición."
    ]
  ],
  "revision": 2,
  "bankRevision": 2,
  "followUps": [
    {
      "id": "2",
      "prompt": "Un consumidor guarda un efecto y cae antes de reconocer el mensaje. ¿Qué riesgo aparece con reentregas?",
      "answers": [
        [
          "Que el efecto se repita si no existe una protección adecuada.",
          "El broker puede desconocer que el trabajo ya se guardó."
        ],
        [
          "Que el reconocimiento se complete automáticamente por haber guardado en otra base.",
          "Son operaciones diferentes salvo coordinación explícita."
        ],
        [
          "Que reconocer antes del efecto hubiera eliminado tanto pérdidas como repeticiones.",
          "Reconocer primero introduce una ventana en la que puede perderse trabajo."
        ]
      ]
    },
    {
      "id": "3",
      "prompt": "Una plataforma ofrece exactamente una vez dentro de sus transacciones. ¿Se aplica automáticamente a un proveedor de correo?",
      "answers": [
        [
          "No: hay que analizar la frontera externa y sus mecanismos de idempotencia o conciliación.",
          "La garantía necesita un alcance y una coordinación definidos."
        ],
        [
          "Sí: la garantía se hereda por cualquier llamada posterior.",
          "Una llamada externa no participa necesariamente en esa transacción."
        ],
        [
          "Sí, si el correo contiene el identificador del evento.",
          "Incluir una identidad no demuestra que el proveedor la use para evitar repeticiones."
        ]
      ],
      "source": "https://kafka.apache.org/42/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html"
    }
  ]
});
