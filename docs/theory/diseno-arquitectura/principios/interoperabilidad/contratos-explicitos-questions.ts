import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-principios-interoperabilidad-contratos-explicitos",
  "title": "Contratos explícitos y significado compartido",
  "source": "https://www.sei.cmu.edu/library/approaches-to-constructive-interoperability/",
  "prompt": "Avisos recibe InscribirAlumno, antes de que se haya reservado cupo. ¿Qué puede afirmar?",
  "answers": [
    [
      "Solo que se solicitó una inscripción; necesita su resultado para anunciar una matrícula confirmada.",
      "Un comando expresa una intención y puede ser rechazado."
    ],
    [
      "Que la matrícula está confirmada porque el mensaje se pudo leer.",
      "La recepción no demuestra que se haya completado la operación."
    ],
    [
      "Que hay cupo porque la solicitud incluye cursoId.",
      "La identidad del curso no informa de su capacidad disponible."
    ]
  ],
  "revision": 2,
  "bankRevision": 2,
  "followUps": [
    {
      "id": "2",
      "prompt": "Una API responde «aceptado» al dejar una solicitud en una cola. ¿Qué debe explicar el contrato?",
      "answers": [
        [
          "Que la aceptación no confirma aún la matrícula y cómo conocer el resultado final.",
          "La aceptación de trabajo y su finalización son estados diferentes."
        ],
        [
          "Que el cliente ya puede asumir una matrícula confirmada.",
          "La solicitud puede ser rechazada posteriormente."
        ],
        [
          "Solo la estructura JSON de la solicitud.",
          "La forma no explica el significado del resultado."
        ]
      ]
    },
    {
      "id": "3",
      "prompt": "El campo estado conserva su tipo y valores, pero confirmado pasa a significar pendiente. ¿Qué ocurrió?",
      "answers": [
        [
          "Una ruptura semántica del contrato.",
          "Los consumidores atribuyen al valor una garantía que el proveedor dejó de cumplir."
        ],
        [
          "Un cambio compatible porque el esquema no varió.",
          "La compatibilidad incluye el significado, además de la sintaxis."
        ],
        [
          "Una mejora de durabilidad de la entrega.",
          "El significado de un estado no define cómo se conserva el mensaje."
        ]
      ]
    }
  ]
});
