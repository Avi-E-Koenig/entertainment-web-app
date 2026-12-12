import type { Show } from '../../shows';
import BookmarkButton from '../BookmarkButton/BookmarkButton';
import Photo from '../Photo/Photo';
import ShowMeta from '../ShowMeta/ShowMeta';
import './TrendingList.css';

/**
 * A row that scrolls sideways. Tabbing through the bookmark buttons scrolls it too,
 * so it needs no tab stop or arrow buttons of its own. tabIndex={-1} because Firefox makes every
 * scrolling box a tab stop.
 */
export default function TrendingList({ shows }: { shows: Show[] }) {
  return (
    <ul className="trending-list" tabIndex={-1}>
      {shows.map((show, index) => {
        // Only trending shows have a wide photo; the type can't promise that this one does
        const { small, large } = show.thumbnail.trending ?? show.thumbnail.regular;
        return (
          <li className="trending-list__item" key={show.id}>
            <article>
              <Photo
                className="trending-list__photo"
                src={small}
                sources={[{ media: '(width >= 48em)', srcSet: large }]}
                width={480}
                height={280}
                eager={index < 3} // the rest start off screen
              >
                <div className="trending-list__info">
                  <ShowMeta show={show} />
                  <h3 className="trending-list__title">{show.title}</h3>
                </div>
                <BookmarkButton show={show} />
              </Photo>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
