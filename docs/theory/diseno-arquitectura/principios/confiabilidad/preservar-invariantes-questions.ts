import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-principios-confiabilidad-preservar-invariantes",
  "title": "Preservar las invariantes",
  "source": "https://www.postgresql.org/docs/current/ddl-constraints.html",
  "answers": [
    [
      "Una operación coordinada que compruebe y reserve conservando la regla.",
      "La comprobación y el cambio deben formar parte de una garantía coherente."
    ],
    [
      "Consultar el cupo y guardarlo después sin coordinación.",
      "Ambas solicitudes podrían leer el mismo valor."
    ],
    [
      "Mostrar el botón solo cuando el navegador vea un cupo.",
      "La pantalla no controla solicitudes concurrentes ni clientes alternativos."
    ]
  ],
  "prompt": "¿Qué protege el último cupo ante solicitudes concurrentes?",
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "Dos solicitudes leen un cupo libre antes de escribir. ¿Qué falta?",
      "answers": [
        [
          "Coordinación que impida confirmar ambas si solo queda uno.",
          "Validar cada lectura por separado no protege la intercalación."
        ],
        [
          "Una segunda pantalla que muestre el cupo.",
          "La presentación no coordina las escrituras."
        ],
        [
          "Una caché con el mismo número.",
          "Duplicar la lectura no impide el conflicto."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Dónde debe protegerse una invariante compartida por web e importación?",
      "answers": [
        [
          "En el límite que confirma el estado, cubriendo todos sus escritores.",
          "Las entradas deben llegar a una protección coherente."
        ],
        [
          "Solo en el formulario web.",
          "Otras entradas podrían saltarse la regla."
        ],
        [
          "Solo en la documentación de la API.",
          "Describir la regla no la hace cumplir."
        ]
      ]
    }
  ]
});
