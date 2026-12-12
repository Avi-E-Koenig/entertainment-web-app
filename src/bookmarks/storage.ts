/** What the visitor changed, by show id: true = added, false = removed. */
export type BookmarkChanges = Record<string, boolean>;

const storageKey = 'bookmarks';

// Reading or writing localStorage throws when the browser blocks site data; bookmarks then last one visit.
export function readChanges(): BookmarkChanges {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '{}');
    if (typeof stored !== 'object' || stored === null) return {};
    return Object.fromEntries(
      Object.entries(stored).filter((entry) => typeof entry[1] === 'boolean'),
    );
  } catch {
    return {};
  }
}

export function storeChanges(changes: BookmarkChanges) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(changes));
  } catch {
    // nothing to do: the bookmarks still apply to this visit
  }
}
