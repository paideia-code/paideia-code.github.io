import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-disponibilidad-replicacion",
  "title": "Replicación",
  "source": "https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery",
  "answers": [
    [
      "Qué cambios confirmados pudieron no haber llegado.",
      "El retraso afecta el punto recuperable."
    ],
    [
      "Solo que el proceso de reserva esté encendido.",
      "También necesita datos y condiciones de promoción correctas."
    ],
    [
      "Que toda réplica sea una copia histórica independiente.",
      "Los cambios y errores pueden propagarse a ella."
    ]
  ],
  "prompt": "¿Qué debe revisarse al promocionar una réplica asíncrona?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "Una réplica asíncrona aún no muestra una inscripción confirmada. ¿Qué significa?",
      "answers": [
        [
          "Puede existir retraso de replicación; no demuestra que la escritura falló.",
          "Hay que respetar la garantía de lectura del recorrido."
        ],
        [
          "Que se debe crear otra inscripción inmediatamente.",
          "Eso puede repetir una operación ya confirmada."
        ],
        [
          "Que toda replicación garantiza lecturas inmediatamente iguales.",
          "La garantía depende del protocolo y su configuración."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Por qué replicar no reemplaza un respaldo histórico?",
      "answers": [
        [
          "Una eliminación incorrecta también puede propagarse a las réplicas.",
          "Continuidad de copias e historia recuperable son necesidades distintas."
        ],
        [
          "Porque las réplicas nunca almacenan datos.",
          "Precisamente mantienen copias del estado."
        ],
        [
          "Porque el número de réplicas impide cualquier borrado.",
          "El protocolo puede reproducir el borrado en todas."
        ]
      ]
    }
  ]
});
