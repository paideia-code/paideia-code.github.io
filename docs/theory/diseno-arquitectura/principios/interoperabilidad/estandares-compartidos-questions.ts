import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-principios-interoperabilidad-estandares-compartidos",
  "title": "Estándares y convenciones compartidas",
  "source": "https://www.sei.cmu.edu/library/approaches-to-constructive-interoperability/",
  "prompt": "Ambos servicios usan JSON. ¿Qué falta acordar para una fecha?",
  "answers": [
    [
      "Su representación, unidad o formato y tratamiento de zona horaria.",
      "El formato de transporte no define toda la semántica del campo."
    ],
    [
      "Nada: JSON impone una zona horaria universal.",
      "JSON no impone esa regla de negocio."
    ],
    [
      "Solo cuántos procesos consumen el mensaje.",
      "El número de procesos no define el significado de la fecha."
    ]
  ],
  "bankRevision": 2,
  "followUps": [
    {
      "id": "2",
      "prompt": "¿Qué falta después de acordar una marca temporal RFC 3339?",
      "answers": [
        [
          "Explicar qué hecho representa el instante y qué restricciones adicionales tiene el contrato.",
          "El formato no determina si se trata de una confirmación, recepción u otro hecho."
        ],
        [
          "Elegir obligatoriamente el mismo lenguaje de programación.",
          "El intercambio puede funcionar entre lenguajes distintos."
        ],
        [
          "Sustituirla por una hora local sin desplazamiento.",
          "Eliminar esa información puede introducir ambigüedad."
        ]
      ],
      "source": "https://www.rfc-editor.org/rfc/rfc3339"
    },
    {
      "id": "3",
      "prompt": "Se adopta CloudEvents para describir eventos. ¿Qué sigue necesitando acuerdo?",
      "answers": [
        [
          "El significado y las reglas de los datos del negocio.",
          "Un contexto común de evento no define qué significa una matrícula confirmada."
        ],
        [
          "Nada: todos los conceptos del dominio quedan definidos por CloudEvents.",
          "La especificación no modela el negocio particular."
        ],
        [
          "Que todos los consumidores compartan tablas con el productor.",
          "Un formato común no requiere almacenamiento compartido."
        ]
      ],
      "source": "https://cloudevents.io/"
    }
  ]
});
