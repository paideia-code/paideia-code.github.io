import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-principios-portabilidad-aislar-dependencias-entorno",
  "title": "Aislar dependencias del entorno",
  "source": "https://docs.docker.com/build/building/multi-platform/",
  "answers": [
    [
      "Rutas, bibliotecas, fuentes y comportamiento del certificado.",
      "El mismo contrato puede ocultar dependencias de ejecución distintas."
    ],
    [
      "Solo que ambos entornos tengan la misma URL.",
      "La dirección no verifica compatibilidad de ejecución."
    ],
    [
      "Que usar un contenedor elimine todas las diferencias de plataforma.",
      "Arquitectura de CPU, sistema y dependencias siguen importando."
    ]
  ],
  "prompt": "¿Qué debemos comprobar al cambiar el entorno del generador?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué debe declarar un contrato común de almacenamiento?",
      "answers": [
        [
          "Las garantías y resultados que necesita su consumidor.",
          "Una firma común no demuestra una semántica común."
        ],
        [
          "Que todos los proveedores tienen idéntica latencia y atomicidad.",
          "Esas capacidades deben comprobarse, no suponerse."
        ],
        [
          "Cada opción particular de todos los proveedores posibles.",
          "Un contrato puede limitarse a necesidades reales del consumidor."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Cuándo aporta valor aislar una dependencia?",
      "answers": [
        [
          "Cuando concentra una variación relevante y limita el alcance del cambio.",
          "La frontera debe responder al contexto real."
        ],
        [
          "Siempre que se pueda crear una interfaz adicional.",
          "Una interfaz sin variación ni propósito puede añadir trabajo."
        ],
        [
          "Solo si garantiza cero cambios en cualquier migración.",
          "Aislar reduce el alcance; no promete adaptaciones inexistentes."
        ]
      ]
    }
  ]
});
