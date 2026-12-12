import SearchPage from '../../components/SearchPage/SearchPage';
import ShowGrid from '../../components/ShowGrid/ShowGrid';
import TrendingList from '../../components/TrendingList/TrendingList';
import { shows } from '../../shows';
import './HomePage.css';

const trending = shows.filter((show) => show.isTrending);
const recommended = shows.filter((show) => !show.isTrending);

export default function HomePage() {
  return (
    <SearchPage title="Home" titleHidden searchLabel="Search for movies or TV series" shows={shows}>
      <section aria-labelledby="trending">
        <h2 className="heading" id="trending">
          Trending
        </h2>
        <TrendingList shows={trending} />
      </section>
      <section className="home__recommended" aria-labelledby="recommended">
        <h2 className="heading" id="recommended">
          Recommended for you
        </h2>
        <ShowGrid shows={recommended} cardHeadingLevel={3} eagerPhotos={4} />
      </section>
    </SearchPage>
  );
}
