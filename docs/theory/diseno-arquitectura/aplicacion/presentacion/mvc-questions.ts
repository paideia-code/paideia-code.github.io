import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-arquitectura-presentacion-mvc",
  "title": "MVC",
  "source": "https://martinfowler.com/eaaDev/uiArchs.html",
  "prompt": "¿Quién conserva la regla de dos lecciones en el ejemplo?",
  "answers": [
    [
      "El caso de uso y su política de dominio, también usados por otras entradas.",
      "La vista representa el resultado, no es la autoridad única."
    ],
    [
      "Solo el botón del navegador.",
      "Un cliente puede enviar la petición directamente."
    ],
    [
      "Solo el motor de plantillas.",
      "La presentación no debe ser el único límite del negocio."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿MVC determina la arquitectura de despliegue completa?",
      "answers": [
        [
          "No; organiza responsabilidades de presentación.",
          "Puede integrarse en varias topologías y estilos internos."
        ],
        [
          "Sí; exige tres servidores.",
          "No existe esa exigencia general."
        ],
        [
          "Sí; prohíbe casos de uso.",
          "Los controladores pueden delegar en ellos."
        ]
      ]
    }
  ]
});
