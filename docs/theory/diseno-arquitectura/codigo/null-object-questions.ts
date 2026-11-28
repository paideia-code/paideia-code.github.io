import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-null-object",
  "title": "Null Object",
  "source": "https://refactoring.com/catalog/introduceSpecialCase.html",
  "prompt": "¿Dónde encaja el proveedor vacío?",
  "answers": [
    [
      "En las recomendaciones opcionales sin resultados.",
      "La ausencia se acepta como comportamiento del contrato."
    ],
    [
      "En una autorización fallida que debería rechazar acceso.",
      "Ocultarla cambiaría una garantía de seguridad."
    ],
    [
      "En toda excepción desconocida.",
      "El patrón no justifica borrar errores obligatorios."
    ]
  ],
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué diferencia merece conservarse en diagnóstico?",
      "answers": [
        [
          "Ausencia normal de recomendaciones frente a un proveedor que falló.",
          "El mismo resultado visible puede tener causas operativas distintas."
        ],
        [
          "La cantidad de letras del nombre de la clase.",
          "No explica la garantía del negocio."
        ],
        [
          "La contraseña usada por el proveedor en cada registro.",
          "Los secretos no deben exponerse."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué debe hacer una autorización cuyo resultado no puede conocerse?",
      "answers": [
        [
          "Aplicar la política de fallo seguro, sin conceder acceso por ausencia.",
          "Un objeto vacío no justifica abrir una frontera protegida."
        ],
        [
          "Responder permitido para eliminar un null.",
          "Eso cambia la regla de seguridad."
        ],
        [
          "Hacerse pasar por una autorización exitosa.",
          "Oculta una diferencia decisiva."
        ]
      ]
    }
  ]
});
