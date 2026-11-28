import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-disponibilidad-activo-pasivo",
  "title": "Activo/pasivo",
  "source": "https://learn.microsoft.com/en-us/azure/well-architected/reliability/redundancy",
  "prompt": "¿Qué requiere promocionar una reserva de la base de inscripciones?",
  "answers": [
    [
      "Verificar datos, capacidad y exclusión del rol de escritura anterior.",
      "La promoción necesita una alternativa apta y coordinación del estado."
    ],
    [
      "Solo arrancar otro proceso con el mismo nombre.",
      "Eso no acredita preparación ni evita roles incompatibles."
    ],
    [
      "Suponer que la replicación asíncrona nunca pierde cambios.",
      "Los cambios aún no recibidos pueden faltar tras la caída."
    ]
  ],
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "La reserva arranca, pero su credencial de almacenamiento está revocada. ¿Está preparada para generar certificados?",
      "answers": [
        [
          "No: debe poder completar el recorrido requerido.",
          "La vivacidad del proceso es insuficiente."
        ],
        [
          "Sí: arrancar prueba todos los permisos.",
          "El arranque no demuestra que la dependencia acepte la credencial."
        ],
        [
          "Sí: el cambio de tráfico corrige las credenciales.",
          "El enrutamiento no modifica esos permisos."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué debe ocurrir antes de volver al primario antiguo?",
      "answers": [
        [
          "Revisar su estado y sincronización con la autoridad vigente.",
          "El destino anterior puede haber quedado atrasado."
        ],
        [
          "Dirigirle escrituras sin revisar datos, porque antes era primario.",
          "El rol anterior no garantiza que hoy contenga el estado válido."
        ],
        [
          "Reiniciar únicamente los clientes.",
          "Eso no concilia los estados de datos."
        ]
      ]
    }
  ]
});
