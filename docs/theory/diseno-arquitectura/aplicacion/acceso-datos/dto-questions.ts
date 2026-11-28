import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-rendimiento-dto",
  "title": "DTO — Data Transfer Object",
  "source": "https://martinfowler.com/eaaCatalog/dataTransferObject.html",
  "answers": [
    [
      "Responder la interacción con menos llamadas y campos adecuados.",
      "El contrato se diseña para el consumidor y su límite."
    ],
    [
      "Enviar todos los campos privados para ahorrar futuros cambios.",
      "Eso amplía datos y exposición sin una necesidad definida."
    ],
    [
      "Asegurar una transacción entre navegador y base.",
      "Un objeto de transferencia no ofrece esa atomicidad."
    ]
  ],
  "prompt": "¿Qué justifica agrupar datos en el DTO del catálogo?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "Un cliente envía un DTO con el campo publicado=true. ¿Qué implica?",
      "answers": [
        [
          "Es una entrada que debe pasar por autorización y reglas del caso de uso.",
          "La forma de los datos no les otorga autoridad sobre el dominio."
        ],
        [
          "Que el servidor debe copiar todos sus campos a la entidad.",
          "La copia indiscriminada permite modificar propiedades no autorizadas."
        ],
        [
          "Que la publicación ya cumple sus invariantes.",
          "El DTO no demuestra las reglas ni las condiciones actuales."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué cambio puede romper un DTO conservando el nombre del campo?",
      "answers": [
        [
          "Cambiar una duración de minutos a segundos sin coordinar el contrato.",
          "El significado forma parte de la compatibilidad."
        ],
        [
          "Documentar mejor un campo sin cambiar su comportamiento.",
          "Eso no cambia por sí mismo los datos intercambiados."
        ],
        [
          "Separar el mapeador de la lógica de publicación.",
          "La organización interna puede conservar el contrato externo."
        ]
      ]
    }
  ]
});
