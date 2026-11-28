import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-rendimiento-analisis-cuellos-de-botella",
  "title": "Análisis de cuellos de botella",
  "source": "https://sre.google/sre-book/service-level-objectives/",
  "prompt": "Una consulta dedica 40 ms a trabajo local y 860 ms a la base. ¿Qué conviene investigar primero?",
  "answers": [
    [
      "Consultas, bloqueos y capacidad de la dependencia, con mediciones comparables.",
      "La mayor parte observada está en esa fase y necesita explicación."
    ],
    [
      "Reescribir toda la API sin medir la espera.",
      "Eso puede no cambiar la fase dominante."
    ],
    [
      "Duplicar instancias de API suponiendo que la espera desaparecerá.",
      "La dependencia compartida puede seguir limitando el recorrido."
    ]
  ]
});
