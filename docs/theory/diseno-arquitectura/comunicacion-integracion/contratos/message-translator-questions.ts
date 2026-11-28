import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-patrones-interoperabilidad-message-translator",
  "title": "Message Translator",
  "source": "https://www.enterpriseintegrationpatterns.com/patterns/messaging/MessageTranslator.html",
  "prompt": "¿Qué debe conservar el traductor al renombrar enrollmentId?",
  "answers": [
    [
      "La identidad de la matrícula representada.",
      "Cambiar la representación no debe inventar otra matrícula."
    ],
    [
      "Un identificador nuevo cada vez que recibe el mensaje.",
      "Eso puede convertir reentregas en identidades distintas."
    ],
    [
      "Solo que el resultado sea JSON válido.",
      "El formato válido no garantiza significado equivalente."
    ]
  ],
  "bankRevision": 2,
  "followUps": [
    {
      "id": "2",
      "prompt": "¿Dónde debe desplegarse obligatoriamente un Message Translator?",
      "answers": [
        [
          "No tiene un despliegue obligatorio: puede formar parte de un adaptador o ser un componente separado.",
          "El patrón define una responsabilidad de traducción, no una topología única."
        ],
        [
          "Siempre en un microservicio propio.",
          "Separar el proceso es una decisión adicional con costes operativos."
        ],
        [
          "Siempre dentro del broker.",
          "No todos los brokers realizan transformaciones y el patrón no lo exige."
        ]
      ]
    },
    {
      "id": "3",
      "prompt": "El mensaje no contiene el dato necesario para el destino. ¿Qué puede hacer el traductor?",
      "answers": [
        [
          "Aplicar una política acordada: obtenerlo de una fuente definida, rechazar o representar su ausencia.",
          "La solución necesita conservar el significado y declarar sus dependencias."
        ],
        [
          "Inventar un valor que satisfaga el tipo.",
          "Que el resultado sea válido sintácticamente no lo hace verdadero."
        ],
        [
          "Cambiar el identificador para tratarlo como una operación nueva.",
          "Eso no aporta el dato que falta y puede romper la identidad."
        ]
      ]
    }
  ]
});
