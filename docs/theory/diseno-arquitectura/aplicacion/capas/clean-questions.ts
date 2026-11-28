import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-arquitectura-interna-clean",
  "title": "Clean",
  "source": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
  "prompt": "¿Hacia dónde apunta la dependencia de código del adaptador SQL?",
  "answers": [
    [
      "Hacia el contrato que necesita la política interna.",
      "El detalle se adapta a una capacidad definida por su consumidor."
    ],
    [
      "Desde la regla del curso hacia un SDK concreto obligatorio.",
      "Eso acopla la política al detalle externo."
    ],
    [
      "Siempre en la misma dirección que cada llamada en ejecución.",
      "Llamadas y dependencias de código pueden tener direcciones distintas."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué demuestra crear cuatro directorios llamados capas?",
      "answers": [
        [
          "Nada por sí solo sobre la dirección real de dependencias.",
          "Hay que revisar importaciones, contratos y estado expuesto."
        ],
        [
          "Que todos los cambios de base serán gratuitos.",
          "La compatibilidad semántica requiere adaptación."
        ],
        [
          "Que la concurrencia deja de importar.",
          "La persistencia compartida mantiene sus riesgos."
        ]
      ]
    }
  ]
});
