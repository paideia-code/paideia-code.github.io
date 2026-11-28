import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-dao",
  "title": "DAO — Data Access Object",
  "source": "https://www.oracle.com/java/technologies/dataaccessobject.html",
  "prompt": "¿Qué justificaría usar DAO y Repository juntos?",
  "answers": [
    [
      "Que uno resuelva acceso técnico y el otro un contrato de dominio distinto.",
      "La colaboración tiene responsabilidades diferenciadas."
    ],
    [
      "Que ambos repitan exactamente todos sus métodos.",
      "La duplicación por sí sola no añade una separación útil."
    ],
    [
      "Que el DAO decida automáticamente los permisos docentes.",
      "La abstracción de datos no define esa política."
    ]
  ],
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué debe conservar el DAO si participa en una inscripción atómica?",
      "answers": [
        [
          "La unidad transaccional acordada con el caso de uso.",
          "Encapsular acceso no justifica confirmar por separado."
        ],
        [
          "Una conexión independiente que siempre confirme dentro.",
          "Puede separar cambios que deben ir juntos."
        ],
        [
          "El acceso directo de cualquier controlador a todas las tablas.",
          "Eso evita el límite que se pretende organizar."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Cuándo puede bastar un DAO?",
      "answers": [
        [
          "Cuando una abstracción técnica resuelve las necesidades sin otro contrato de dominio.",
          "La cantidad de capas debe justificarse."
        ],
        [
          "Nunca; toda aplicación necesita otro envoltorio idéntico.",
          "Repetir métodos no aporta una separación por sí sola."
        ],
        [
          "Solo cuando no exista persistencia.",
          "El DAO trata precisamente acceso a datos."
        ]
      ]
    }
  ]
});
