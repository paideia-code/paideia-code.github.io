import {useId, useState, type ReactNode} from 'react';
import styles from './styles.module.css';

type CircuitState = 'closed' | 'open' | 'half-open';

type Simulation = {
  state: CircuitState;
  failures: number;
  forwarded: number;
  rejected: number;
  message: string;
};

const states: {id: CircuitState; title: string; description: string}[] = [
  {id: 'closed', title: 'Cerrado', description: 'Permite llamadas y observa resultados.'},
  {id: 'open', title: 'Abierto', description: 'Rechaza llamadas sin enviarlas a la dependencia.'},
  {id: 'half-open', title: 'Semiabierto', description: 'Permite una llamada de prueba en este ejemplo.'},
];

const initial: Simulation = {
  state: 'closed',
  failures: 0,
  forwarded: 0,
  rejected: 0,
  message: 'El circuito está cerrado. Envía solicitudes para observar sus resultados.',
};

export default function CircuitBreakerDemo(): ReactNode {
  const titleId = useId();
  const [simulation, setSimulation] = useState<Simulation>(initial);

  function send(success: boolean) {
    setSimulation(current => {
      if (current.state === 'open') {
        return {
          ...current,
          rejected: current.rejected + 1,
          message: 'Solicitud rechazada por el circuito abierto. La dependencia no recibió una llamada.',
        };
      }

      const forwarded = current.forwarded + 1;
      if (success) {
        return {
          ...current,
          state: 'closed',
          failures: 0,
          forwarded,
          message: current.state === 'half-open'
            ? 'La llamada de prueba tuvo éxito. El circuito vuelve a cerrado.'
            : 'La dependencia respondió correctamente. El contador de fallos consecutivos vuelve a cero.',
        };
      }

      const failures = current.failures + 1;
      const opens = current.state === 'half-open' || failures >= 3;
      return {
        ...current,
        state: opens ? 'open' : 'closed',
        failures,
        forwarded,
        message: current.state === 'half-open'
          ? 'La llamada de prueba falló. El circuito vuelve a abierto.'
          : opens
            ? 'Se alcanzaron tres fallos consecutivos. El circuito pasa a abierto.'
            : `Falló la llamada. Van ${failures} de los tres fallos consecutivos necesarios para abrir.`,
      };
    });
  }

  return (
    <section className={styles.demo} aria-labelledby={titleId}>
      <strong id={titleId} className={styles.title}>Explorar los estados del circuito</strong>
      <p>
        Modelo simplificado: abre tras tres fallos consecutivos y cierra tras una
        prueba correcta. Avanza la espera con el botón; no transcurre tiempo real.
      </p>
      <ol className={styles.states}>
        {states.map(state => (
          <li
            key={state.id}
            className={simulation.state === state.id ? styles.active : styles.state}
            aria-current={simulation.state === state.id ? 'step' : undefined}
          >
            <strong>{state.title}</strong>
            <span>{state.description}</span>
            {simulation.state === state.id && <small>Estado actual</small>}
          </li>
        ))}
      </ol>
      <div className={styles.actions}>
        <button type="button" className="button button--secondary" onClick={() => send(true)}>
          Enviar solicitud correcta
        </button>
        <button type="button" className="button button--secondary" onClick={() => send(false)}>
          Enviar solicitud fallida
        </button>
        <button
          type="button"
          className="button button--secondary"
          disabled={simulation.state !== 'open'}
          onClick={() => setSimulation(current => ({
            ...current,
            state: 'half-open',
            failures: 0,
            message: 'Terminó la espera simulada. La próxima solicitud será la llamada de prueba.',
          }))}
        >
          Avanzar periodo de espera
        </button>
        <button
          type="button"
          className="button button--secondary"
          onClick={() => setSimulation(initial)}
        >
          Reiniciar simulación
        </button>
      </div>
      <div className={styles.result} role="status" aria-live="polite" aria-atomic="true">
        <p>{simulation.message}</p>
        <p className={styles.counts}>
          Llamadas enviadas: {simulation.forwarded} · Solicitudes rechazadas: {simulation.rejected}
        </p>
      </div>
      <p className={styles.note}>
        Con el circuito abierto, las solicitudes se rechazan con cualquiera de los dos botones.
        En un sistema real, la ventana de observación, los errores contabilizados
        y las condiciones de recuperación dependen de la configuración.
      </p>
    </section>
  );
}
