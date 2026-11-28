import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-architecture-comunicacion-integracion-consistencia-fallos-parciales",
  "title": "Consistencia y fallos parciales",
  "source": "https://aws.amazon.com/builders-library/challenges-with-distributed-systems/",
  "prompt": "¿Qué puede ocurrir tras confirmar una inscripción correctamente?",
  "answers": [
    [
      "Que una proyección de lectura siga mostrando un estado anterior.",
      "La confirmación y la propagación tienen límites diferentes."
    ],
    [
      "Que toda copia vea el cambio de inmediato por usar eventos.",
      "La publicación no establece esa garantía universal."
    ],
    [
      "Que la confirmación deba borrarse si el correo tarda.",
      "El aviso no decide el cupo."
    ]
  ],
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿La consistencia eventual fija automáticamente un máximo de cinco segundos?",
      "answers": [
        [
          "No; ese plazo necesita un contrato y mecanismo adicionales.",
          "Convergencia y límite temporal son condiciones diferentes."
        ],
        [
          "Sí, por definición universal.",
          "No existe ese plazo universal."
        ],
        [
          "Sí, si los servidores tienen reloj.",
          "Un reloj no garantiza entrega ni aplicación de cambios."
        ]
      ]
    }
  ]
});
