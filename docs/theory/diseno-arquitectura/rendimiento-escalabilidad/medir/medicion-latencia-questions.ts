import {createBriefQuestionBank} from '@site/src/lib/learning/createBriefQuestionBank';

export const briefBank = createBriefQuestionBank({
  "id": "design-tecnicas-rendimiento-medicion-latencia",
  "title": "Medición de latencia",
  "source": "https://sre.google/sre-book/service-level-objectives/",
  "prompt": "¿Podemos obtener el p95 global promediando el p95 de dos servidores?",
  "answers": [
    [
      "No; necesitamos una distribución combinable de sus observaciones.",
      "Los percentiles no se agregan mediante ese promedio."
    ],
    [
      "Sí, si ambos usan milisegundos.",
      "Compartir unidades no vuelve lineal el percentil."
    ],
    [
      "Sí, siempre que sus promedios sean iguales.",
      "Promedios iguales pueden ocultar distribuciones distintas."
    ]
  ]
});
