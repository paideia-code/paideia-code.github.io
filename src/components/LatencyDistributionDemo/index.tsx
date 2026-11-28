import {useId, useState, type ReactNode} from 'react';
import styles from './styles.module.css';

export default function LatencyDistributionDemo(): ReactNode {
  const id = useId();
  const [slow, setSlow] = useState(5);
  const fast = 100 - slow;
  const mean = (fast * 100 + slow * 2000) / 100;
  const p95 = fast >= 95 ? 100 : 2000;
  const p99 = fast >= 99 ? 100 : 2000;

  return (
    <section className={styles.demo} aria-labelledby={`${id}-title`}>
      <strong id={`${id}-title`}>¿Qué oculta la media?</strong>
      <p>De 100 consultas correctas, unas tardan 100 ms y otras 2 000 ms. Cambia cuántas son lentas.</p>
      <label htmlFor={id}>Consultas lentas: {slow} de 100</label>
      <input id={id} type="range" min={0} max={10} value={slow} onChange={event => setSlow(Number(event.target.value))} />
      <div role="status" aria-live="polite" aria-atomic="true">
        <dl className={styles.metrics}>
          <div><dt>Media</dt><dd>{mean} ms</dd></div>
          <div><dt>p95</dt><dd>{p95} ms</dd></div>
          <div><dt>p99</dt><dd>{p99} ms</dd></div>
        </dl>
        <p>{fast} consultas terminan en un segundo o menos. {fast >= 95 ? 'Se cumple' : 'No se cumple'} el objetivo de al menos 95 de cada 100.</p>
      </div>
      <p>Prueba 5 y 6 consultas lentas: la media sigue por debajo de 250 ms, pero cambia si se cumple el objetivo.</p>
      <details>
        <summary>Supuestos del ejemplo</summary>
        <p>Son datos ficticios, no una medición. Ordenamos 100 duraciones y tomamos las posiciones 95 y 99 para p95 y p99, usando rango más próximo. Solo hay dos duraciones posibles; por eso los percentiles saltan al cambiar de grupo. No simulamos carga ni errores.</p>
      </details>
    </section>
  );
}
