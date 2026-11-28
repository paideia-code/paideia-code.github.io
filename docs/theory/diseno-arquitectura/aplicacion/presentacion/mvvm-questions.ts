import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-arquitectura-presentacion-mvvm",
  "title": "MVVM — Model-View-ViewModel",
  "source": "https://learn.microsoft.com/en-us/dotnet/architecture/maui/mvvm",
  "prompt": "¿Qué pertenece al modelo de vista del catálogo?",
  "answers": [
    [
      "El estado de carga y las fichas adaptadas para la pantalla.",
      "Son necesidades de presentación que pueden derivarse del resultado de un caso de uso."
    ],
    [
      "La autoridad final para conceder acceso a una lección privada.",
      "La autorización debe conservarse en el límite de confianza adecuado."
    ],
    [
      "La obligación de conocer todos los widgets concretos.",
      "La separación busca evitar dependencias visuales innecesarias."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "La primera búsqueda responde después de la segunda. ¿Qué debe decidirse?",
      "answers": [
        [
          "Cómo impedir que una respuesta obsoleta sustituya el resultado vigente.",
          "El enlace de datos no conoce por sí solo la intención más reciente."
        ],
        [
          "Aceptar siempre la última respuesta recibida como la intención más reciente.",
          "Orden de llegada y orden de intención pueden diferir."
        ],
        [
          "Quitar toda validación del servidor.",
          "Eso no resuelve la carrera de presentación."
        ]
      ]
    }
  ]
});
