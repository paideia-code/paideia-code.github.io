import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-principios-interoperabilidad-limites-modelos",
  "title": "Respetar los límites de los modelos",
  "source": "https://martinfowler.com/bliki/BoundedContext.html",
  "prompt": "Contenido e Inscripciones comparten el curso 42. ¿Qué se deduce?",
  "answers": [
    [
      "Pueden relacionar sus representaciones sin compartir todas sus reglas.",
      "La identidad común no obliga a un único modelo interno."
    ],
    [
      "Que deben usar la misma clase mutable en todos los procesos.",
      "Eso no se deduce de compartir una referencia."
    ],
    [
      "Que Inscripciones puede modificar libremente las lecciones.",
      "La integración no transfiere autoridad sobre datos ajenos."
    ]
  ],
  "bankRevision": 2,
  "followUps": [
    {
      "id": "2",
      "prompt": "Contenido informa que un curso está publicado. ¿Debe Inscripciones abrir cupos automáticamente?",
      "answers": [
        [
          "Solo si una regla de integración acordada establece esa consecuencia.",
          "El estado editorial y la apertura de una oferta son decisiones distintas."
        ],
        [
          "Sí: publicado y abierto significan siempre lo mismo.",
          "La equivalencia depende del negocio y del contrato."
        ],
        [
          "No puede existir ninguna relación entre ambos contextos.",
          "Los límites permiten colaborar mediante acuerdos explícitos."
        ]
      ]
    },
    {
      "id": "3",
      "prompt": "¿Respetar bounded contexts obliga a desplegar un servicio por contexto?",
      "answers": [
        [
          "No: un límite de modelo puede mantenerse dentro de un mismo despliegue.",
          "La coherencia del lenguaje y las reglas no determina por sí sola la topología."
        ],
        [
          "Sí: la separación solo existe si hay red entre ellos.",
          "Una frontera conceptual también puede expresarse mediante módulos."
        ],
        [
          "No: por eso todos deben compartir una única entidad Curso.",
          "Un despliegue común no obliga a compartir todos los conceptos."
        ]
      ]
    }
  ]
});
