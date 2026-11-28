import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-codigo-code-smells",
  "title": "Code smells",
  "source": "https://martinfowler.com/bliki/CodeSmell.html",
  "prompt": "El método inscribir recibe siete parámetros: tres cadenas de identificadores, un monto, una moneda, un booleano esEmpresa y un empresaId opcional. ¿Qué olores reconoces primero?",
  "answers": [
    [
      "Lista larga de parámetros y obsesión por primitivos.",
      "Los datos viajan juntos sin nombre y los conceptos del dominio son cadenas y números sueltos."
    ],
    [
      "Envidia de funcionalidad.",
      "Ese olor aparece cuando un método usa más datos de otra clase que de la suya."
    ],
    [
      "Ninguno, porque el método funciona.",
      "Un olor no es un error: el código puede funcionar y aun así ser difícil de cambiar."
    ]
  ],
  "bankRevision": 1,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "Agregar un medio de pago obliga a cambiar el checkout, el correo, la factura y el panel de administración. ¿Qué olor es?",
      "answers": [
        [
          "Cirugía de escopeta.",
          "Un solo cambio conceptual se reparte entre muchas clases."
        ],
        [
          "Cambio divergente.",
          "Es el olor inverso: una sola clase cambia por muchos motivos distintos."
        ],
        [
          "Clase grande.",
          "El problema no es el tamaño de una clase, sino la dispersión del cambio."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "Dos funciones de módulos distintos tienen el mismo código, pero una calcula el precio para estudiantes y la otra para empresas, y cada negocio las cambia por su lado. ¿Qué haces?",
      "answers": [
        [
          "Probablemente dejarlas separadas: el parecido es accidental.",
          "Solo es duplicación real si representan el mismo conocimiento y cambian por el mismo motivo."
        ],
        [
          "Extraer siempre una función común.",
          "Unificar conocimiento distinto acopla dos reglas que evolucionan por separado."
        ],
        [
          "Borrar una de las dos.",
          "Cambiaría el comportamiento de uno de los casos."
        ]
      ]
    }
  ]
});
