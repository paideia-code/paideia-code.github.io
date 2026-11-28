import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-arquitectura-sistema-monolito",
  "title": "Monolito",
  "source": "https://martinfowler.com/bliki/MonolithFirst.html",
  "prompt": "¿Dos réplicas de la misma aplicación cambian necesariamente su estilo a microservicios?",
  "answers": [
    [
      "No; replicación y unidad de despliegue son decisiones distintas.",
      "Seguimos publicando la misma unidad lógica."
    ],
    [
      "Sí, por existir dos procesos.",
      "Los procesos son instancias de la misma aplicación."
    ],
    [
      "Sí, si usan un balanceador.",
      "Repartir tráfico no crea límites de servicio independientes."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué justifica primero evaluar una separación?",
      "answers": [
        [
          "Una necesidad concreta de cambio, carga o aislamiento.",
          "La distribución debe responder a un problema medible."
        ],
        [
          "La cantidad de carpetas únicamente.",
          "La estructura visual no demuestra un límite operativo."
        ],
        [
          "Que una dependencia externa haya fallado una vez.",
          "Puede ser suficiente una política local de resiliencia."
        ]
      ]
    }
  ]
});
