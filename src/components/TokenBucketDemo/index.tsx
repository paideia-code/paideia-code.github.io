import {useEffect, useId, useRef, useState, type ReactNode} from 'react';
import styles from './styles.module.css';

type Event = {id: number; ok: boolean};

export default function TokenBucketDemo(): ReactNode {
  const titleId = useId();
  const capId = useId();
  const rateId = useId();
  const [capacity, setCapacity] = useState(5);
  const [rate, setRate] = useState(1);
  const [tokens, setTokens] = useState(5);
  const [events, setEvents] = useState<Event[]>([]);
  const [running, setRunning] = useState(true);
  const counter = useRef(0);

  useEffect(() => {
    if (!running) return undefined;
    const t = setInterval(() => setTokens(v => Math.min(capacity, v + rate / 10)), 100);
    return () => clearInterval(t);
  }, [capacity, rate, running]);

  useEffect(() => setTokens(v => Math.min(v, capacity)), [capacity]);

  function send(n: number) {
    let available = tokens;
    const fresh: Event[] = [];
    for (let k = 0; k < n; k++) {
      const ok = available >= 1;
      if (ok) available -= 1;
      fresh.push({id: counter.current++, ok});
    }
    setTokens(available);
    setEvents(e => [...e, ...fresh].slice(-40));
  }

  const accepted = events.filter(e => e.ok).length;
  const rejected = events.length - accepted;

  return (
    <section className={styles.demo} aria-labelledby={titleId}>
      <strong id={titleId}>Un cubo de fichas para la API de inscripciones</strong>
      <p>
        Cada petición gasta una ficha. El cubo se rellena a un ritmo fijo y tiene una capacidad máxima.
        Si no quedan fichas, la petición se rechaza con <code>429 Too Many Requests</code>.
      </p>

      <div className={styles.settings}>
        <label htmlFor={capId}>
          Capacidad (ráfaga máxima): <strong>{capacity}</strong>
          <input id={capId} type="range" min={1} max={20} value={capacity} onChange={e => setCapacity(Number(e.target.value))} />
        </label>
        <label htmlFor={rateId}>
          Ritmo de recarga: <strong>{rate} por segundo</strong>
          <input id={rateId} type="range" min={0.5} max={10} step={0.5} value={rate} onChange={e => setRate(Number(e.target.value))} />
        </label>
      </div>

      <div className={styles.bucket} aria-label={`${Math.floor(tokens)} fichas de ${capacity}`}>
        {Array.from({length: capacity}, (_, i) => (
          <span key={i} className={i < Math.floor(tokens) ? styles.token : styles.empty} />
        ))}
        <span className={styles.count}>{tokens.toFixed(1)} / {capacity}</span>
      </div>

      <div className={styles.actions}>
        <button type="button" className="button button--primary" onClick={() => send(1)}>Enviar 1 petición</button>
        <button type="button" className="button button--secondary" onClick={() => send(10)}>Ráfaga de 10</button>
        <button type="button" className="button button--secondary" onClick={() => setRunning(r => !r)}>{running ? 'Pausar recarga' : 'Reanudar recarga'}</button>
        <button type="button" className="button button--link" onClick={() => { setEvents([]); setTokens(capacity); }}>Reiniciar</button>
      </div>

      <div className={styles.timeline} aria-label="Últimas peticiones">
        {events.map(e => <span key={e.id} className={e.ok ? styles.ok : styles.ko} title={e.ok ? 'Aceptada' : 'Rechazada (429)'} />)}
        {events.length === 0 && <span className={styles.hint}>Todavía no hay peticiones.</span>}
      </div>

      <dl className={styles.values} role="status" aria-live="polite">
        <div><dt>Aceptadas</dt><dd>{accepted}</dd></div>
        <div><dt>Rechazadas (429)</dt><dd>{rejected}</dd></div>
      </dl>

      <p className={styles.hint}>
        Prueba una ráfaga de 10 con capacidad 5: entran 5 y el resto se rechaza. Luego espera unos segundos
        y vuelve a enviar. La capacidad decide cuánta ráfaga toleras; el ritmo de recarga, cuánto tráfico
        sostenido aceptas.
      </p>
    </section>
  );
}
