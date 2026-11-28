import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-patrones-resiliencia-dead-letter-queue",
  "title": "Dead Letter Queue — DLQ",
  "source": "https://www.enterpriseintegrationpatterns.com/patterns/messaging/DeadLetterChannel.html",
  "prompt": "¿Qué falta después de enviar un mensaje a la DLQ?",
  "answers": [
    [
      "Diagnóstico, responsable y una recuperación segura.",
      "Apartar el mensaje no termina el trabajo de recuperación."
    ],
    [
      "Nada: el mensaje ya completó su efecto de negocio.",
      "Estar apartado no significa estar procesado."
    ],
    [
      "Reenviarlo indefinidamente sin revisar la causa.",
      "Eso puede repetir el mismo fallo y sus costes."
    ]
  ],
  "bankRevision": 2,
  "followUps": [
    {
      "id": "2",
      "prompt": "Un dato incumple de forma permanente el contrato. ¿Qué política resulta más razonable?",
      "answers": [
        [
          "Apartarlo para diagnóstico o corrección según el acuerdo, evitando reintentos inútiles.",
          "Un defecto permanente no se resuelve esperando entre solicitudes iguales."
        ],
        [
          "Reintentarlo inmediatamente sin límite.",
          "Eso consume capacidad y conserva la causa del fallo."
        ],
        [
          "Reconocerlo como efecto de negocio completado.",
          "La aceptación de un descarte no convierte el efecto pendiente en realizado."
        ]
      ]
    },
    {
      "id": "3",
      "prompt": "Un proveedor vuelve a estar disponible y hay miles de mensajes en la DLQ. ¿Qué conviene hacer?",
      "answers": [
        [
          "Revisar vigencia y causa, y recuperar con un ritmo controlado y protección ante repeticiones.",
          "La recuperación debe evitar fallos repetidos y nueva sobrecarga."
        ],
        [
          "Reenviar todo simultáneamente sin revisar nada.",
          "Puede saturar el proveedor o ejecutar trabajo que ya no sea válido."
        ],
        [
          "Asignar siempre identidades nuevas a los efectos.",
          "Eso puede impedir reconocer trabajo ya realizado."
        ]
      ]
    }
  ]
});
