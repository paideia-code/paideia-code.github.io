import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-seguridad-control-acceso",
  "title": "Control de acceso por roles, atributos y relaciones",
  "source": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
  "prompt": "¿Basta el rol docente para editar cualquier curso?",
  "answers": [
    [
      "No; la política también exige la asignación al curso.",
      "El permiso depende de identidad, acción y recurso."
    ],
    [
      "Sí, porque todos los docentes son administradores.",
      "Esa equivalencia no forma parte de la política del ejemplo."
    ],
    [
      "Sí, si el cliente envía un campo autorizado.",
      "El cliente no puede concederse el permiso."
    ]
  ],
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué necesita una autorización almacenada en caché?",
      "answers": [
        [
          "Un contrato de vigencia y actualización o revocación.",
          "Los permisos pueden cambiar después de calcularse."
        ],
        [
          "Valer para cualquier recurso por ahorrar consultas.",
          "Eso puede ampliar acceso indebido."
        ],
        [
          "Tomar el rol de un campo editable del cliente.",
          "El cliente no puede concederse esa autoridad."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué controla mejor la política del docente asignado?",
      "answers": [
        [
          "Rol y relación con el curso, evaluados para la acción.",
          "La decisión incluye el recurso concreto."
        ],
        [
          "Solo que la cuenta tenga un nombre válido.",
          "No define permisos."
        ],
        [
          "Que el enlace de edición no aparezca para Bruno.",
          "Ocultar la interfaz no protege la ruta."
        ]
      ]
    }
  ]
});
