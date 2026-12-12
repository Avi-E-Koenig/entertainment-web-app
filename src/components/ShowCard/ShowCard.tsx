import type { Show } from '../../shows';
import BookmarkButton from '../BookmarkButton/BookmarkButton';
import Photo from '../Photo/Photo';
import ShowMeta from '../ShowMeta/ShowMeta';
import './ShowCard.css';

interface ShowCardProps {
  show: Show;
  /** One below the heading above the grid. */
  headingLevel: 2 | 3;
  eager?: boolean;
}

export default function ShowCard({ show, headingLevel, eager }: ShowCardProps) {
  const Heading = `h${headingLevel}` as const;
  const { small, medium, large } = show.thumbnail.regular;

  return (
    <article className="show-card">
      <Photo
        className="show-card__photo"
        src={small}
        sources={[
          { media: '(width >= 64em)', srcSet: large },
          { media: '(width >= 48em)', srcSet: medium },
        ]}
        width={328}
        height={220}
        eager={eager}
      >
        <BookmarkButton show={show} />
      </Photo>
      <ShowMeta show={show} />
      <Heading className="show-card__title">{show.title}</Heading>
    </article>
  );
}
