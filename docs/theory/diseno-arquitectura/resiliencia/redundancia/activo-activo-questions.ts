import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-disponibilidad-activo-activo",
  "title": "Activo/activo",
  "source": "https://learn.microsoft.com/en-us/azure/well-architected/reliability/redundancy",
  "prompt": "Si dos instancias de búsqueda trabajan al 60 % de su capacidad cada una y una cae, ¿qué exige conservar toda esa carga?",
  "answers": [
    [
      "Capacidad adicional o una política que reduzca la carga admitida.",
      "La instancia restante no puede asumir sostenidamente el 120 % de su capacidad."
    ],
    [
      "Solo redirigir todas las peticiones sin revisar capacidad.",
      "El reparto no crea recursos en el destino restante."
    ],
    [
      "Prometer que activo/activo duplica siempre la capacidad disponible tras un fallo.",
      "La tolerancia depende del margen y del fallo considerado."
    ]
  ],
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "Dos APIs activas escriben en una sola base primaria. ¿Qué describe activo/activo aquí?",
      "answers": [
        [
          "Las instancias de aplicación que atienden simultáneamente.",
          "El término debe asociarse a una capa concreta."
        ],
        [
          "Dos bases independientes aceptando cualquier escritura.",
          "Eso no se deduce de la topología descrita."
        ],
        [
          "Una garantía de que no puede fallar la base.",
          "La dependencia compartida requiere su propio análisis."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué límite tiene guardar una sesión solo en la memoria de una instancia?",
      "answers": [
        [
          "Otra instancia no dispone necesariamente de ella tras la caída.",
          "La afinidad no recupera el estado perdido."
        ],
        [
          "Que el balanceador siempre puede reconstruir su contenido.",
          "Repartir tráfico no conserva por sí solo las sesiones."
        ],
        [
          "Que ya no se necesitan controles de autorización.",
          "El lugar del estado no elimina los controles de acceso."
        ]
      ]
    }
  ]
});
