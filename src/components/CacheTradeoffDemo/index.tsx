import {useId, useReducer, type ReactNode} from 'react';
import styles from './styles.module.css';

type State = {
  step: number;
  duration: number;
  minute: number;
  seats: number;
  cache: {seats: number; expires: number} | null;
  result: number | null;
  reads: number;
  hits: number;
  enrolled: boolean;
  message: string;
};

type Action =
  | {type: 'configure'; duration: number}
  | {type: 'search' | 'advance' | 'takeSeat' | 'enroll' | 'reset' | 'next' | 'refresh'};

const steps = [
  {type: 'search', label: 'Buscar el curso'},
  {type: 'search', label: 'Repetir la búsqueda'},
  {type: 'takeSeat', label: 'Simular que otra persona se inscribe'},
  {type: 'search', label: 'Volver a buscar el curso'},
  {type: 'enroll', label: 'Intentar inscribirme'},
  {type: 'refresh', label: 'Esperar a que venza la caché y buscar'},
] as const;

const titles = [
  'El punto de partida',
  '1. Consultamos los cupos',
  '2. Repetimos la misma búsqueda',
  '3. Otra persona ocupa el último cupo',
  '4. Volvemos a buscar',
  '5. Intentamos inscribirnos',
  '6. Consultamos los datos actualizados',
];

function initial(duration: number): State {
  return {
    step: 0,
    duration,
    minute: 0,
    seats: 1,
    cache: null,
    result: null,
    reads: 0,
    hits: 0,
    enrolled: false,
    message: 'El curso tiene un cupo libre. Todavía no hemos buscado y no hay ninguna copia guardada.',
  };
}

function transition(state: State, action: Action): State {
  switch (action.type) {
    case 'next': {
      const next = steps[state.step];
      return next ? {...transition(state, {type: next.type}), step: state.step + 1} : state;
    }
    case 'refresh':
      return transition({
        ...state,
        minute: state.cache ? Math.max(state.minute, state.cache.expires) : state.minute,
      }, {type: 'search'});
    case 'configure':
      return initial(action.duration);
    case 'reset':
      return initial(state.duration);
    case 'advance':
      return {...state, minute: state.minute + 1, message: 'Pasó un minuto. Vuelve a buscar para consultar los resultados.'};
    case 'takeSeat':
      if (state.seats === 0) return state;
      return {
        ...state,
        seats: 0,
        message: state.cache && state.minute < state.cache.expires
          ? 'Ya no quedan cupos. Sin embargo, la copia guardada y la pantalla aún dicen que hay uno. Vamos a repetir la búsqueda para ver si se actualiza.'
          : 'Ya no quedan cupos. La pantalla aún muestra el resultado anterior; vamos a repetir la búsqueda para actualizarlo.',
      };
    case 'enroll':
      if (state.enrolled || state.result === null) return state;
      return state.seats > 0
        ? {...state, seats: 0, enrolled: true, message: 'Inscripción confirmada: se comprobó y reservó el cupo en una misma operación.'}
        : {...state, message: state.result === 1
          ? 'La inscripción se rechaza. Aunque la búsqueda muestra un cupo, al inscribirnos comprobamos los datos reales y descubrimos que ya no queda ninguno.'
          : 'La inscripción se rechaza: los datos reales confirman que no quedan cupos, como ya mostraba la búsqueda.'};
    case 'search': {
      const cache = state.cache;
      if (cache && state.minute < cache.expires) {
        return {
          ...state,
          result: cache.seats,
          hits: state.hits + 1,
          message: cache.seats !== state.seats
            ? 'La búsqueda vuelve a mostrar un cupo porque usa la copia guardada. Ahorramos una consulta, pero mostramos información que ya no es correcta.'
            : 'Usamos la copia guardada: sigue mostrando un cupo y evitamos consultar otra vez los datos originales.',
        };
      }
      return {
        ...state,
        result: state.seats,
        reads: state.reads + 1,
        cache: state.duration > 0 ? {seats: state.seats, expires: state.minute + state.duration} : null,
        message: state.step === 5 && state.duration > 0
          ? `Han pasado ${state.duration} minutos y la copia anterior venció. Consultamos los datos originales y ahora la búsqueda muestra cero cupos.`
          : state.reads === 0
            ? state.duration > 0
              ? 'Consultamos los datos originales: hay un cupo. Guardamos una copia de este resultado para reutilizarla en las próximas búsquedas.'
              : 'Consultamos los datos originales: hay un cupo. No guardamos ninguna copia para futuras búsquedas.'
            : `Volvemos a consultar los datos originales. La búsqueda muestra ${state.seats === 1 ? 'un cupo' : 'cero cupos'}, sin reutilizar resultados anteriores.`,
      };
    }
  }
}

export default function CacheTradeoffDemo(): ReactNode {
  const titleId = useId();
  const durationId = useId();
  const [state, dispatch] = useReducer(transition, 5, initial);
  const remaining = state.cache ? Math.max(0, state.cache.expires - state.minute) : 0;
  const stale = state.result !== null && state.result !== state.seats;

  return (
    <section className={styles.demo} aria-labelledby={titleId}>
      <strong id={titleId}>¿Por qué veo un cupo si ya no queda ninguno?</strong>
      <p>
        Un curso tiene un único cupo libre. Para ahorrar consultas, la plataforma
        puede guardar una copia del resultado de búsqueda durante cinco minutos.
        Esa copia es la <strong>caché</strong>.
      </p>
      <p>¿Qué pasa si otra persona ocupa el cupo antes de que la copia se actualice? Sigue los pasos para descubrirlo.</p>
      <label className={styles.setting} htmlFor={durationId}>
        Cómo responde la búsqueda
        <select
          id={durationId}
          value={state.duration}
          onChange={event => dispatch({type: 'configure', duration: Number(event.target.value)})}
        >
          <option value={5}>Reutilizar una copia durante 5 minutos</option>
          <option value={0}>Consultar los datos originales cada vez</option>
        </select>
      </label>
      <p className={styles.note}>Cambiar esta opción reinicia el caso para que puedas comparar las dos alternativas.</p>

      <div className={styles.progress}>
        <span>{state.step} de {steps.length} pasos completados</span>
        <progress value={state.step} max={steps.length} aria-label="Avance del ejemplo" />
      </div>

      <div className={styles.actions}>
        <button type="button" className="button button--primary" disabled={state.step >= steps.length} onClick={() => dispatch({type: 'next'})}>
          {state.step >= steps.length ? 'Caso completado' : state.step === 5 && state.duration === 0 ? 'Consultar los cupos otra vez' : steps[state.step].label}
        </button>
        <button type="button" className="button button--secondary" onClick={() => dispatch({type: 'reset'})}>Reiniciar</button>
      </div>

      <div className={styles.result} role="status" aria-live="polite" aria-atomic="true">
        <strong>{titles[state.step]}</strong>
        <p>{state.message}</p>
      </div>

      <div className={styles.cards}>
        <div className={styles.card}>
          <strong>Datos originales</strong>
          <p className={styles.value}>{state.seats}</p>
          <p>{state.seats === 1 ? 'Cupo libre de verdad' : 'No quedan cupos'}</p>
        </div>
        <div className={styles.card}>
          <strong>Copia guardada · caché</strong>
          <p className={styles.value}>{state.cache ? state.cache.seats : '—'}</p>
          <p>{state.duration === 0 ? 'No usamos caché' : !state.cache ? 'Todavía no hay copia' : remaining > 0 ? `Cupos guardados · válida por ${remaining} min` : 'Copia vencida'}</p>
        </div>
        <div className={stale ? styles.stale : styles.card}>
          <strong>Lo que muestra la pantalla</strong>
          <p className={styles.value}>{state.result === null ? '—' : state.result}</p>
          {state.result === null && <p>Sin búsqueda todavía</p>}
          {stale && <p>Este resultado ya no coincide con los cupos reales.</p>}
        </div>
      </div>

      <dl className={styles.counters}>
        <div><dt>Búsquedas que consultaron los datos originales</dt><dd>{state.reads}</dd></div>
        <div><dt>Búsquedas que reutilizaron la copia</dt><dd>{state.hits}</dd></div>
        <div><dt>Tiempo simulado</dt><dd>{state.minute} min</dd></div>
      </dl>
      <p>
        <strong>El compromiso: </strong>
        {state.duration === 0
          ? <><strong>favorecemos la confiabilidad de la búsqueda</strong> al consultar los cupos actuales cada vez. A cambio, hacemos más consultas al catálogo, lo que puede perjudicar el <strong>rendimiento</strong> cuando hay mucha carga.</>
          : <><strong>buscamos mejorar el rendimiento</strong> al reutilizar resultados y reducir consultas al catálogo. A cambio, puede verse afectada la <strong>confiabilidad de la búsqueda</strong>: la pantalla podría mostrar un cupo que ya no existe.</>}
        {' '}En ambas alternativas protegemos la <strong>confiabilidad de la inscripción</strong>: comprobamos y reservamos el cupo real en una misma operación, para no confirmar una plaza inexistente.
      </p>
      <details className={styles.assumptions}>
        <summary>Supuestos del ejemplo</summary>
        <p>
          Solo hay un curso y un cupo. Ocupar el cupo no borra la copia guardada.
          El tiempo solo avanza en el último paso. Contamos consultas de búsqueda;
          la comprobación al inscribirse se realiza aparte. Ahorrar consultas
          puede mejorar el rendimiento, pero aquí no medimos tiempos de respuesta reales.
        </p>
      </details>
    </section>
  );
}
