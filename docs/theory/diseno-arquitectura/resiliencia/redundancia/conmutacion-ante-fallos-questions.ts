import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-disponibilidad-conmutacion-ante-fallos",
  "title": "Conmutación ante fallos",
  "source": "https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery",
  "prompt": "¿Qué demuestra una conmutación útil para la plataforma?",
  "answers": [
    [
      "Que la operación acordada vuelve a funcionar con datos y capacidad aceptables.",
      "Cambiar un destino es un paso; el resultado completo importa."
    ],
    [
      "Que el balanceador cambió de dirección únicamente.",
      "Los datos o las dependencias pueden seguir inutilizables."
    ],
    [
      "Que el destino anterior puede volver sin reconciliación.",
      "El retorno requiere revisar roles y sincronización."
    ]
  ],
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué riesgo surge al promocionar una reserva solo porque un observador no alcanza al primario?",
      "answers": [
        [
          "Que el primario siga escribiendo desde otro segmento de red.",
          "Una falta de respuesta no demuestra que todos hayan perdido acceso."
        ],
        [
          "Que todos los datos se vuelvan automáticamente iguales.",
          "La promoción no garantiza convergencia ni exclusión."
        ],
        [
          "Que la reserva no pueda recibir ninguna solicitud nunca.",
          "El riesgo principal descrito es una autoridad simultánea incompatible."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "Una inscripción pierde su respuesta durante el failover. ¿Qué sabemos?",
      "answers": [
        [
          "Su resultado puede ser desconocido y hay que recuperarlo con el contrato de identidad.",
          "Puede haberse confirmado antes de perder la respuesta."
        ],
        [
          "Que necesariamente se revirtió.",
          "No recibir respuesta no prueba rollback."
        ],
        [
          "Que se puede repetir siempre como una operación distinta.",
          "Eso puede repetir un efecto ya confirmado."
        ]
      ]
    }
  ]
});
