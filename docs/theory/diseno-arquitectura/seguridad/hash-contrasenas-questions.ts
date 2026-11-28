import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-seguridad-hash-contrasenas",
  "title": "Almacenamiento de contraseñas mediante hash",
  "source": "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
  "prompt": "¿Cómo debería gestionarse una contraseña olvidada?",
  "answers": [
    [
      "Mediante un flujo seguro para establecer otra.",
      "El sistema no necesita recuperar el texto anterior."
    ],
    [
      "Descifrando y enviando la contraseña guardada.",
      "Ese diseño exige conservarla recuperable."
    ],
    [
      "Sustituyendo la derivación por un hash rápido sin sal.",
      "Eso facilita probar candidatos tras una filtración."
    ]
  ],
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué aporta una sal independiente?",
      "answers": [
        [
          "Dificultar reutilizar el mismo trabajo de candidatos entre registros.",
          "No sustituye una función apropiada ni el control de intentos."
        ],
        [
          "Hacer imposible probar cualquier candidato.",
          "La verificación sigue siendo posible."
        ],
        [
          "Recuperar el texto original para enviarlo por correo.",
          "No es su propósito."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué control sigue importando aunque el almacenamiento esté protegido?",
      "answers": [
        [
          "Limitar intentos y proteger recuperación de acceso.",
          "El atacante también puede usar rutas en línea."
        ],
        [
          "Guardar una segunda copia en texto para soporte.",
          "Eso vuelve a exponer el secreto."
        ],
        [
          "Eliminar la comprobación del canal.",
          "Son protecciones complementarias."
        ]
      ]
    }
  ]
});
