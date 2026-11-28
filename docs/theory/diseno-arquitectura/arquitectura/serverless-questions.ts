import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-sistemas-serverless",
  "title": "Serverless",
  "source": "https://martinfowler.com/articles/serverless.html",
  "prompt": "¿Qué significa «serverless»?",
  "answers": [
    [
      "Que el proveedor gestiona los servidores y la escala, y se paga por uso.",
      "Los servidores existen, pero no los administras."
    ],
    [
      "Que la aplicación funciona sin servidores.",
      "Siempre hay servidores; lo que cambia es quién los gestiona."
    ],
    [
      "Que todo se ejecuta en el navegador.",
      "Eso sería una aplicación solo de cliente."
    ]
  ],
  "bankRevision": 1,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué carga encaja peor con funciones serverless?",
      "answers": [
        [
          "Un proceso que debe mantener conexiones abiertas y estado en memoria durante horas.",
          "Las funciones son efímeras y tienen límites de duración."
        ],
        [
          "Generar un PDF cuando se aprueba un curso.",
          "Es un buen caso: corto, por evento y esporádico."
        ],
        [
          "Procesar imágenes subidas por los profesores.",
          "También encaja bien."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "Una función consulta la base de datos y, con mucha carga, se agotan las conexiones. ¿Por qué?",
      "answers": [
        [
          "Cada instancia concurrente abre sus propias conexiones.",
          "La escala automática multiplica las conexiones; hace falta un proxy o pool externo."
        ],
        [
          "Porque las funciones no pueden usar bases de datos.",
          "Pueden, pero hay que gestionar las conexiones."
        ],
        [
          "Porque el arranque en frío borra las conexiones.",
          "El arranque en frío añade latencia, no explica el agotamiento."
        ]
      ]
    }
  ]
});
