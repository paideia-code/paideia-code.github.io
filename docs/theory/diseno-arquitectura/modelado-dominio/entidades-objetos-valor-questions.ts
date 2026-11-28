import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-modelado-dominio-entidades-objetos-valor",
  "title": "Entidades y objetos valor",
  "source": "https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/implement-value-objects",
  "prompt": "¿Corregir el título cambia necesariamente la identidad del curso 42?",
  "answers": [
    [
      "No; la entidad conserva su identidad según el contrato del dominio.",
      "La identidad no se reduce al conjunto de atributos actuales."
    ],
    [
      "Sí, cualquier campo define una entidad diferente.",
      "Eso confunde estado e identidad."
    ],
    [
      "Sí, si el título también aparece en un DTO.",
      "La representación de transporte no redefine su identidad."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Un objeto Capacidad válido evita dos reservas simultáneas del último cupo?",
      "answers": [
        [
          "No; el estado persistente necesita coordinación adicional.",
          "La validez de un valor no coordina escrituras compartidas."
        ],
        [
          "Sí, por ser inmutable.",
          "Dos operaciones pueden crear valores distintos y competir al guardar."
        ],
        [
          "Sí, si se representa como record.",
          "La sintaxis del valor no crea una transacción."
        ]
      ]
    }
  ]
});
