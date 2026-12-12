import { useEffect, useState, type ReactNode } from 'react';
import type { Show } from '../shows';
import { BookmarksContext } from './bookmarks';
import { readChanges, storeChanges } from './storage';

/**
 * Keeps only the visitor's changes. Everything else falls back to data.json,
 * so a show added to the data later still starts with its own default.
 */
export default function BookmarksProvider({ children }: { children: ReactNode }) {
  const [changes, setChanges] = useState(readChanges);

  useEffect(() => storeChanges(changes), [changes]);

  const isBookmarked = (show: Show) => changes[show.id] ?? show.isBookmarked;

  const toggleBookmark = (show: Show) =>
    setChanges((current) => ({
      ...current,
      [show.id]: !(current[show.id] ?? show.isBookmarked),
    }));

  return <BookmarksContext value={{ isBookmarked, toggleBookmark }}>{children}</BookmarksContext>;
}
