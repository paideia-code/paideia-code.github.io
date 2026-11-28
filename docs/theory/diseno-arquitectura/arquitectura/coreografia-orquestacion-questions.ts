import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-arquitectura-colaboracion-coreografia-orquestacion",
  "title": "Coreografía y orquestación",
  "source": "https://microservices.io/patterns/data/saga.html",
  "prompt": "¿Puede un orquestador usar mensajes asíncronos?",
  "answers": [
    [
      "Sí: su característica es la coordinación explícita del proceso.",
      "El transporte no determina por sí solo quién coordina."
    ],
    [
      "No: orquestación exige HTTP síncrono.",
      "La coordinación puede implementarse con mensajes."
    ],
    [
      "No: cualquier mensaje convierte el proceso en coreografía.",
      "Hay que observar quién decide y mantiene el proceso."
    ]
  ],
  "bankRevision": 2,
  "followUps": [
    {
      "id": "2",
      "prompt": "Un examen externo se reservó, pero Inscripciones rechazó la matrícula por falta de cupo. ¿Qué implica cancelar la reserva?",
      "answers": [
        [
          "Una compensación que puede fallar y requiere seguimiento.",
          "No borra automáticamente los efectos ya observados ni equivale a rollback global."
        ],
        [
          "Un rollback automático de ambas bases de datos.",
          "Las operaciones locales no forman necesariamente una transacción distribuida."
        ],
        [
          "Que la matrícula debe confirmarse para evitar la cancelación.",
          "Eso violaría la regla de cupo que Inscripciones conserva."
        ]
      ]
    },
    {
      "id": "3",
      "prompt": "El coordinador espera la reserva externa y vence el plazo. ¿Qué puede concluir?",
      "answers": [
        [
          "Que el resultado es desconocido hasta obtener evidencia o recuperarlo de forma segura.",
          "La reserva pudo completarse aunque su respuesta no llegara."
        ],
        [
          "Que la reserva no ocurrió y puede repetirse con otra identidad sin riesgo.",
          "La falta de respuesta no prueba ausencia de efecto."
        ],
        [
          "Que debe confirmar la matrícula sin comprobar el requisito.",
          "Eso incumpliría el supuesto de esta variante del negocio."
        ]
      ]
    }
  ]
});
