import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-patrones-interoperabilidad-published-language",
  "title": "Published Language",
  "source": "https://www.informit.com/store/domain-driven-design-tackling-complexity-in-the-heart-9780321125217",
  "prompt": "¿Qué comparte Published Language entre sistemas?",
  "answers": [
    [
      "Un lenguaje de intercambio con significado acordado.",
      "El acuerdo público permite traducir a modelos internos distintos."
    ],
    [
      "La obligación de usar las mismas tablas.",
      "El patrón no impone un almacén compartido."
    ],
    [
      "Únicamente nombres de campos sin explicación.",
      "El significado también forma parte del lenguaje."
    ]
  ],
  "bankRevision": 2,
  "followUps": [
    {
      "id": "2",
      "prompt": "Inscripciones refactoriza una clase interna sin cambiar su contrato publicado. ¿Qué deberían necesitar los consumidores?",
      "answers": [
        [
          "Ningún cambio debido únicamente a esa refactorización interna.",
          "El lenguaje de intercambio separa la colaboración de la estructura privada."
        ],
        [
          "Regenerar necesariamente todas sus entidades de dominio.",
          "El patrón no obliga a reflejar las clases del proveedor."
        ],
        [
          "Acceso directo a las nuevas tablas.",
          "La colaboración se mantiene mediante el contrato publicado."
        ]
      ]
    },
    {
      "id": "3",
      "prompt": "¿En qué se distinguen Published Language y Open Host Service?",
      "answers": [
        [
          "Uno define el lenguaje compartido y el otro un protocolo de integración ofrecido por el proveedor.",
          "Se complementan sin ser la misma responsabilidad."
        ],
        [
          "Published Language obliga a usar eventos y Open Host Service obliga a usar HTTP.",
          "La distinción no depende de esos transportes."
        ],
        [
          "El primero es solo documentación visual y el segundo solo autenticación.",
          "Ambos se refieren a acuerdos de integración más amplios."
        ]
      ],
      "source": "https://quality.arc42.org/approaches/open-host-service"
    }
  ]
});
