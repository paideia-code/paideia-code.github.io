import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-patrones-mantenibilidad-template-method",
  "title": "Template Method",
  "source": "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
  "prompt": "¿Qué decisión merece comparar con composición?",
  "answers": [
    [
      "Si los pasos variables justifican el acoplamiento por herencia.",
      "Una estrategia puede expresar algunas variaciones con menos dependencia."
    ],
    [
      "Si una subclase puede omitir todas las reglas comunes.",
      "Eso rompería el contrato del flujo compartido."
    ],
    [
      "Si renderizar prueba automáticamente la elegibilidad.",
      "La elegibilidad se comprueba antes con datos de negocio."
    ]
  ]
});
