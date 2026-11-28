import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-sistemas-api-gateway-bff",
  "title": "API Gateway y BFF",
  "source": "https://samnewman.io/patterns/architectural/bff/",
  "prompt": "¿Qué problema resuelve principalmente un API Gateway?",
  "answers": [
    [
      "Ofrecer un único punto de entrada que enruta y aplica preocupaciones comunes (autenticación, límites, TLS).",
      "Los clientes no necesitan conocer cada servicio interno."
    ],
    [
      "Reemplazar a los servicios internos.",
      "Solo los expone; la lógica sigue en ellos."
    ],
    [
      "Guardar los datos de todos los servicios.",
      "No es una base de datos."
    ]
  ],
  "bankRevision": 1,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "La app móvil necesita una respuesta compacta y la web una más completa. ¿Qué patrón ayuda?",
      "answers": [
        [
          "Backend for Frontend: un backend por tipo de cliente.",
          "Cada BFF adapta y agrega datos para su interfaz."
        ],
        [
          "Un solo endpoint genérico con todos los campos.",
          "Obliga al móvil a descargar datos que no usa."
        ],
        [
          "Llamar desde el móvil a cada microservicio.",
          "Aumenta llamadas, latencia y acoplamiento."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué riesgo tiene poner reglas de negocio en el gateway?",
      "answers": [
        [
          "Se convierte en un monolito central que todos los equipos deben tocar.",
          "El gateway debe ser delgado."
        ],
        [
          "Ninguno, es el lugar ideal.",
          "Concentra cambios de todos los dominios."
        ],
        [
          "Que deja de enrutar peticiones.",
          "El problema es de acoplamiento, no de enrutamiento."
        ]
      ]
    }
  ]
});
