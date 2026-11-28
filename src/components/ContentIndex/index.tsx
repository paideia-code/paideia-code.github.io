import type {ReactNode} from 'react';
import {
  useDocsSidebar,
  useDocsVersion,
} from '@docusaurus/plugin-content-docs/client';
import type {
  PropSidebarItem,
  PropSidebarItemCategory,
  PropVersionDoc,
} from '@docusaurus/plugin-content-docs';
import StudyIndex, {type StudyIndexItem} from '@site/src/components/StudyIndex';

function normalizePath(path: string): string {
  return '/' + path.split(/[?#]/, 1)[0].replace(/^\/+|\/+$/g, '');
}

function findRoot(
  items: PropSidebarItem[],
  rootId: string,
): PropSidebarItemCategory | undefined {
  const expectedPath = normalizePath(rootId.replace(/\/index$/, ''));

  for (const item of items) {
    if (item.type !== 'category') continue;
    const href = item.href ? normalizePath(item.href) : '';
    if (href === expectedPath || href.endsWith(expectedPath)) return item;

    const nested = findRoot(item.items, rootId);
    if (nested) return nested;
  }

  return undefined;
}

function indexItem(
  item: PropSidebarItem,
  docs: Record<string, PropVersionDoc>,
  path: string,
): StudyIndexItem | null {
  if (item.type !== 'category' && item.type !== 'link') return null;

  const docId = item.type === 'link' ? item.docId : undefined;
  const indexDoc = item.type === 'category' && item.href
    ? Object.values(docs).find(doc =>
      normalizePath(item.href!).endsWith(normalizePath(doc.id.replace(/\/index$/, ''))),
    )
    : undefined;
  const description = item.description ?? (docId ? docs[docId]?.description : indexDoc?.description);

  return {
    id: path,
    title: item.label,
    href: item.href,
    description,
    children: item.type === 'category'
      ? item.items
        .map((child, index) => indexItem(child, docs, path + '.' + index))
        .filter((child): child is StudyIndexItem => child !== null)
      : undefined,
  };
}

export default function ContentIndex({rootId}: {rootId: string}): ReactNode {
  const sidebar = useDocsSidebar();
  const {docs} = useDocsVersion();
  const root = findRoot(sidebar?.items ?? [], rootId);

  if (!root) {
    return <p role="status">No se encontró el índice de contenidos.</p>;
  }

  const items = root.items
    .map((item, index) => indexItem(item, docs, String(index)))
    .filter((item): item is StudyIndexItem => item !== null);

  return <StudyIndex items={items} label="Índice de contenidos" />;
}
