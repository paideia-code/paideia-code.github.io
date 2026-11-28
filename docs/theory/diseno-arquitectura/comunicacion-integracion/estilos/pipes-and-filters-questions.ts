import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-pipes-and-filters",
  "title": "Pipes and Filters",
  "source": "https://www.enterpriseintegrationpatterns.com/patterns/messaging/PipesAndFilters.html",
  "prompt": "¿Qué contrato evita que la importación eluda reglas de publicación?",
  "answers": [
    [
      "Guardar borradores y llamar explícitamente al caso de publicación cuando corresponda.",
      "Transformar datos no autoriza publicarlos."
    ],
    [
      "Publicar cualquier registro por haber pasado validación estructural.",
      "Estructura válida y publicación autorizada son condiciones distintas."
    ],
    [
      "Suponer que varios filtros forman una transacción global.",
      "La conexión entre etapas no aporta esa garantía."
    ]
  ],
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué cambia al paralelizar una etapa?",
      "answers": [
        [
          "Pueden cambiar orden de finalización y presión sobre dependencias.",
          "El contrato debe contemplarlo."
        ],
        [
          "La garantía de publicación autorizada aparece automáticamente.",
          "Paralelizar no concede ni verifica permisos."
        ],
        [
          "Se obtiene una transacción global por conexión.",
          "Los canales no añaden esa atomicidad."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué necesita reejecutar una importación con resultados parciales?",
      "answers": [
        [
          "Identidades y una política explícita para lo ya aplicado.",
          "Transformar de nuevo no basta para evitar duplicados."
        ],
        [
          "Borrar cualquier historial antes de repetir.",
          "Eso pierde el reconocimiento del progreso."
        ],
        [
          "Suponer que cada fila inválida nunca volverá a llegar.",
          "Puede repetirse el mismo lote."
        ]
      ]
    }
  ]
});
