import SearchPage from '../../components/SearchPage/SearchPage';
import ShowGrid from '../../components/ShowGrid/ShowGrid';
import { shows, type Category } from '../../shows';

const texts: Record<Category, { title: string; searchLabel: string }> = {
  Movie: { title: 'Movies', searchLabel: 'Search for movies' },
  'TV Series': { title: 'TV Series', searchLabel: 'Search for TV series' },
};

/** The Movies page and the TV Series page. */
export default function CategoryPage({ category }: { category: Category }) {
  const { title, searchLabel } = texts[category];
  const inCategory = shows.filter((show) => show.category === category);

  return (
    <SearchPage title={title} tabTitle={title} searchLabel={searchLabel} shows={inCategory}>
      <ShowGrid shows={inCategory} cardHeadingLevel={2} eagerPhotos={8} />
    </SearchPage>
  );
}
