import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-principios-resiliencia-limitar-propagacion-fallos",
  "title": "Limitar la propagación de fallos y el consumo de recursos",
  "source": "https://sre.google/sre-book/handling-overload/",
  "answers": [
    [
      "Limitar su espera y sus recursos compartidos.",
      "La espera no puede crecer sin límite ni consumir toda la capacidad."
    ],
    [
      "Reintentar sin límite mientras haya solicitudes.",
      "Eso puede multiplicar el trabajo y extender la saturación."
    ],
    [
      "Crear una cola ilimitada de recomendaciones.",
      "El trabajo pendiente también consume recursos y envejece."
    ]
  ],
  "prompt": "¿Qué protege la búsqueda cuando las recomendaciones se vuelven lentas?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Por qué un timeout puede no bastar para contener una dependencia lenta?",
      "answers": [
        [
          "El trabajo remoto o local puede continuar consumiendo recursos.",
          "Dejar de esperar no demuestra que la ejecución haya terminado."
        ],
        [
          "Porque todo timeout duplica automáticamente las conexiones.",
          "El efecto depende de la implementación y del trabajo pendiente."
        ],
        [
          "Porque los límites de concurrencia siempre sobran.",
          "Los límites controlan un problema distinto de la espera individual."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué degradación conserva las garantías de una búsqueda pública?",
      "answers": [
        [
          "Entregar cursos sin recomendaciones opcionales.",
          "La función principal puede seguir siendo válida bajo ese contrato."
        ],
        [
          "Permitir ver lecciones privadas sin comprobar permisos.",
          "Eso elimina una garantía de seguridad."
        ],
        [
          "Confirmar una inscripción sin reservar cupo.",
          "Eso elimina una invariante de negocio."
        ]
      ]
    }
  ]
});
