import { createContext, use } from 'react';
import type { Show } from '../shows';

interface Bookmarks {
  isBookmarked: (show: Show) => boolean;
  toggleBookmark: (show: Show) => void;
}

export const BookmarksContext = createContext<Bookmarks | null>(null);

export function useBookmarks() {
  const bookmarks = use(BookmarksContext);
  if (!bookmarks) throw new Error('useBookmarks needs a <BookmarksProvider> above it');
  return bookmarks;
}
