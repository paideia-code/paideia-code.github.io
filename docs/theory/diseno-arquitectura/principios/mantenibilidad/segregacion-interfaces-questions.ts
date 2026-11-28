import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-principles-segregacion-interfaces",
  "title": "Segregación de interfaces (ISP)",
  "source": "https://objectmentor.com/resources/articles/Principles_and_Patterns.pdf",
  "prompt": "¿Por qué separar generación de PDF y diagnóstico del proveedor para consumidores distintos?",
  "answers": [
    [
      "Para que cada consumidor dependa de la capacidad que utiliza.",
      "El proveedor puede implementar más de un contrato."
    ],
    [
      "Porque un adaptador solo puede implementar una interfaz.",
      "Un adaptador puede satisfacer contratos diferentes."
    ],
    [
      "Para evitar cualquier comprobación de permisos.",
      "La segregación no reemplaza autorización."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Cuándo dividir un contrato aporta poco?",
      "answers": [
        [
          "Cuando los mismos consumidores necesitan siempre juntas las operaciones separadas.",
          "La separación debe reducir una dependencia real."
        ],
        [
          "Cuando los consumidores tienen necesidades distintas.",
          "Ese es un motivo para estudiar la segregación."
        ],
        [
          "Cuando elimina métodos administrativos que emisión no necesita.",
          "Eso puede reducir dependencias ajenas a emisión."
        ]
      ]
    }
  ]
});
