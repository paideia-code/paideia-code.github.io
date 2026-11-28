import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-patrones-confiabilidad-persistencia-mensajes",
  "title": "Persistencia y durabilidad de mensajes",
  "source": "https://www.rabbitmq.com/docs/reliability",
  "prompt": "¿Qué demuestra por sí sola la persistencia del mensaje?",
  "answers": [
    [
      "No demuestra que su efecto de negocio ya se haya completado.",
      "Guardar y procesar son etapas con garantías diferentes."
    ],
    [
      "Que el correo llegó al buzón.",
      "La persistencia del broker no confirma ese efecto externo."
    ],
    [
      "Que nunca podrá haber reentregas.",
      "La recuperación puede producir entregas repetidas."
    ]
  ],
  "bankRevision": 2,
  "followUps": [
    {
      "id": "2",
      "prompt": "El broker aceptó un mensaje, pero se perdió su confirmación y el productor lo reenvía. ¿Qué debe contemplar el diseño?",
      "answers": [
        [
          "Que aparezca una publicación repetida y que el consumidor la trate de forma segura.",
          "Persistir y confirmar no elimina la ventana de incertidumbre del publicador."
        ],
        [
          "Que el reenvío jamás pueda duplicarse si el destino es durable.",
          "La durabilidad no detecta por sí sola todas las repeticiones."
        ],
        [
          "Que la matrícula original deba borrarse automáticamente.",
          "La incertidumbre de publicación no deshace el hecho confirmado."
        ]
      ]
    },
    {
      "id": "3",
      "prompt": "La retención es de un día y un consumidor permanece detenido dos días. ¿Qué debemos revisar?",
      "answers": [
        [
          "Si los mensajes necesarios siguen disponibles o hace falta otra recuperación.",
          "La retención puede eliminar datos aunque se hubieran persistido correctamente."
        ],
        [
          "Solo si los mensajes estaban codificados en JSON.",
          "El formato no amplía el periodo de conservación."
        ],
        [
          "Nada: durable significa conservación indefinida.",
          "Durabilidad y política de eliminación son acuerdos distintos."
        ]
      ]
    }
  ]
});
