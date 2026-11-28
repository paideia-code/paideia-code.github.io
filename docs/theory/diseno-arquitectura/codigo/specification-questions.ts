import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-specification",
  "title": "Specification",
  "source": "https://martinfowler.com/apsupp/spec.pdf",
  "prompt": "¿Qué no aporta evaluar una especificación antes de guardar?",
  "answers": [
    [
      "Coordinación automática con una escritura concurrente.",
      "La condición puede cambiar antes de confirmar."
    ],
    [
      "Una expresión reutilizable de una condición.",
      "Ese es el propósito del mecanismo."
    ],
    [
      "La posibilidad de componer criterios bajo reglas explícitas.",
      "La composición forma parte de sus usos."
    ]
  ],
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué exige ofrecer la misma especificación en memoria y en SQL?",
      "answers": [
        [
          "Acordar cómo se conserva su semántica en ambos lugares.",
          "Nulos y comparaciones pueden comportarse distinto."
        ],
        [
          "Solo usar el mismo nombre de método.",
          "Los nombres no demuestran equivalencia."
        ],
        [
          "Que la consulta bloquee siempre todos los datos.",
          "No es una consecuencia universal de expresar un predicado."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué no protege una evaluación previa de PuedePublicarse?",
      "answers": [
        [
          "Que nadie cambie las lecciones antes del commit.",
          "La persistencia necesita coordinación para conservar la condición."
        ],
        [
          "Que el criterio pueda reutilizarse.",
          "La reutilización es parte de su intención."
        ],
        [
          "Que el negocio pueda dar nombre a una regla.",
          "El nombre ayuda a discutir su significado."
        ]
      ]
    }
  ]
});
