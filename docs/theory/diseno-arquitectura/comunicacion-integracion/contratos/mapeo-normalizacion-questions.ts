import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-patrones-interoperabilidad-mapeo-normalizacion",
  "title": "Mapeo y normalización de datos",
  "source": "https://www.enterpriseintegrationpatterns.com/patterns/messaging/MessageTranslator.html",
  "prompt": "¿Qué debe acordarse al convertir segundos a minutos?",
  "answers": [
    [
      "La precisión y el tratamiento de valores que no producen minutos enteros.",
      "La conversión debe conservar el significado requerido."
    ],
    [
      "Que truncar siempre es correcto.",
      "La pérdida de precisión puede incumplir el contrato."
    ],
    [
      "Que cambiar el nombre del campo cambia su unidad.",
      "La representación necesita una transformación real."
    ]
  ],
  "bankRevision": 2,
  "followUps": [
    {
      "id": "2",
      "prompt": "Un campo ausente se convierte automáticamente en cero. ¿Qué debe comprobarse?",
      "answers": [
        [
          "Si ausencia y cero tienen el mismo significado en ese contrato.",
          "Desconocer una duración no equivale necesariamente a que dure cero."
        ],
        [
          "Solo si cero cabe en el tipo numérico.",
          "Un valor representable puede ser semánticamente incorrecto."
        ],
        [
          "Si ambos sistemas usan los mismos nombres de propiedades.",
          "Los nombres no resuelven el significado de la ausencia."
        ]
      ]
    },
    {
      "id": "3",
      "prompt": "El destino no puede representar un estado válido del origen. ¿Qué conviene hacer?",
      "answers": [
        [
          "Definir una política explícita de rechazo, ampliación o conversión con pérdida conocida.",
          "La diferencia debe resolverse según los usos y consecuencias del contrato."
        ],
        [
          "Elegir siempre el estado numéricamente más cercano.",
          "La proximidad numérica no implica equivalencia del negocio."
        ],
        [
          "Copiar el estado y asumir que el receptor lo comprenderá.",
          "Eso deja la incompatibilidad sin resolver."
        ]
      ]
    }
  ]
});
