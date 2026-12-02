import {useEffect, useId, useState, type ReactNode} from 'react';
import styles from './styles.module.css';

const REQUEST = 100; // requests.cpu en millicores
const LIMIT = 500; // limits.cpu en millicores
const IDLE = 1; // consumo de un pod sin carga
const TARGET = 50; // averageUtilization (%)
const MIN = 1;
const MAX = 3;
const TOLERANCE = 0.1; // tolerancia por defecto del HPA
const PERIOD = 15; // segundos simulados por ciclo del HPA
const WINDOW = 300 / PERIOD; // ventana de estabilización al bajar (300 s)

type State = {
  time: number;
  replicas: number;
  recommendations: number[];
  history: number[];
  message: string;
};

const initial: State = {
  time: 0,
  replicas: 1,
  recommendations: [],
  history: [1],
  message: 'Sin carga: una réplica y CPU baja. Sube la carga para ver reaccionar al HPA.',
};

const presets = [
  {label: 'Sin carga', value: 0},
  {label: 'Carga moderada', value: 80},
  {label: 'Prueba de carga', value: 300},
];

function usagePerPod(load: number, replicas: number): number {
  return Math.min(LIMIT, IDLE + load / replicas);
}

function step(state: State, load: number): State {
  const usage = usagePerPod(load, state.replicas);
  const utilization = (usage / REQUEST) * 100;
  const ratio = utilization / TARGET;
  const raw = Math.abs(ratio - 1) <= TOLERANCE ? state.replicas : Math.ceil(state.replicas * ratio);
  const desired = Math.max(MIN, Math.min(MAX, raw));
  const recommendations = [...state.recommendations, desired].slice(-WINDOW);

  let replicas = state.replicas;
  let message: string;
  if (desired > state.replicas) {
    replicas = desired;
    message = `CPU media ${Math.round(utilization)} % > objetivo ${TARGET} %: el HPA sube a ${desired} réplicas de inmediato.`;
  } else if (desired < state.replicas) {
    const stabilized = Math.max(...recommendations);
    replicas = stabilized;
    message = stabilized < state.replicas
      ? `La recomendación más alta de los últimos 5 minutos es ${stabilized}: el HPA baja a ${stabilized}.`
      : `La CPU bajó (${Math.round(utilization)} %), pero el HPA espera: en los últimos 5 minutos alguna recomendación pidió ${stabilized} réplicas.`;
  } else {
    if (raw > MAX) {
      message = `El cálculo pide ${raw} réplicas, pero maxReplicas limita a ${MAX}. Cada pod queda por encima del objetivo.`;
    } else if (raw < MIN || (raw === MIN && utilization < TARGET)) {
      message = `CPU media ${Math.round(utilization)} %, por debajo del objetivo, pero ya está en minReplicas (${MIN}): sin cambios.`;
    } else {
      message = `CPU media ${Math.round(utilization)} % frente a un objetivo de ${TARGET} %: ${state.replicas} réplicas son suficientes.`;
    }
  }

  return {
    time: state.time + PERIOD,
    replicas,
    recommendations,
    history: [...state.history, replicas].slice(-40),
    message,
  };
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m} min ${s.toString().padStart(2, '0')} s` : `${s} s`;
}

export default function HpaDemo(): ReactNode {
  const titleId = useId();
  const loadId = useId();
  const [load, setLoad] = useState(0);
  const [running, setRunning] = useState(true);
  const [state, setState] = useState<State>(initial);

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => setState(current => step(current, load)), 1000);
    return () => clearInterval(timer);
  }, [load, running]);

  const usage = usagePerPod(load, state.replicas);
  const utilization = Math.round((usage / REQUEST) * 100);

  return (
    <section className={styles.demo} aria-labelledby={titleId}>
      <strong id={titleId} className={styles.title}>Simulador del HPA del POC</strong>
      <p>
        Mismos parámetros que el manifiesto: <code>requests.cpu: 100m</code>, <code>limits.cpu: 500m</code>,
        objetivo del <strong>50 %</strong>, entre <strong>1 y 3</strong> réplicas. Cada segundo real equivale a
        un ciclo del HPA de 15 segundos.
      </p>

      <label htmlFor={loadId} className={styles.slider}>
        CPU total que pide el generador de carga: <strong>{load}m</strong>
        <input id={loadId} type="range" min={0} max={600} step={10} value={load} onChange={e => setLoad(Number(e.target.value))} />
      </label>

      <div className={styles.actions}>
        {presets.map(p => (
          <button key={p.value} type="button" className={`button ${load === p.value ? 'button--primary' : 'button--secondary'}`} onClick={() => setLoad(p.value)}>
            {p.label}
          </button>
        ))}
        <button type="button" className="button button--secondary" onClick={() => setRunning(r => !r)}>{running ? 'Pausar' : 'Reanudar'}</button>
        <button type="button" className="button button--link" onClick={() => { setState(initial); setLoad(0); }}>Reiniciar</button>
      </div>

      <ul className={styles.pods} aria-label={`${state.replicas} réplicas`}>
        {Array.from({length: MAX}, (_, i) => {
          const active = i < state.replicas;
          const pct = Math.min(100, (usage / LIMIT) * 100);
          return (
            <li key={i} className={active ? styles.pod : styles.podOff}>
              <span>Pod {i + 1}</span>
              {active ? (
                <>
                  <span className={styles.bar} aria-hidden="true">
                    <span className={styles.fill} style={{width: `${pct}%`}} />
                    <span className={styles.request} style={{left: `${(REQUEST / LIMIT) * 100}%`}} />
                  </span>
                  <small>{Math.round(usage)}m de CPU</small>
                </>
              ) : <small>No creado</small>}
            </li>
          );
        })}
      </ul>

      <dl className={styles.values} role="status" aria-live="polite">
        <div><dt>Tiempo simulado</dt><dd>{formatTime(state.time)}</dd></div>
        <div><dt>TARGETS</dt><dd>{utilization}%/{TARGET}%</dd></div>
        <div><dt>Réplicas</dt><dd>{state.replicas}</dd></div>
      </dl>

      <p className={styles.message}>{state.message}</p>

      <div className={styles.history} aria-label="Réplicas en los últimos ciclos">
        {state.history.map((r, i) => <span key={i} style={{height: `${(r / MAX) * 100}%`}} title={`${r} réplicas`} />)}
      </div>

      <p className={styles.note}>
        Prueba la carga de 300m: sube a 3 réplicas casi de inmediato. Luego vuelve a «Sin carga»: la CPU cae en el
        siguiente ciclo, pero las réplicas se mantienen unos 5 minutos simulados antes de volver a 1. La línea vertical
        de cada barra marca el <code>request</code> de 100m sobre el que se calcula el porcentaje.
      </p>
    </section>
  );
}
