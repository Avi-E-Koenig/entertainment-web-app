import type { ReactNode } from 'react';
import { usePageTitle } from '../../hooks/usePageTitle';
import { useSearchQuery } from '../../hooks/useSearchQuery';
import { searchShows, type Show } from '../../shows';
import SearchField from '../SearchField/SearchField';
import ShowGrid from '../ShowGrid/ShowGrid';
import './SearchPage.css';

interface SearchPageProps {
  title: string;
  /** Hide the title when the design shows section headings instead. */
  titleHidden?: boolean;
  /** Leave out for the home page, whose tab has the site's name only. */
  tabTitle?: string;
  searchLabel: string;
  /** What the search on this page looks through. */
  shows: Show[];
  /** The page without a search. */
  children: ReactNode;
}

/** What all four pages share: a search over their own shows that replaces the content. */
export default function SearchPage({
  title,
  titleHidden = false,
  tabTitle,
  searchLabel,
  shows,
  children,
}: SearchPageProps) {
  const [query, setQuery] = useSearchQuery();
  usePageTitle(tabTitle);

  const searchedFor = query.trim();
  const results = searchShows(shows, searchedFor);
  const found = `Found ${results.length} ${results.length === 1 ? 'result' : 'results'} for ‘${searchedFor}’`;

  return (
    <>
      <SearchField label={searchLabel} value={query} onSearch={setQuery} />
      <div className="search-page__content">
        <h1
          className={titleHidden || searchedFor ? 'visually-hidden' : 'heading'}
          tabIndex={-1} // takes focus after a page change
        >
          {title}
        </h1>
        {/* Always on the page, so screen readers notice new results. Not role="status": the Orca
            screen reader ignores text changes in that role. */}
        <div aria-live="polite" aria-atomic="true">
          {/* The key swaps the whole heading: Orca also misses text that changes in place */}
          {searchedFor && (
            <h2 className="heading" key={found}>
              {found}
            </h2>
          )}
        </div>
        {searchedFor ? <ShowGrid shows={results} cardHeadingLevel={3} eagerPhotos={8} /> : children}
      </div>
    </>
  );
}
