import {useId, useState, type ReactNode} from 'react';
import styles from './styles.module.css';

export default function AvailabilityDemo(): ReactNode {
  const titleId = useId();
  const [redundant, setRedundant] = useState(false);
  const [firstHealthy, setFirstHealthy] = useState(true);
  const [secondHealthy, setSecondHealthy] = useState(true);
  const [dataHealthy, setDataHealthy] = useState(true);
  const applicationHealthy = firstHealthy || (redundant && secondHealthy);
  const available = applicationHealthy && dataHealthy;

  return (
    <section className={styles.demo} aria-labelledby={titleId}>
      <strong id={titleId} className={styles.title}>¿Puede completarse la consulta?</strong>
      <p>
        La consulta necesita una instancia de aplicación y el almacén compartido.
        Suponemos detección y reparto inmediatos, red disponible y capacidad
        suficiente en cada instancia. El modelo no mide un porcentaje de disponibilidad.
      </p>
      <fieldset className={styles.controls}>
        <legend>Explora la configuración y los fallos</legend>
        <label>
          <input type="checkbox" checked={redundant} onChange={event => setRedundant(event.target.checked)} />
          Añadir una segunda instancia de aplicación
        </label>
        <label>
          <input type="checkbox" checked={firstHealthy} onChange={event => setFirstHealthy(event.target.checked)} />
          Instancia A operativa
        </label>
        <label>
          <input
            type="checkbox"
            checked={secondHealthy}
            disabled={!redundant}
            onChange={event => setSecondHealthy(event.target.checked)}
          />
          Instancia B operativa
        </label>
        <label>
          <input type="checkbox" checked={dataHealthy} onChange={event => setDataHealthy(event.target.checked)} />
          Almacén compartido operativo
        </label>
      </fieldset>
      <div className={styles.diagram}>
        <strong>Consulta del usuario</strong>
        <span aria-hidden="true">↓</span>
        <div className={styles.instances}>
          <div className={firstHealthy ? styles.node : styles.failed}>
            <strong>Instancia A</strong>
            <span>{firstHealthy ? 'Operativa' : 'Fuera de servicio'}</span>
          </div>
          {redundant && (
            <div className={secondHealthy ? styles.node : styles.failed}>
              <strong>Instancia B</strong>
              <span>{secondHealthy ? 'Operativa' : 'Fuera de servicio'}</span>
            </div>
          )}
        </div>
        <span aria-hidden="true">↓</span>
        <div className={dataHealthy ? styles.node : styles.failed}>
          <strong>Almacén compartido</strong>
          <span>{dataHealthy ? 'Operativo' : 'Fuera de servicio'}</span>
        </div>
      </div>
      <div className={styles.result} role="status" aria-live="polite" aria-atomic="true">
        <strong>{available ? 'Consulta disponible en este modelo.' : 'Consulta no disponible en este modelo.'}</strong>
        <p>
          {!applicationHealthy
            ? 'No hay una instancia de aplicación operativa que atienda la consulta.'
            : !dataHealthy
              ? 'Las instancias de aplicación necesitan el mismo almacén y no pueden obtener los datos.'
              : 'Existe una instancia de aplicación operativa con acceso al almacén.'}
        </p>
      </div>
      <button
        type="button"
        className="button button--secondary"
        onClick={() => {
          setRedundant(false);
          setFirstHealthy(true);
          setSecondHealthy(true);
          setDataHealthy(true);
        }}
      >
        Reiniciar ejemplo
      </button>
    </section>
  );
}
