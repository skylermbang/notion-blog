import { NotionAPI } from 'notion-client';
import type { Block } from 'notion-types';
import { getPageContentBlockIds } from 'notion-utils';

const notion = new NotionAPI({
  apiBaseUrl: 'https://app.notion.com/api/v3',
  authToken: process.env.NOTION_AUTH_TOKEN,
});

function normalizeRecordMap(recordMap: any) {
  // notion-client now returns block[id] = { spaceId, value: { value: Block, role } }
  // but react-notion-x expects block[id] = { role, value: Block }
  // Unwrap the extra nesting so both libs are compatible.
  for (const id of Object.keys(recordMap.block)) {
    const entry = recordMap.block[id] as any;
    if (entry?.value?.value !== undefined) {
      recordMap.block[id] = { role: entry.value.role, value: entry.value.value };
    }
  }
  for (const id of Object.keys(recordMap.collection ?? {})) {
    const entry = recordMap.collection[id] as any;
    if (entry?.value?.value !== undefined) {
      recordMap.collection[id] = { role: entry.value.role, value: entry.value.value };
    }
  }
  return recordMap;
}

export async function getRecordMap(id: string) {
  const recordMap = await notion.getPage(id);
  normalizeRecordMap(recordMap);

  // The client checks for missing blocks before unwrapping Notion's response.
  const requested = new Set<string>();
  while (true) {
    const missing = getPageContentBlockIds(recordMap).filter(
      (blockId) => !recordMap.block[blockId]?.value && !requested.has(blockId)
    );
    if (!missing.length) {
      break;
    }

    for (let offset = 0; offset < missing.length; offset += 100) {
      const batch = missing.slice(offset, offset + 100);
      batch.forEach((blockId) => requested.add(blockId));
      const { recordMap: additional } = await notion.getBlocks(batch);
      if (additional?.block) {
        normalizeRecordMap(additional);
        Object.assign(recordMap.block, additional.block);
      }
    }
  }

  // Find the collection_view block to get collection + view IDs
  const cvBlock = Object.values(recordMap.block).find((b: any) => {
    return b?.value?.type === 'collection_view';
  }) as any;

  if (cvBlock) {
    const collectionId = cvBlock?.value?.collection_id;
    const viewId = cvBlock?.value?.view_ids?.[0];

    if (collectionId && viewId) {
      const collData = await notion.getCollectionData(collectionId, viewId, { limit: 999 });
      normalizeRecordMap(collData.recordMap);
      Object.assign(recordMap.block, collData.recordMap.block ?? {});
    }
  }

  return recordMap;
}

export function mapImageUrl(url: string, block: Block): string | null {
  if (!url) {
    return null;
  }

  if (url.startsWith('data:')) {
    return url;
  }

  // more recent versions of notion don't proxy unsplash images
  if (url.startsWith('https://images.unsplash.com')) {
    return url;
  }

  try {
    const u = new URL(url);

    if (
      u.pathname.startsWith('/secure.notion-static.com') &&
      u.hostname.endsWith('.amazonaws.com')
    ) {
      if (
        u.searchParams.has('X-Amz-Credential') &&
        u.searchParams.has('X-Amz-Signature') &&
        u.searchParams.has('X-Amz-Algorithm')
      ) {
        // if the URL is already signed, then use it as-is
        return url;
      }
    }
  } catch {
    // ignore invalid urls
  }

  if (url.startsWith('/images')) {
    url = `https://app.notion.com${url}`;
  }

  url = `https://app.notion.com${
    url.startsWith('/image') ? url : `/image/${encodeURIComponent(url)}`
  }`;

  const notionImageUrlV2 = new URL(url);
  let table = block.parent_table === 'space' ? 'block' : block.parent_table;
  if (table === 'collection' || table === 'team') {
    table = 'block';
  }
  notionImageUrlV2.searchParams.set('table', table);
  notionImageUrlV2.searchParams.set('id', block.id);
  notionImageUrlV2.searchParams.set('cache', 'v2');

  url = notionImageUrlV2.toString();

  return url;
}
