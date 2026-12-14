import type { PortfolioItem } from '../../types/studio';

export interface AlbumProjectChapter {
  key: string;
  chapterNumber: number;
  label: string;
  clientName: string | null;
  packageBundle: string | null;
  marketingSummary: string | null;
  leadItem: PortfolioItem;
  items: PortfolioItem[];
}

export function buildAlbumChapters(items: PortfolioItem[]): AlbumProjectChapter[] {
  const groups = new Map<string, PortfolioItem[]>();

  for (const item of items) {
    const groupKey = item.projectGroup?.trim()
      ? `group:${item.projectGroup.trim()}`
      : `item:${item.id}`;
    const bucket = groups.get(groupKey);
    if (bucket) {
      bucket.push(item);
    } else {
      groups.set(groupKey, [item]);
    }
  }

  return Array.from(groups.entries()).map(([key, groupItems], idx) => {
    const leadItem = groupItems[0];
    const clientName = groupItems.find((x) => x.clientName)?.clientName ?? null;
    const packageBundle = groupItems.find((x) => x.packageBundle)?.packageBundle ?? null;
    const marketingSummary =
      groupItems.find((x) => x.marketingSummary)?.marketingSummary ?? null;

    const rawLabel = clientName || leadItem.title;
    const label = rawLabel.length > 26 ? `${rawLabel.slice(0, 24)}…` : rawLabel;

    return {
      key,
      chapterNumber: idx + 1,
      label,
      clientName,
      packageBundle,
      marketingSummary,
      leadItem,
      items: groupItems,
    };
  });
}
