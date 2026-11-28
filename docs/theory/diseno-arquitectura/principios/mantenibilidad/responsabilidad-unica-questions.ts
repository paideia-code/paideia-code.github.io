import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-principles-responsabilidad-unica",
  "title": "Responsabilidad única (SRP)",
  "source": "https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html",
  "prompt": "¿Qué evidencia apoya separar elegibilidad y diseño del certificado?",
  "answers": [
    [
      "Cambian por motivos distintos y el diseño no debería alterar la regla.",
      "La frontera responde a presiones de cambio identificadas."
    ],
    [
      "Que una clase tiene más de un método.",
      "El número de métodos no define sus responsabilidades."
    ],
    [
      "Que todo paso de un recorrido necesita un servicio desplegable.",
      "Separar responsabilidades no exige separar despliegues."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué problema tiene dividir una responsabilidad cohesionada en muchas piezas sin propósito?",
      "answers": [
        [
          "Puede aumentar el esfuerzo para entender y modificar la misma regla.",
          "La fragmentación también tiene un coste de mantenibilidad."
        ],
        [
          "Garantiza que cada cambio afecte un solo lugar.",
          "Una regla dispersa puede exigir cambios coordinados."
        ],
        [
          "Elimina automáticamente todo acoplamiento.",
          "Las piezas siguen colaborando y pueden quedar más acopladas."
        ]
      ]
    }
  ]
});
