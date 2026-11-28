import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-repository",
  "title": "Repository",
  "source": "https://martinfowler.com/eaaCatalog/repository.html",
  "prompt": "¿Qué debería expresar el contrato en este enfoque?",
  "answers": [
    [
      "Necesidades de recuperación y persistencia de objetos del dominio.",
      "El consumidor trabaja con el modelo y sus límites."
    ],
    [
      "Cada detalle de todas las tablas del motor.",
      "Eso vuelve a acoplarlo a la representación técnica."
    ],
    [
      "Una garantía de que cualquier cambio de base será gratuito.",
      "Diferencias de semántica y capacidades pueden exigir adaptación."
    ]
  ],
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué conviene evitar en un repositorio orientado al dominio?",
      "answers": [
        [
          "Obligar al consumidor a construir consultas específicas del ORM.",
          "Eso filtra decisiones técnicas del almacenamiento."
        ],
        [
          "Expresar ausencia mediante un resultado claro.",
          "El consumidor necesita conocerla."
        ],
        [
          "Definir cómo se detecta un conflicto de versión.",
          "Forma parte de un contrato útil de persistencia."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Guardar siempre equivale a confirmar?",
      "answers": [
        [
          "No; depende del contrato de la unidad de trabajo.",
          "La confirmación puede ocurrir al terminar la operación completa."
        ],
        [
          "Sí, por usar el nombre Repository.",
          "El nombre no fija el momento de commit."
        ],
        [
          "Sí, aunque la conexión la controle otra transacción.",
          "La frontera real sigue siendo decisiva."
        ]
      ]
    }
  ]
});
