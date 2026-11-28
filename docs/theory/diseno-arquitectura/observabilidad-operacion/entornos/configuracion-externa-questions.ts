import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-portabilidad-configuracion-externa",
  "title": "Configuración externa",
  "source": "https://12factor.net/config",
  "answers": [
    [
      "La ubicación del almacén de certificados.",
      "Puede cambiar entre despliegues sin cambiar la regla de negocio."
    ],
    [
      "Que un curso deba tener al menos dos lecciones para publicarse.",
      "Es una regla del caso de negocio acordado."
    ],
    [
      "Una contraseña publicada como constante del repositorio.",
      "El secreto necesita una entrega protegida."
    ]
  ],
  "prompt": "¿Qué valor es configuración del entorno bajo los supuestos del ejemplo?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué mejora el contrato de una opción de timeout?",
      "answers": [
        [
          "Expresar unidad, rango y momento de aplicación.",
          "Un número aislado puede interpretarse de forma distinta."
        ],
        [
          "Permitir cualquier cadena para facilitar cambios.",
          "Eso traslada errores al uso y mantiene la ambigüedad."
        ],
        [
          "Guardar la opción solo en comentarios.",
          "El proceso necesita un valor efectivo y validado."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué cambia al mover una credencial a una variable externa?",
      "answers": [
        [
          "Su ubicación; todavía hacen falta protección y gestión de su ciclo de vida.",
          "Externalizar no resuelve por sí solo acceso, exposición y rotación."
        ],
        [
          "La credencial deja de ser sensible.",
          "Sigue otorgando acceso."
        ],
        [
          "Cualquier usuario del proceso puede publicarla sin riesgo.",
          "Su exposición puede comprometer el servicio."
        ]
      ]
    }
  ]
});
