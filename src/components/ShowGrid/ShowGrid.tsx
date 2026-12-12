import type { Show } from '../../shows';
import ShowCard from '../ShowCard/ShowCard';
import './ShowGrid.css';

interface ShowGridProps {
  shows: Show[];
  cardHeadingLevel: 2 | 3;
  /** How many photos are on screen from the start; the rest load when scrolled to. */
  eagerPhotos?: number;
}

export default function ShowGrid({ shows, cardHeadingLevel, eagerPhotos = 0 }: ShowGridProps) {
  return (
    <ul className="show-grid">
      {shows.map((show, index) => (
        <li key={show.id}>
          <ShowCard show={show} headingLevel={cardHeadingLevel} eager={index < eagerPhotos} />
        </li>
      ))}
    </ul>
  );
}
