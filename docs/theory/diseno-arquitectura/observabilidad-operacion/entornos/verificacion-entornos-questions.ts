import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-portabilidad-verificacion-entornos",
  "title": "Verificación en los entornos objetivo",
  "source": "https://docs.docker.com/build/building/multi-platform/",
  "answers": [
    [
      "El contenido y la presentación requeridos, con diferencias permitidas explícitas.",
      "La equivalencia acordada no exige siempre identidad binaria."
    ],
    [
      "Solo que el archivo tenga la misma extensión.",
      "Eso no demuestra contenido ni legibilidad."
    ],
    [
      "Exigir bytes idénticos sin haberlo requerido.",
      "Sería una condición adicional a la definida."
    ]
  ],
  "prompt": "¿Qué comparación corresponde al contrato del certificado descrito?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "Dos PDFs tienen distintos hashes. ¿Basta para declarar que falló la portabilidad?",
      "answers": [
        [
          "No: hay que contrastar el contrato de equivalencia acordado.",
          "Los bytes pueden variar por diferencias permitidas."
        ],
        [
          "Sí: todo contrato de portabilidad exige bytes idénticos.",
          "La equivalencia depende del comportamiento requerido."
        ],
        [
          "No: abrir ambos archivos demuestra toda la equivalencia.",
          "Abrirlos no comprueba contenido, legibilidad ni otros requisitos."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué significa declarar un entorno soportado?",
      "answers": [
        [
          "Mantener un alcance concreto y evidencia del comportamiento requerido.",
          "El soporte tiene versiones, límites y continuidad."
        ],
        [
          "Que cualquier variante futura funcionará automáticamente.",
          "No se ha demostrado ese alcance ilimitado."
        ],
        [
          "Que solo debe arrancar el proceso.",
          "El contrato incluye las funciones necesarias."
        ]
      ]
    }
  ]
});
