import {useId, useState, type ReactNode} from 'react';
import styles from './styles.module.css';

const instanceCapacity = 60;
const databaseCapacity = 150;

export default function ScalabilityDemo(): ReactNode {
  const id = useId();
  const [demand, setDemand] = useState(40);
  const [instances, setInstances] = useState(1);
  const applicationCapacity = instances * instanceCapacity;
  const capacity = Math.min(applicationCapacity, databaseCapacity);
  const excess = Math.max(0, demand - capacity);
  const margin = Math.max(0, capacity - demand);
  const limit = applicationCapacity < databaseCapacity ? 'la aplicación' : 'la base de datos';

  return (
    <section className={styles.demo} aria-labelledby={`${id}-title`}>
      <strong id={`${id}-title`} className={styles.title}>¿Cuándo deja de ayudar añadir instancias?</strong>
      <p>
        Cada petición consulta una ficha de curso. Una instancia de aplicación
        puede procesar hasta 60 peticiones por segundo y la base compartida,
        hasta 150 consultas por segundo. Cada petición hace una consulta.
      </p>
      <fieldset className={styles.controls}>
        <legend>Cambia la demanda y los recursos</legend>
        <label htmlFor={`${id}-demand`}>Demanda: {demand} peticiones por segundo</label>
        <input
          id={`${id}-demand`}
          type="range"
          min={20}
          max={240}
          step={20}
          value={demand}
          onChange={event => setDemand(Number(event.target.value))}
        />
        <label htmlFor={`${id}-instances`}>Instancias de aplicación: {instances}</label>
        <input
          id={`${id}-instances`}
          type="range"
          min={1}
          max={5}
          step={1}
          value={instances}
          onChange={event => setInstances(Number(event.target.value))}
        />
      </fieldset>
      <p>
        Primero prueba 100 peticiones con una y dos instancias. Después prueba
        200 peticiones con tres y cuatro instancias. ¿Qué cambia en cada caso?
      </p>
      <dl className={styles.metrics}>
        <div>
          <dt>Capacidad de la aplicación</dt>
          <dd>{instances} × 60 = {applicationCapacity} peticiones/s</dd>
        </div>
        <div>
          <dt>Límite de la base compartida</dt>
          <dd>{databaseCapacity} consultas/s</dd>
        </div>
        <div>
          <dt>Techo conjunto del modelo</dt>
          <dd>{capacity} peticiones/s</dd>
        </div>
      </dl>
      <div className={styles.result} role="status" aria-live="polite" aria-atomic="true">
        <strong>
          {excess > 0
            ? 'La demanda supera la capacidad.'
            : margin === 0
              ? 'Estamos en el límite, sin margen.'
              : 'La demanda está por debajo del límite.'}
        </strong>
        <p>
          El techo lo determina {limit}.
          {' '}{excess > 0
            ? `Hay ${excess} peticiones/s de demanda por encima de ese techo. Podrían acumularse o rechazarse; aquí no simulamos esa decisión.`
            : `Queda un margen teórico de ${margin} peticiones/s. Este cálculo no garantiza un tiempo de respuesta.`}
        </p>
        {applicationCapacity > databaseCapacity && (
          <p>
            Añadir más instancias de aplicación no aumenta el techo conjunto:
            todas siguen necesitando la misma base de datos.
          </p>
        )}
      </div>
      <button
        type="button"
        className="button button--secondary"
        onClick={() => {
          setDemand(40);
          setInstances(1);
        }}
      >
        Reiniciar
      </button>
      <details className={styles.assumptions}>
        <summary>Supuestos y límites del modelo</summary>
        <p>
          Los números son ficticios. Todas las peticiones cuestan lo mismo, no
          hay caché y el reparto entre instancias es perfecto. Solo la aplicación
          y la base de datos limitan la capacidad. No simulamos latencia, colas,
          errores, tiempos de arranque ni costes. Las capacidades son techos
          ideales, no resultados medidos ni objetivos de servicio.
        </p>
      </details>
    </section>
  );
}
