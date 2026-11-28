import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-observabilidad-health-check",
  "title": "Health Check",
  "source": "https://learn.microsoft.com/en-us/azure/architecture/patterns/health-endpoint-monitoring",
  "answers": [
    [
      "Reiniciar procesos útiles por una falla que el reinicio no resuelve.",
      "La política puede amplificar el fallo común."
    ],
    [
      "Garantizar que la dependencia externa se recupere.",
      "Reiniciar el cliente no repara necesariamente el servicio remoto."
    ],
    [
      "Eliminar la necesidad de una señal de preparación.",
      "Las decisiones de reinicio y enrutamiento tienen propósitos distintos."
    ]
  ],
  "prompt": "¿Qué riesgo tiene usar una dependencia opcional como condición de vivacidad?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "Las recomendaciones opcionales fallan, pero el catálogo responde. ¿Qué sería peligroso?",
      "answers": [
        [
          "Usar ese fallo externo para reiniciar todas las instancias útiles.",
          "El reinicio no repara la dependencia y puede ampliar el incidente."
        ],
        [
          "Mantener una señal específica de degradación.",
          "Observar la función degradada puede ser útil."
        ],
        [
          "Definir un plazo para consultar recomendaciones.",
          "Limitar la espera ayuda a contener el fallo."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué demuestra una respuesta saludable de un endpoint?",
      "answers": [
        [
          "Que se cumplió esa comprobación, desde ese punto y en ese momento.",
          "Su alcance depende del contrato de la señal."
        ],
        [
          "Que todas las operaciones futuras tendrán éxito.",
          "La señal no cubre todos los recorridos y condiciones."
        ],
        [
          "Que los datos de negocio ya no necesitan invariantes.",
          "La salud operativa no sustituye las reglas de datos."
        ]
      ]
    }
  ]
});
