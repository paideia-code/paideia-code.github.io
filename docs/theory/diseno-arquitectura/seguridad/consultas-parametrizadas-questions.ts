import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-seguridad-consultas-parametrizadas",
  "title": "Consultas parametrizadas",
  "source": "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html",
  "prompt": "¿Cómo debe tratarse una columna de ordenación elegida por el cliente?",
  "answers": [
    [
      "Mapear una opción permitida a un identificador conocido.",
      "Los valores parametrizados y los identificadores SQL tienen reglas distintas."
    ],
    [
      "Concatenar cualquier texto que llegue como columna.",
      "Eso deja al cliente influir en la estructura."
    ],
    [
      "Asumir que un parámetro de valor reemplaza cualquier sintaxis SQL.",
      "Los parámetros no sustituyen arbitrariamente identificadores."
    ]
  ],
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué conserva el riesgo de inyección?",
      "answers": [
        [
          "Concatenar datos no confiables en el SQL antes de prepararlo.",
          "La preparación posterior no separa lo ya mezclado."
        ],
        [
          "Entregar el título por un parámetro del driver.",
          "Ese es el mecanismo previsto para valores."
        ],
        [
          "Elegir una columna mediante una opción permitida del servidor.",
          "La estructura se mantiene controlada."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Parametrizar hace barato cualquier patrón de búsqueda?",
      "answers": [
        [
          "No; coste y semántica de la consulta necesitan diseño.",
          "La seguridad de estructura no garantiza rendimiento."
        ],
        [
          "Sí, todo filtro usa un índice eficiente.",
          "El plan depende de consulta y datos."
        ],
        [
          "Sí, porque se elimina cualquier entrada del cliente.",
          "Los valores siguen influyendo bajo su contrato."
        ]
      ]
    }
  ]
});
