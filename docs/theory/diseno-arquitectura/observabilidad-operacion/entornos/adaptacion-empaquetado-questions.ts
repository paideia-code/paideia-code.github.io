import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-portabilidad-adaptacion-empaquetado",
  "title": "Adaptación y empaquetado para entornos objetivo",
  "source": "https://docs.docker.com/build/building/multi-platform/",
  "answers": [
    [
      "Los entornos y dependencias para los que está preparado.",
      "La compatibilidad tiene un alcance concreto."
    ],
    [
      "Que funciona en cualquier CPU por incluir un contenedor.",
      "La arquitectura del artefacto sigue importando."
    ],
    [
      "Que no requiere fuentes aunque el PDF las use.",
      "Las dependencias de renderizado forman parte del entorno."
    ]
  ],
  "prompt": "¿Qué debe declarar un paquete portable bajo los supuestos del ejemplo?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué garantiza por sí sola una imagen de contenedor?",
      "answers": [
        [
          "No garantiza compatibilidad con cualquier kernel o arquitectura.",
          "El entorno de ejecución y las variantes soportadas siguen importando."
        ],
        [
          "Que un binario para cualquier CPU funcionará siempre.",
          "El empaquetado no elimina diferencias de arquitectura."
        ],
        [
          "Que las fuentes del sistema anterior estarán disponibles.",
          "Solo estarán si el artefacto o el entorno las proporciona."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "El generador arranca pero omite caracteres del certificado. ¿Qué falta revisar?",
      "answers": [
        [
          "Fuentes, bibliotecas y el resultado funcional requerido.",
          "El arranque no prueba la generación correcta."
        ],
        [
          "Únicamente el número de contenedores.",
          "Más instancias no incorporan una dependencia ausente."
        ],
        [
          "La regla de elegibilidad para permitir cualquier certificado.",
          "Cambiar una regla no corrige el formato ni las dependencias."
        ]
      ]
    }
  ]
});
