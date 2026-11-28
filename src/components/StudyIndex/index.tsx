import {useId, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

export type StudyIndexItem = {
  id: string;
  title: string;
  href?: string;
  description?: string;
  children?: StudyIndexItem[];
};

export default function StudyIndex({
  items,
  label,
  numbered = false,
  openFirst = false,
  exclusive = false,
}: {
  items: StudyIndexItem[];
  label: string;
  numbered?: boolean;
  openFirst?: boolean;
  exclusive?: boolean;
}): ReactNode {
  const instanceId = useId();
  const [expanded, setExpanded] = useState<Set<string>>(
    () => new Set(openFirst && items[0]?.children?.length ? ['0'] : []),
  );

  function toggle(path: string, depth: number) {
    setExpanded(current => {
      const next = new Set(current);
      if (next.has(path)) {
        next.delete(path);
      } else {
        if (exclusive && depth === 0) {
          items.forEach((_, index) => next.delete(String(index)));
        }
        next.add(path);
      }
      return next;
    });
  }

  function renderItem(item: StudyIndexItem, path: string, depth: number, index: number): ReactNode {
    if (!item.children?.length) {
      return (
        <li key={item.id} className={styles.leaf}>
          {item.href ? (
            <Link to={item.href}>{item.title}</Link>
          ) : (
            <span className={styles.planned}>{item.title}</span>
          )}
        </li>
      );
    }

    const open = expanded.has(path);
    const panelId = `${instanceId}-${path.replace(/\./g, '-')}`;

    return (
      <li key={item.id} className={depth === 0 ? styles.section : styles.group}>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${open ? 'Colapsar' : 'Expandir'} ${item.title}`}
          onClick={() => toggle(path, depth)}
        >
          {numbered && depth === 0 && (
            <span className={styles.number} aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
          )}
          <span className={styles.title}>{item.title}</span>
          <span className={styles.symbol} aria-hidden="true">{open ? '−' : '+'}</span>
        </button>
        <div id={panelId} className={styles.panel} hidden={!open}>
          {item.description && <p className={styles.description}>{item.description}</p>}
          {item.href && (
            <Link className={styles.sectionLink} to={item.href}>
              Ver sección<span className={styles.visuallyHidden}>: {item.title}</span>
              <span aria-hidden="true"> →</span>
            </Link>
          )}
          <ul className={styles.children}>
            {item.children.map((child, childIndex) =>
              renderItem(child, `${path}.${childIndex}`, depth + 1, childIndex),
            )}
          </ul>
        </div>
      </li>
    );
  }

  return (
    <nav className={styles.index} aria-label={label}>
      <ul className={styles.list}>
        {items.map((item, index) => renderItem(item, String(index), 0, index))}
      </ul>
    </nav>
  );
}
