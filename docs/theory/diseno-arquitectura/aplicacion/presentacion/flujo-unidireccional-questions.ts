import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-presentacion-flujo-unidireccional",
  "title": "Flujo unidireccional",
  "source": "https://redux.js.org/understanding/thinking-in-redux/three-principles",
  "prompt": "En un flujo unidireccional, ¿cómo cambia el estado cuando el usuario pulsa «Inscribirme»?",
  "answers": [
    [
      "La vista despacha una acción; un reductor calcula el nuevo estado; la vista se redibuja con él.",
      "El estado solo cambia por un camino."
    ],
    [
      "La vista modifica directamente el estado compartido.",
      "Eso rompe el flujo unidireccional."
    ],
    [
      "El reductor llama a la API y actualiza la vista.",
      "El reductor es una función pura: no hace llamadas ni toca la vista."
    ]
  ],
  "bankRevision": 1,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Dónde va la llamada a la API de inscripción?",
      "answers": [
        [
          "En un efecto (thunk, saga, effect) que despacha acciones con el resultado.",
          "Así el reductor sigue siendo puro."
        ],
        [
          "En el reductor, porque ahí se calcula el estado.",
          "Un reductor con efectos no se puede reproducir ni probar de forma simple."
        ],
        [
          "En la vista.",
          "La vista solo despacha intenciones."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Cuándo no compensa este enfoque?",
      "answers": [
        [
          "En pantallas simples con estado local que nadie más usa.",
          "La ceremonia supera al beneficio."
        ],
        [
          "Cuando varias pantallas comparten estado.",
          "Ahí es donde más ayuda."
        ],
        [
          "Cuando se quiere depurar viajando en el tiempo.",
          "Es una de sus ventajas."
        ]
      ]
    }
  ]
});
