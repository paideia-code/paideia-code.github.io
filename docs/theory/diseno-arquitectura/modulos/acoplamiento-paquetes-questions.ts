import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-modulos-acoplamiento-paquetes",
  "title": "Acoplamiento de paquetes",
  "source": "https://en.wikipedia.org/wiki/Acyclic_dependencies_principle",
  "prompt": "inscripciones depende de pagos, pagos depende de notificaciones y notificaciones depende de inscripciones para leer el nombre del curso. ¿Qué problema hay?",
  "answers": [
    [
      "Un ciclo: no se puede cambiar ni publicar ninguno sin afectar a los otros dos (ADP).",
      "Los tres se comportan como un solo módulo grande."
    ],
    [
      "Ninguno, mientras compile.",
      "Compilar no impide que cada cambio se propague a los tres módulos."
    ],
    [
      "Que pagos es demasiado abstracto (SAP).",
      "El problema visible es el ciclo, no la abstracción."
    ]
  ],
  "bankRevision": 1,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Cuál es la forma habitual de romper el ciclo?",
      "answers": [
        [
          "Invertir una dependencia: notificaciones define una interfaz que inscripciones implementa, o recibe los datos en un evento.",
          "La flecha cambia de sentido y el ciclo desaparece."
        ],
        [
          "Copiar las clases de inscripciones dentro de notificaciones.",
          "Duplica conocimiento y el ciclo reaparece en cuanto cambian."
        ],
        [
          "Unir los tres módulos en uno.",
          "Elimina el ciclo, pero también la separación que se quería."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "Según SDP, ¿de qué debería depender un paquete que cambia cada semana?",
      "answers": [
        [
          "De paquetes más estables que él.",
          "Así sus cambios no obligan a cambiar a otros."
        ],
        [
          "De paquetes que cambian todavía más.",
          "Recibiría todos sus cambios."
        ],
        [
          "De nada: los paquetes volátiles no pueden tener dependencias.",
          "Pueden tenerlas, hacia paquetes más estables."
        ]
      ]
    }
  ]
});
