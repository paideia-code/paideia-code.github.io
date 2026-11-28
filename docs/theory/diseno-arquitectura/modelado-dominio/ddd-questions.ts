import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-modelado-dominio-ddd",
  "title": "DDD",
  "source": "https://martinfowler.com/bliki/BoundedContext.html",
  "prompt": "¿Qué hace útil un modelo de dominio?",
  "answers": [
    [
      "Que permita expresar y discutir reglas con significado coherente.",
      "El modelo conecta conocimiento del negocio y decisiones de software."
    ],
    [
      "Que copie exactamente las tablas existentes.",
      "La persistencia no define todo el comportamiento."
    ],
    [
      "Que use siempre el mayor número de patrones tácticos.",
      "Las herramientas se eligen por el problema."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿DDD obliga a desplegar un servicio por entidad?",
      "answers": [
        [
          "No; modelado, módulos y despliegue tienen decisiones relacionadas pero distintas.",
          "Una entidad no define por sí sola una unidad autónoma de operación."
        ],
        [
          "Sí, cualquier entidad necesita su base propia.",
          "Eso no es un requisito de DDD."
        ],
        [
          "Sí, para poder utilizar lenguaje ubicuo.",
          "El lenguaje no depende de una topología concreta."
        ]
      ]
    }
  ]
});
