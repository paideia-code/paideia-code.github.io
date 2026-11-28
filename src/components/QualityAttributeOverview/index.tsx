import {useEffect, useId, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import {useLocation} from '@docusaurus/router';
import {useDocsSidebar, useDocsVersion} from '@docusaurus/plugin-content-docs/client';
import type {PropSidebarItem, PropVersionDoc} from '@docusaurus/plugin-content-docs';
import styles from './styles.module.css';

const attributes = [
  {id: 'mantenibilidad', label: 'Mantenibilidad'},
  {id: 'interoperabilidad', label: 'Interoperabilidad'},
  {id: 'portabilidad', label: 'Portabilidad'},
  {id: 'confiabilidad', label: 'Confiabilidad'},
  {id: 'seguridad', label: 'Seguridad'},
  {id: 'rendimiento', label: 'Rendimiento'},
  {id: 'escalabilidad', label: 'Escalabilidad'},
  {id: 'disponibilidad', label: 'Disponibilidad'},
  {id: 'resiliencia', label: 'Resiliencia'},
  {id: 'observabilidad', label: 'Observabilidad'},
] as const;

type Attribute = typeof attributes[number]['id'];
type Kind = 'principios' | 'tecnicas' | 'patrones' | 'conceptos' | 'arquitectura' | 'dominio';

const kindLabels: Record<Kind, string> = {
  principios: 'Principio',
  tecnicas: 'Técnica',
  patrones: 'Patrón',
  conceptos: 'Concepto',
  arquitectura: 'Arquitectura',
  dominio: 'Concepto del dominio',
};
type Entry = {
  id: string;
  title: string;
  description?: string;
  href: string;
  attribute: Attribute;
  kind: Kind;
  fromBook: boolean;
  typeLabel: string;
};

const groups: {id: string; kinds: Kind[]; title: string; description: string}[] = [
  {
    id: 'principios',
    kinds: ['principios'],
    title: 'Principios',
    description: 'Criterios para orientar decisiones.',
  },
  {
    id: 'tecnicas-patrones',
    kinds: ['conceptos', 'tecnicas', 'patrones'],
    title: 'Técnicas y patrones',
    description: 'Conceptos, mecanismos y soluciones recurrentes con sus compromisos.',
  },
  {
    id: 'arquitectura-dominio',
    kinds: ['arquitectura', 'dominio'],
    title: 'Arquitectura y dominio',
    description: 'Enfoques y decisiones que organizan límites, modelos y colaboraciones.',
  },
];

function isAttribute(value: unknown): value is Attribute {
  return attributes.some(attribute => attribute.id === value);
}

function collectEntries(
  items: PropSidebarItem[],
  docs: Record<string, PropVersionDoc>,
): Entry[] {
  const entries = new Map<string, Entry>();

  function visit(children: PropSidebarItem[]) {
    for (const item of children) {
      if (item.type === 'category') {
        visit(item.items);
        continue;
      }
      if (item.type !== 'link' || !item.docId || item.docId.endsWith('/index')) continue;
      const doc = docs[item.docId];
      if (!doc) continue;

      // El atributo y el tipo se declaran en `sidebar_custom_props`; los principios
      // conservan su atributo en la carpeta `principios/<atributo>/`.
      if (!doc.id.startsWith('diseno-arquitectura/')) continue;
      const principle = doc.id.match(/^diseno-arquitectura\/principios\/([^/]+)\//);
      const fromBook = doc.id.startsWith('diseno-arquitectura/codigo/gof/');
      const declaredAttribute = item.customProps?.quality_attribute;
      const attribute = declaredAttribute ?? principle?.[1];
      const declaredKind = item.customProps?.design_kind;
      const kind: Kind | undefined = principle
        ? 'principios'
        : declaredKind === 'arquitectura' || declaredKind === 'dominio'
          ? declaredKind
          : declaredKind === 'tecnica' ? 'tecnicas'
            : declaredKind === 'patron' ? 'patrones'
              : declaredKind === 'concepto' ? 'conceptos' : undefined;
      if (!isAttribute(attribute) || !kind) continue;

      entries.set(doc.id, {
        id: doc.id,
        title: doc.title,
        description: doc.description,
        href: item.href,
        attribute,
        kind,
        fromBook,
        typeLabel: typeof item.customProps?.design_label === 'string'
          ? item.customProps.design_label
          : kindLabels[kind],
      });
    }
  }

  visit(items);
  return [...entries.values()];
}

function searchable(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export default function QualityAttributeOverview(): ReactNode {
  const instanceId = useId();
  const {hash} = useLocation();
  const sidebar = useDocsSidebar();
  const {docs} = useDocsVersion();
  const {collectAnchor} = useBrokenLinks();
  const [selected, setSelected] = useState<Attribute>('mantenibilidad');
  const [query, setQuery] = useState('');

  attributes.forEach(item => collectAnchor(item.id));

  useEffect(() => {
    const requested = hash.slice(1);
    if (isAttribute(requested)) {
      setSelected(requested);
      setQuery('');
    }
  }, [hash]);

  const attribute = attributes.find(item => item.id === selected)!;
  const allEntries = collectEntries(sidebar?.items ?? [], docs);
  const primaryEntries = allEntries.filter(entry => entry.attribute === selected);
  const filter = searchable(query.trim());
  const visibleEntries = primaryEntries.filter(entry =>
    searchable(`${entry.title} ${entry.description ?? ''}`).includes(filter),
  );

  return (
    <section className={styles.overview} aria-label="Contenidos por atributo de calidad">
      <div aria-hidden="true">
        {attributes.map(item => (
          <span key={item.id} id={item.id} className={styles.anchor} />
        ))}
      </div>
      <div className={styles.controls}>
        <label htmlFor={`${instanceId}-attribute`}>
          Atributo de calidad
          <select
            id={`${instanceId}-attribute`}
            value={selected}
            onChange={event => {
              const value = event.target.value;
              if (isAttribute(value)) setSelected(value);
              setQuery('');
            }}
          >
            {attributes.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </label>
        <label htmlFor={`${instanceId}-search`}>
          Buscar un concepto
          <input
            id={`${instanceId}-search`}
            type="search"
            value={query}
            placeholder="Nombre o descripción…"
            onChange={event => setQuery(event.target.value)}
          />
        </label>
      </div>

      <p className={styles.context}>
        <Link to={`/theory/diseno-arquitectura/atributos-calidad/${selected}/`}>
          Comprender {attribute.label.toLowerCase()} →
        </Link>
        <span role="status">
          {visibleEntries.length} de {primaryEntries.length} conceptos
        </span>
      </p>

      <div className={styles.groups}>
        {groups.map(group => {
          const entries = visibleEntries.filter(entry => group.kinds.includes(entry.kind));
          return (
            <section
              key={group.id}
              className={group.id === 'arquitectura-dominio'
                ? [styles.group, styles.wideGroup].join(' ')
                : styles.group}
              aria-labelledby={`${instanceId}-${group.id}`}
            >
              <h3 id={`${instanceId}-${group.id}`}>{group.title} <span>{entries.length}</span></h3>
              <p className={styles.description}>{group.description}</p>
              {entries.length ? (
                <ul className={styles.entries}>
                  {entries.map(entry => (
                    <li key={entry.id}>
                      <Link to={entry.href}>{entry.title}</Link>
                      {entry.kind !== 'principios' && (
                        <small className={styles.kind}>
                          {entry.typeLabel}
                        </small>
                      )}
                      {entry.fromBook && <small className={styles.book}>GoF</small>}
                      {entry.description && <p>{entry.description}</p>}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={styles.empty}>
                  {filter ? 'Sin coincidencias en este grupo.' : 'Sin entradas principales en este grupo.'}
                </p>
              )}
            </section>
          );
        })}
      </div>
    </section>
  );
}
