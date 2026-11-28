import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-principios-disponibilidad-preparar-recuperacion",
  "title": "Preparar y comprobar la recuperación",
  "source": "https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery",
  "answers": [
    [
      "Que existe una copia, pero aún hay que demostrar su restauración útil.",
      "También importan claves, dependencias, integridad y duración."
    ],
    [
      "Que la recuperación del servicio cumple cualquier RTO.",
      "Crear una copia no mide el tiempo de restauración."
    ],
    [
      "Que no se puede perder ninguna inscripción posterior.",
      "La pérdida admisible depende del punto recuperable y del mecanismo de respaldo."
    ]
  ],
  "prompt": "¿Qué evidencia aporta una copia terminada correctamente?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué diferencia un objetivo RTO de una evidencia de recuperación?",
      "answers": [
        [
          "El objetivo expresa lo requerido; la evidencia muestra lo alcanzado en un escenario.",
          "Declarar un plazo no demuestra poder cumplirlo."
        ],
        [
          "El RTO es siempre el tiempo exacto de copia.",
          "Incluye recuperar la operación, no solo copiar datos."
        ],
        [
          "Un respaldo exitoso convierte cualquier RTO en garantizado.",
          "Faltan tiempo, dependencias y comprobaciones de restauración."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "El respaldo está fuera de la zona caída, pero su clave solo está dentro. ¿Qué revela?",
      "answers": [
        [
          "Una dependencia que puede impedir recuperar los datos.",
          "La recuperación requiere acceso utilizable a todas sus piezas."
        ],
        [
          "Que el cifrado garantiza acceso durante el fallo.",
          "El cifrado protege datos; no asegura disponibilidad de la clave."
        ],
        [
          "Que ya no hace falta restaurar.",
          "El objetivo de recuperación sigue pendiente."
        ]
      ]
    }
  ]
});
