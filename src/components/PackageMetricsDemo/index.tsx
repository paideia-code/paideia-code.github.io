import {useId, useState, type ReactNode} from 'react';
import styles from './styles.module.css';

type Pkg = {
  name: string;
  ca: number;
  ce: number;
  abstracts: number;
  total: number;
  note: string;
};

const presets: Pkg[] = [
  {name: 'inscripciones.dominio', ca: 6, ce: 0, abstracts: 9, total: 12, note: 'Muchos dependen de él y él no depende de nadie: es estable. Sus puertos y reglas se expresan como interfaces, así que también es abstracto. Es lo que pide SAP.'},
  {name: 'inscripciones.aplicacion', ca: 2, ce: 3, abstracts: 2, total: 9, note: 'Coordina casos de uso: depende del dominio y lo usan la web y los trabajos programados. Queda en una zona intermedia.'},
  {name: 'inscripciones.web', ca: 0, ce: 4, abstracts: 0, total: 8, note: 'Nadie depende de los controladores y ellos dependen de varios paquetes: es inestable y concreto, y eso está bien.'},
  {name: 'utilidades.fechas', ca: 14, ce: 0, abstracts: 0, total: 6, note: 'Todo el sistema depende de él y no tiene abstracciones: cualquier cambio obliga a revisar 14 paquetes. Es la zona de dolor.'},
  {name: 'plugins.api', ca: 0, ce: 1, abstracts: 7, total: 8, note: 'Casi todo son interfaces, pero nadie las implementa ni las usa todavía: es la zona de inutilidad.'},
];

function metrics(p: Pkg) {
  const i = p.ca + p.ce === 0 ? 0 : p.ce / (p.ca + p.ce);
  const a = p.total === 0 ? 0 : p.abstracts / p.total;
  const d = Math.abs(a + i - 1);
  return {i, a, d};
}

function zone(i: number, a: number, d: number): string {
  if (d <= 0.25) return 'Cerca de la secuencia principal: el equilibrio entre estabilidad y abstracción es razonable.';
  if (i < 0.5 && a < 0.5) return 'Zona de dolor: estable y concreto. Muchos dependen de detalles difíciles de cambiar.';
  if (i >= 0.5 && a >= 0.5) return 'Zona de inutilidad: abstracto pero sin dependientes. Abstracciones que nadie usa.';
  return 'Lejos de la secuencia principal: revisa si el paquete debería ser más abstracto o depender menos.';
}

function Slider(props: {label: string; value: number; max: number; onChange: (v: number) => void; hint: string}): ReactNode {
  const id = useId();
  return (
    <div className={styles.slider}>
      <label htmlFor={id}>
        {props.label}: <strong>{props.value}</strong>
      </label>
      <input id={id} type="range" min={0} max={props.max} value={props.value} onChange={e => props.onChange(Number(e.target.value))} />
      <span className={styles.hint}>{props.hint}</span>
    </div>
  );
}

export default function PackageMetricsDemo(): ReactNode {
  const titleId = useId();
  const [pkg, setPkg] = useState<Pkg>(presets[0]);
  const {i, a, d} = metrics(pkg);
  const set = (patch: Partial<Pkg>) => setPkg(p => {
    const next = {...p, ...patch, note: ''};
    if (next.abstracts > next.total) next.abstracts = next.total;
    return next;
  });
  const size = 220;
  const pad = 28;
  const x = pad + i * size;
  const y = pad + (1 - a) * size;

  return (
    <section className={styles.demo} aria-labelledby={titleId}>
      <strong id={titleId}>Calcula la estabilidad y la abstracción de un paquete</strong>
      <p>Elige un paquete de la plataforma o mueve los controles. El punto muestra dónde queda respecto de la secuencia principal.</p>

      <div className={styles.presets} role="group" aria-label="Paquetes de ejemplo">
        {presets.map(p => (
          <button key={p.name} type="button" className={`button button--sm ${pkg.name === p.name ? 'button--primary' : 'button--secondary'}`} onClick={() => setPkg(p)}>
            {p.name}
          </button>
        ))}
      </div>

      <div className={styles.layout}>
        <div className={styles.controls}>
          <Slider label="Dependencias entrantes (Ca)" value={pkg.ca} max={20} onChange={v => set({ca: v})} hint="Paquetes que dependen de este." />
          <Slider label="Dependencias salientes (Ce)" value={pkg.ce} max={20} onChange={v => set({ce: v})} hint="Paquetes de los que este depende." />
          <Slider label="Interfaces y clases abstractas" value={pkg.abstracts} max={pkg.total} onChange={v => set({abstracts: v})} hint="Tipos abstractos del paquete." />
          <Slider label="Tipos en total" value={pkg.total} max={30} onChange={v => set({total: Math.max(1, v)})} hint="Clases, interfaces y records." />
        </div>

        <svg className={styles.chart} viewBox={`0 0 ${size + pad * 2} ${size + pad * 2}`} role="img" aria-label={`Inestabilidad ${i.toFixed(2)}, abstracción ${a.toFixed(2)}, distancia ${d.toFixed(2)}`}>
          <rect x={pad} y={pad} width={size} height={size} className={styles.frame} />
          <polygon points={`${pad},${pad + size} ${pad + size * 0.35},${pad + size} ${pad},${pad + size * 0.65}`} className={styles.pain} />
          <polygon points={`${pad + size},${pad} ${pad + size * 0.65},${pad} ${pad + size},${pad + size * 0.35}`} className={styles.useless} />
          <line x1={pad} y1={pad} x2={pad + size} y2={pad + size} className={styles.main} />
          <text x={pad + 6} y={pad + size - 8} className={styles.label}>dolor</text>
          <text x={pad + size - 6} y={pad + 16} textAnchor="end" className={styles.label}>inutilidad</text>
          <text x={pad + size / 2} y={pad + size + 22} textAnchor="middle" className={styles.axis}>Inestabilidad (I)</text>
          <text x={10} y={pad + size / 2} textAnchor="middle" transform={`rotate(-90 10 ${pad + size / 2})`} className={styles.axis}>Abstracción (A)</text>
          <circle cx={x} cy={y} r={7} className={styles.point} />
        </svg>
      </div>

      <dl className={styles.values}>
        <div><dt>I = Ce / (Ca + Ce)</dt><dd>{i.toFixed(2)}</dd></div>
        <div><dt>A = abstractos / total</dt><dd>{a.toFixed(2)}</dd></div>
        <div><dt>D = |A + I − 1|</dt><dd>{d.toFixed(2)}</dd></div>
      </dl>

      <div className={styles.result} role="status" aria-live="polite">
        <strong>{zone(i, a, d)}</strong>
        {pkg.note && <p>{pkg.note}</p>}
      </div>

      <details className={styles.assumptions}>
        <summary>Cómo leer el gráfico</summary>
        <p>
          La diagonal es la secuencia principal: los paquetes estables (I cercano a 0) deberían ser
          abstractos, y los inestables (I cercano a 1), concretos. Las métricas son una ayuda para
          encontrar paquetes que revisar, no una nota: un paquete de utilidades pequeño y muy usado
          puede estar en la zona de dolor sin causar problemas si casi nunca cambia.
        </p>
      </details>
    </section>
  );
}
