import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-service-layer",
  "title": "Service Layer",
  "source": "https://martinfowler.com/eaaCatalog/serviceLayer.html",
  "prompt": "¿Qué conserva el caso de uso compartido?",
  "answers": [
    [
      "La misma política y controles para sus diferentes entradas.",
      "Compartir la coordinación reduce divergencias."
    ],
    [
      "Un privilegio ilimitado para el importador por ser interno.",
      "Cada entrada necesita una identidad y permisos definidos."
    ],
    [
      "Todas las consultas y renderizados dentro del mismo método.",
      "La coordinación debe mantener responsabilidades comprensibles."
    ]
  ],
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué representa mejor una operación de esta capa?",
      "answers": [
        [
          "Una intención de aplicación con resultado y efectos definidos.",
          "La coordinación expresa un caso de uso."
        ],
        [
          "Un método por cada campo interno sin reglas.",
          "Eso puede exponer un protocolo frágil de cambios."
        ],
        [
          "Un acceso ilimitado a cualquier tabla.",
          "No concentra adecuadamente las responsabilidades."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Compartir caso de uso obliga a compartir permisos?",
      "answers": [
        [
          "No; cada actor se evalúa bajo su identidad y política.",
          "El flujo puede reutilizarse conservando límites de acceso."
        ],
        [
          "Sí, todo llamador interno es administrador.",
          "La ubicación de la llamada no concede ese permiso."
        ],
        [
          "Sí, el controlador ya no necesita identificar al actor.",
          "La aplicación necesita un contexto de autorización."
        ]
      ]
    }
  ]
});
