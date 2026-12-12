import { useState } from 'react';
import { useBookmarks } from '../../bookmarks/bookmarks';
import SearchPage from '../../components/SearchPage/SearchPage';
import ShowGrid from '../../components/ShowGrid/ShowGrid';
import { useFocusAfterRemoval } from '../../hooks/useFocusAfterRemoval';
import { shows } from '../../shows';
import './BookmarksPage.css';

const groups = [
  { id: 'bookmarked-movies', heading: 'Bookmarked Movies', category: 'Movie' },
  { id: 'bookmarked-tv-series', heading: 'Bookmarked TV Series', category: 'TV Series' },
];

export default function BookmarksPage() {
  const { isBookmarked } = useBookmarks();
  const bookmarked = shows.filter(isBookmarked);
  // Compare with the last render to know which show just left the page
  const [listed, setListed] = useState(bookmarked);
  const [removedTitle, setRemovedTitle] = useState('');
  if (bookmarked.length !== listed.length) {
    setRemovedTitle(listed.find((show) => !isBookmarked(show))?.title ?? '');
    setListed(bookmarked);
  }

  const focusAfterRemoval = useFocusAfterRemoval(bookmarked.length);
  const filledGroups = groups
    .map((group) => ({
      ...group,
      shows: bookmarked.filter((show) => show.category === group.category),
    }))
    .filter((group) => group.shows.length > 0);

  return (
    <div {...focusAfterRemoval}>
      {/* The card is gone, so its button can't say what happened */}
      <p className="visually-hidden" aria-live="polite" aria-atomic="true">
        {removedTitle && <span key={removedTitle}>{removedTitle} removed from bookmarks</span>}
      </p>
      <SearchPage
        title="Bookmarked shows"
        titleHidden
        tabTitle="Bookmarked shows"
        searchLabel="Search for bookmarked shows"
        shows={bookmarked}
      >
        {filledGroups.map(({ id, heading, shows: groupShows }, index) => (
          <section className="bookmarks__group" key={id} aria-labelledby={id}>
            <h2 className="heading" id={id}>
              {heading}
            </h2>
            <ShowGrid shows={groupShows} cardHeadingLevel={3} eagerPhotos={index === 0 ? 8 : 0} />
          </section>
        ))}
        {bookmarked.length === 0 && <p className="heading">No bookmarked shows yet.</p>}
      </SearchPage>
    </div>
  );
}
