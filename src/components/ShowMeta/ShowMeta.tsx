import type { Show } from '../../shows';
import { MovieCategoryIcon, TvCategoryIcon } from '../icons/icons';
import './ShowMeta.css';

/** The line "2019 • Movie • PG". The dots are drawn in CSS, so screen readers don't read them. */
export default function ShowMeta({ show }: { show: Show }) {
  return (
    <p className="show-meta">
      <span>{show.year}</span>{' '}
      <span className="show-meta__category">
        {show.category === 'Movie' ? <MovieCategoryIcon /> : <TvCategoryIcon />}
        {show.category}
      </span>{' '}
      <span>
        <span className="visually-hidden">Rated </span>
        {show.rating}
      </span>
    </p>
  );
}
