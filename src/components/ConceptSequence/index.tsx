import {useId, type ReactNode} from 'react';
import styles from './styles.module.css';

type SequenceItem = {
  label: string;
  detail?: string;
  tone?: 'concept' | 'boundary' | 'muted';
};

type SequenceStep = {
  title: string;
  description?: string;
  items: SequenceItem[];
};

export default function ConceptSequence({
  title,
  steps,
  caption,
}: {
  title: string;
  steps: SequenceStep[];
  caption: string;
}): ReactNode {
  const titleId = useId();

  return (
    <figure className={styles.figure} aria-labelledby={titleId}>
      <strong id={titleId} className={styles.title}>{title}</strong>
      <ol className={styles.steps}>
        {steps.map((step, index) => (
          <li key={step.title} className={styles.step}>
            <strong className={styles.stepTitle}>
              <span aria-hidden="true">{index + 1}. </span>{step.title}
            </strong>
            <ul className={styles.items}>
              {step.items.map((item, itemIndex) => (
                <li
                  key={`${item.label}-${itemIndex}`}
                  className={`${styles.item} ${styles[item.tone ?? 'muted']}`}
                >
                  <strong>{item.label}</strong>
                  {item.detail && <span>{item.detail}</span>}
                </li>
              ))}
            </ul>
            {step.description && <p className={styles.description}>{step.description}</p>}
          </li>
        ))}
      </ol>
      <figcaption className={styles.caption}>{caption}</figcaption>
    </figure>
  );
}
