import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-patrones-interoperabilidad-anti-corruption-layer",
  "title": "Anti-Corruption Layer",
  "source": "https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer",
  "prompt": "Dos sistemas usan activo con significados diferentes. ¿Qué debe hacer la integración?",
  "answers": [
    [
      "Acordar una traducción que conserve las diferencias relevantes.",
      "Coincidir en una palabra no implica equivalencia del modelo."
    ],
    [
      "Copiar el estado sin estudiar su significado.",
      "Eso puede atribuir reglas incorrectas al receptor."
    ],
    [
      "Cambiar todas las reglas internas para imitar al proveedor.",
      "La frontera permite proteger decisiones del modelo propio."
    ]
  ],
  "bankRevision": 2,
  "followUps": [
    {
      "id": "2",
      "prompt": "¿Qué diferencia una capa anticorrupción de un traductor aislado?",
      "answers": [
        [
          "Su objetivo es proteger el modelo propio durante la integración y puede utilizar varias traducciones.",
          "El alcance se define por la frontera semántica, no por convertir un único documento."
        ],
        [
          "Que siempre debe ejecutarse en otro servidor.",
          "Puede ser un componente dentro de la aplicación."
        ],
        [
          "Que elimina las diferencias entre los negocios.",
          "Las diferencias siguen existiendo y deben representarse correctamente."
        ]
      ]
    },
    {
      "id": "3",
      "prompt": "El proveedor cambia su código de error para cupo agotado. ¿Dónde conviene adaptar esa particularidad?",
      "answers": [
        [
          "En la frontera de integración, conservando el resultado de negocio entendido por el dominio.",
          "La capa evita dispersar detalles externos entre las reglas internas."
        ],
        [
          "En cada entidad interna que pudiera consultar el proveedor.",
          "Eso propaga el modelo externo por la aplicación."
        ],
        [
          "En el dominio, tratándolo siempre como confirmación.",
          "Ocultar el rechazo produciría un resultado incorrecto."
        ]
      ]
    }
  ]
});
