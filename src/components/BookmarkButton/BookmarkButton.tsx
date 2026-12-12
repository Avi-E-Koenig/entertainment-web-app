import { useBookmarks } from '../../bookmarks/bookmarks';
import type { Show } from '../../shows';
import { BookmarkEmptyIcon, BookmarkFullIcon } from '../icons/icons';
import './BookmarkButton.css';

export default function BookmarkButton({ show }: { show: Show }) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const bookmarked = isBookmarked(show);

  return (
    // A toggle button: the name stays the same and aria-pressed says whether it is on
    <button
      className="bookmark-button"
      type="button"
      aria-label={`Bookmark ${show.title}`}
      aria-pressed={bookmarked}
      onClick={() => toggleBookmark(show)}
    >
      {bookmarked ? <BookmarkFullIcon /> : <BookmarkEmptyIcon />}
    </button>
  );
}
