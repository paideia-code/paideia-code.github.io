import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-principios-seguridad-reducir-superficie-ataque",
  "title": "Reducir la superficie de ataque",
  "source": "https://cheatsheetseries.owasp.org/cheatsheets/Attack_Surface_Analysis_Cheat_Sheet.html",
  "answers": [
    [
      "Eliminar endpoints de depuración y autorizar la administración.",
      "Se retiran capacidades innecesarias y se controla el acceso requerido."
    ],
    [
      "Conservar depuración pública con una URL difícil de adivinar.",
      "Una dirección poco conocida sigue siendo accesible."
    ],
    [
      "Confiar en que el frontend no muestre el enlace de administración.",
      "Un cliente puede construir la petición directamente."
    ]
  ],
  "prompt": "¿Qué reduce la exposición del catálogo público?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué garantiza cambiar la URL de administración por una difícil de adivinar?",
      "answers": [
        [
          "No sustituye la autenticación ni la autorización.",
          "Conocer o descubrir la ruta no debe otorgar permisos."
        ],
        [
          "Que solo docentes autorizados podrán ejecutar sus acciones.",
          "La dirección no prueba identidad ni relación con el curso."
        ],
        [
          "Que desaparecen todas las entradas al sistema.",
          "La función sigue expuesta si puede alcanzarse."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Cuál reduce una capacidad innecesaria sin cambiar la función del catálogo?",
      "answers": [
        [
          "Deshabilitar un endpoint de depuración que no se necesita.",
          "Retirar entradas innecesarias limita exposición."
        ],
        [
          "Entregar credenciales internas para ahorrar una consulta.",
          "Eso amplía exposición y permisos."
        ],
        [
          "Omitir permisos para simplificar la administración.",
          "Simplifica controles a costa de una garantía esencial."
        ]
      ]
    }
  ]
});
