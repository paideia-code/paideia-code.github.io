import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-principles-abierto-cerrado",
  "title": "Abierto/cerrado (OCP)",
  "source": "https://blog.cleancoder.com/uncle-bob/2014/05/12/TheOpenClosedPrinciple.html",
  "prompt": "¿Qué significa cerrar el caso de emisión frente a cambios de motor PDF?",
  "answers": [
    [
      "Que esa variación pueda adaptarse sin reescribir su política estable.",
      "La protección se refiere a un eje de cambio concreto."
    ],
    [
      "Que ya nunca podrá modificarse ninguna regla de negocio.",
      "El principio no congela todos los requisitos futuros."
    ],
    [
      "Que cada posibilidad imaginada necesita un plugin desde el inicio.",
      "Las extensiones deben justificarse por necesidades reales."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué puede obligar a revisar una abstracción pensada para distintos motores PDF?",
      "answers": [
        [
          "Un requisito que cambie el significado o garantías del documento esperado.",
          "No todo cambio cabe en el eje de variación elegido."
        ],
        [
          "Añadir un adaptador que ya cumple el contrato.",
          "Esa es la variación que la frontera intenta admitir."
        ],
        [
          "Corregir el nombre de una variable interna.",
          "Eso no cambia necesariamente el contrato."
        ]
      ]
    }
  ]
});
