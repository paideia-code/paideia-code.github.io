import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-modelado-dominio-bounded-contexts",
  "title": "Bounded contexts",
  "source": "https://martinfowler.com/bliki/BoundedContext.html",
  "prompt": "¿Cómo relacionamos Curso de Contenido con la oferta de Inscripciones?",
  "answers": [
    [
      "Mediante identidad y un contrato con significado acordado.",
      "No es necesario compartir toda la representación interna."
    ],
    [
      "Compartiendo sin restricciones todas las tablas.",
      "Eso debilita la autoridad de cada límite."
    ],
    [
      "Suponiendo que el nombre Curso garantiza igualdad semántica.",
      "Los términos pueden tener significados distintos."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué sugiere que una frontera necesita revisión?",
      "answers": [
        [
          "Cambios frecuentes que exigen modificar ambos lados de forma inseparable.",
          "Puede existir conocimiento mal distribuido."
        ],
        [
          "Que los lados usen lenguajes distintos.",
          "La tecnología no determina por sí sola el contexto."
        ],
        [
          "Que exista un contrato publicado.",
          "Un contrato explícito puede ser parte de un límite sano."
        ]
      ]
    }
  ]
});
