import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-principios-ley-demeter",
  "title": "Ley de Demeter",
  "source": "https://www.ccs.neu.edu/home/lieber/LoD.html",
  "prompt": "El servicio de certificados escribe inscripcion.getEstudiante().getCuenta().getPreferencias().getIdioma(). ¿Qué problema señala la Ley de Demeter?",
  "answers": [
    [
      "El servicio conoce la estructura interna de cuatro objetos, no solo la de su colaborador directo.",
      "Cualquier cambio en esa cadena obliga a cambiar el servicio, aunque solo necesitaba un idioma."
    ],
    [
      "Que hay demasiados puntos en una línea.",
      "La regla no cuenta puntos: una cadena de transformaciones sobre el mismo valor no viola nada."
    ],
    [
      "Que los getters están prohibidos.",
      "La ley limita a quién se le habla, no prohíbe consultar datos."
    ]
  ],
  "bankRevision": 1,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué cambio respeta mejor la ley?",
      "answers": [
        [
          "Pedir a la inscripción lo que se necesita: inscripcion.idiomaDelEstudiante(), o recibir el idioma como parámetro.",
          "El servicio solo habla con su colaborador directo y la estructura interna queda oculta."
        ],
        [
          "Guardar la cadena en una variable intermedia por cada paso.",
          "Cambia el formato pero sigue dependiendo de la misma estructura."
        ],
        [
          "Hacer públicos los campos para evitar getters.",
          "Aumenta el acoplamiento en lugar de reducirlo."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Cuál de estas cadenas no es un problema de Demeter?",
      "answers": [
        [
          "cursos.stream().filter(Curso::publicado).map(Curso::titulo).toList()",
          "Cada paso devuelve un valor nuevo del mismo tipo de abstracción; no se navega por el interior de otros objetos."
        ],
        [
          "pedido.getCliente().getDireccion().getCiudad()",
          "Navega por la estructura interna de varios objetos."
        ],
        [
          "curso.getProfesor().getEmpresa().getContrato().getLimite()",
          "Acopla al cliente a cuatro modelos distintos."
        ]
      ]
    }
  ]
});
