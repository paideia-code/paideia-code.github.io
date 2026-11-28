import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-atributos-calidad-interoperabilidad",
  "title": "Interoperabilidad",
  "source": "https://www.sei.cmu.edu/library/approaches-to-constructive-interoperability/",
  "prompt": "El mensaje llega con un formato válido, pero Avisos confunde la unidad de su fecha. ¿Qué aspecto falla?",
  "answers": [
    [
      "El significado compartido de la información.",
      "La interoperabilidad incluye interpretar los datos de acuerdo con su contrato."
    ],
    [
      "Necesariamente la persistencia del broker.",
      "Recibir e interpretar son problemas diferentes de conservar un mensaje."
    ],
    [
      "Solo la cantidad de consumidores.",
      "Añadir consumidores no corrige una unidad mal interpretada."
    ]
  ],
  "bankRevision": 2,
  "followUps": [
    {
      "id": "2",
      "prompt": "Dos componentes interpretan correctamente los datos, pero el broker los pierde al reiniciarse. ¿Qué falta resolver?",
      "answers": [
        [
          "La durabilidad frente al fallo previsto.",
          "Entender el contrato y conservar el mensaje son garantías distintas."
        ],
        [
          "Cambiar todos los nombres de campos.",
          "Eso no evita que se pierda el almacenamiento."
        ],
        [
          "Adoptar un único modelo de dominio.",
          "Compartir un modelo no conserva mensajes frente a una caída."
        ]
      ],
      "source": "https://www.rabbitmq.com/docs/reliability"
    },
    {
      "id": "3",
      "prompt": "¿Qué evidencia permite evaluar mejor la interoperabilidad?",
      "answers": [
        [
          "Comprobar intercambios y resultados esperados entre las versiones que deben colaborar.",
          "La capacidad se observa en una colaboración concreta, con datos y significado acordados."
        ],
        [
          "Confirmar que ambos componentes usan TypeScript.",
          "El lenguaje compartido no asegura que interpreten igual el contrato."
        ],
        [
          "Medir únicamente el tiempo de conexión.",
          "Conectarse rápido no demuestra que los datos se utilicen correctamente."
        ]
      ]
    }
  ]
});
