import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-modulos-metricas-paquetes",
  "title": "Métricas de paquetes",
  "source": "https://en.wikipedia.org/wiki/Software_package_metrics",
  "prompt": "Un paquete tiene Ca = 8 (lo usan 8 paquetes) y Ce = 2 (usa 2). ¿Cuál es su inestabilidad I?",
  "answers": [
    [
      "0,2: es bastante estable.",
      "I = Ce / (Ca + Ce) = 2 / 10."
    ],
    [
      "0,8: es inestable.",
      "Eso sería Ca / (Ca + Ce); la fórmula usa las dependencias salientes en el numerador."
    ],
    [
      "4: depende de cuatro veces más paquetes.",
      "I siempre está entre 0 y 1."
    ]
  ],
  "bankRevision": 1,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "Un paquete con I = 0,1 y A = 0 está en…",
      "answers": [
        [
          "La zona de dolor: estable y concreto, difícil de cambiar.",
          "Muchos dependen de detalles concretos."
        ],
        [
          "La zona de inutilidad.",
          "Esa es la combinación abstracta e inestable."
        ],
        [
          "La secuencia principal.",
          "Para estar cerca, con I = 0,1 debería tener A cercana a 0,9."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Cómo conviene usar estas métricas?",
      "answers": [
        [
          "Como señal para revisar paquetes que se alejan mucho de la secuencia principal.",
          "Son una ayuda para encontrar problemas, no una nota que optimizar."
        ],
        [
          "Como objetivo obligatorio de D = 0 en todos los paquetes.",
          "Llevaría a crear abstracciones inútiles."
        ],
        [
          "Solo en proyectos Java.",
          "Se pueden calcular para cualquier lenguaje con módulos."
        ]
      ]
    }
  ]
});
