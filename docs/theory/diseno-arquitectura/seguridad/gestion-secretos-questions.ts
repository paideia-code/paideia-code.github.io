import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-seguridad-gestion-secretos",
  "title": "Gestión de secretos",
  "source": "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html",
  "prompt": "¿Qué completa una rotación de la credencial de correo?",
  "answers": [
    [
      "Actualizar consumidores y retirar la credencial anterior según el plan.",
      "Crear un valor nuevo no cambia lo que usan los procesos."
    ],
    [
      "Publicar ambas credenciales en los logs.",
      "Eso amplía su exposición."
    ],
    [
      "Guardar el secreto nuevo en el repositorio público.",
      "El repositorio no es el mecanismo de entrega protegido del ejemplo."
    ]
  ],
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Dónde termina el control de exposición de un secreto?",
      "answers": [
        [
          "No termina al entregarlo: también importa su uso y posibles filtraciones.",
          "Registros y errores pueden exponerlo después."
        ],
        [
          "En cuanto se mueve fuera del repositorio.",
          "Aún puede filtrarse en ejecución."
        ],
        [
          "Al cambiar su nombre de variable.",
          "El nombre no protege el valor."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué completa una rotación segura bajo el contrato?",
      "answers": [
        [
          "Coordinar consumidores y retirar la credencial anterior cuando corresponda.",
          "La transición debe conservar acceso legítimo y cerrar el viejo."
        ],
        [
          "Dejar ambas credenciales activas para siempre sin revisión.",
          "Amplía la exposición y evita la retirada."
        ],
        [
          "Mostrar el secreto en la alerta para identificarlo.",
          "La alerta necesita una referencia segura, no su contenido."
        ]
      ]
    }
  ]
});
