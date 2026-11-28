import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-rendimiento-cache-aside",
  "title": "Cache-Aside",
  "source": "https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside",
  "answers": [
    [
      "Que existe una política de expiración de la copia.",
      "No acredita que cada lector vea inmediatamente el último cambio."
    ],
    [
      "Que la caché es coherente en todo momento.",
      "Puede haber cambios dentro de ese plazo."
    ],
    [
      "Que la inscripción puede reservar basándose solo en esa copia.",
      "La reserva requiere su garantía de negocio."
    ]
  ],
  "prompt": "¿Qué demuestra un TTL de cinco minutos para una copia?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Por qué invalidar después de guardar no garantiza una copia inmediatamente coherente?",
      "answers": [
        [
          "Un lector anterior puede cargar después un valor viejo.",
          "Las operaciones del lector y escritor pueden intercalarse."
        ],
        [
          "Porque toda caché escribe siempre antes que la base.",
          "El patrón no impone ese orden universal."
        ],
        [
          "Porque un TTL vuelve imposible actualizar la entrada.",
          "El TTL regula expiración, no prohíbe actualizaciones."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "Cien solicitudes fallan simultáneamente en la misma clave. ¿Qué riesgo aparece?",
      "answers": [
        [
          "Cien cargas concurrentes del origen para reconstruir la misma copia.",
          "La ausencia compartida puede concentrar trabajo aunque antes hubiera pocos accesos al origen."
        ],
        [
          "Una garantía de que solo una llegará a la base.",
          "Cache-Aside por sí solo no agrupa cargas."
        ],
        [
          "La desaparición del contrato de frescura.",
          "La frescura sigue siendo parte del contrato."
        ]
      ]
    }
  ]
});
