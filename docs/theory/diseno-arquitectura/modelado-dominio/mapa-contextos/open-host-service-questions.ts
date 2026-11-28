import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-patrones-interoperabilidad-open-host-service",
  "title": "Open Host Service",
  "source": "https://quality.arc42.org/qualities/interoperability",
  "prompt": "¿Qué significa abierto en este patrón?",
  "answers": [
    [
      "Un protocolo de integración definido para los consumidores previstos.",
      "El acceso sigue sujeto a los controles pertinentes."
    ],
    [
      "Que cualquier actor puede consultar cualquier matrícula.",
      "Un protocolo común no concede permisos."
    ],
    [
      "Que los consumidores deben escribir directamente en las tablas.",
      "El contrato evita depender de esos detalles internos."
    ]
  ],
  "bankRevision": 2,
  "followUps": [
    {
      "id": "2",
      "prompt": "Un único consumidor necesita un formato muy particular. ¿Qué alternativa conserva mejor un protocolo común coherente?",
      "answers": [
        [
          "Evaluar un adaptador específico para esa necesidad.",
          "No toda particularidad debe convertirse en una obligación para todos los consumidores."
        ],
        [
          "Añadir siempre todas sus estructuras internas al contrato común.",
          "Eso acopla la interfaz general a detalles de un participante."
        ],
        [
          "Darle acceso de escritura a las tablas del proveedor.",
          "Ese acceso evita el contrato y expone detalles internos."
        ]
      ],
      "source": "https://www.domainlanguage.com/wp-content/uploads/2016/05/DDD_Reference_2015-03.pdf"
    },
    {
      "id": "3",
      "prompt": "Dos consumidores utilizan la misma consulta de matrícula. ¿Qué implica para sus permisos?",
      "answers": [
        [
          "Deben aplicarse los controles correspondientes a cada consumidor y recurso.",
          "Compartir protocolo no comparte automáticamente privilegios."
        ],
        [
          "Que pueden consultar exactamente todas las mismas matrículas.",
          "Las políticas de autorización pueden diferir."
        ],
        [
          "Que la consulta ya no necesita autenticación.",
          "Abierto no significa acceso anónimo."
        ]
      ]
    }
  ]
});
