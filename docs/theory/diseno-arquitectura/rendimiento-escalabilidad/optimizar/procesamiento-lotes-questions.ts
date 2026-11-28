import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-rendimiento-procesamiento-lotes",
  "title": "Procesamiento por lotes",
  "source": "https://learn.microsoft.com/en-us/azure/well-architected/performance-efficiency/optimize-data-performance",
  "answers": [
    [
      "Más espera por elemento a cambio de amortizar costes.",
      "El lote puede mejorar capacidad sin reducir cada latencia."
    ],
    [
      "Entrega exactamente una vez de todos los avisos.",
      "La agrupación no añade esa garantía."
    ],
    [
      "Ausencia de resultados parciales en cualquier API.",
      "El contrato de la operación determina sus resultados."
    ]
  ],
  "prompt": "¿Qué compromiso introduce esperar a completar un lote?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "La demanda baja y el lote nunca llega a cien avisos. ¿Qué falta?",
      "answers": [
        [
          "Un plazo máximo de espera, además del tamaño máximo.",
          "El plazo permite procesar trabajo aunque el lote no se complete."
        ],
        [
          "Aumentar el tamaño mínimo.",
          "Eso puede prolongar todavía más la espera."
        ],
        [
          "Enviar avisos vacíos hasta completar cien.",
          "Añadir trabajo ficticio no resuelve el contrato de latencia."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "El proveedor acepta ocho elementos y rechaza dos. ¿Qué conserva el procesador?",
      "answers": [
        [
          "Identidad y resultado individual para decidir qué hacer con cada elemento.",
          "La unidad de envío no demuestra atomicidad del proveedor."
        ],
        [
          "Solo una marca de fallo para los diez.",
          "Se pierde información necesaria para evitar repeticiones incorrectas."
        ],
        [
          "Una garantía de que ningún aviso salió.",
          "La respuesta confirma que ocho sí fueron aceptados."
        ]
      ]
    }
  ]
});
