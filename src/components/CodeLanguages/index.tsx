import type {ReactNode} from 'react';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import CodeBlock from '@theme/CodeBlock';
import styles from './styles.module.css';

type Props = {
  java: string;
  typescript: string;
  title?: string;
  caption?: ReactNode;
};

export default function CodeLanguages({java, typescript, title, caption}: Props): ReactNode {
  return (
    <figure className={styles.example}>
      <div className={styles.block}>
        {title && <div className={styles.title}>{title}</div>}
        <Tabs groupId="code-language" defaultValue="java" className={styles.tabs}>
          <TabItem value="java" label="Java">
            <CodeBlock language="java">{java.trim() + '\n'}</CodeBlock>
          </TabItem>
          <TabItem value="typescript" label="TypeScript">
            <CodeBlock language="typescript">{typescript.trim() + '\n'}</CodeBlock>
          </TabItem>
        </Tabs>
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
