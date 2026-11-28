import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-seguridad-cifrado-datos",
  "title": "Cifrado de datos almacenados",
  "source": "https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html",
  "prompt": "¿Qué necesita una copia cifrada para restaurarse?",
  "answers": [
    [
      "Datos íntegros y acceso autorizado a las claves y herramientas requeridas.",
      "La copia cifrada aislada puede resultar inutilizable."
    ],
    [
      "Solo conservar el nombre del archivo.",
      "El nombre no permite descifrar ni verificar el contenido."
    ],
    [
      "Publicar la clave junto a la copia para cualquier lector.",
      "Eso debilita la protección buscada."
    ]
  ],
  "revision": 2,
  "bankRevision": 3,
  "followUps": [
    {
      "id": "profundizar-1",
      "prompt": "¿Qué limita el cifrado frente a una aplicación comprometida que puede descifrar?",
      "answers": [
        [
          "El atacante puede usar capacidades legítimas del proceso comprometido.",
          "También hacen falta límites de acceso y exposición."
        ],
        [
          "Que todo dato cifrado sea inmutable por definición.",
          "Confidencialidad e integridad requieren garantías concretas."
        ],
        [
          "Que las claves desaparezcan automáticamente tras un acceso.",
          "No es una propiedad general."
        ]
      ]
    },
    {
      "id": "profundizar-2",
      "prompt": "¿Qué coordina la rotación con los respaldos?",
      "answers": [
        [
          "Versiones y disponibilidad autorizada de material para recuperar datos retenidos.",
          "Retirar una clave puede impedir restaurar historia."
        ],
        [
          "Solo el nuevo nombre del archivo de copia.",
          "No permite interpretar su contenido."
        ],
        [
          "La publicación de claves para cualquier lector.",
          "Eso debilita la protección."
        ]
      ]
    }
  ]
});
