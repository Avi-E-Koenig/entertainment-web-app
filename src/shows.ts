import data from './data.json';

export type Category = 'Movie' | 'TV Series';

/** One entry of data.json. Only trending shows have a trending photo. */
interface ShowRecord {
  title: string;
  thumbnail: {
    trending?: { small: string; large: string };
    regular: { small: string; medium: string; large: string };
  };
  year: number;
  category: Category;
  rating: string;
  isBookmarked: boolean;
  isTrending: boolean;
}

export interface Show extends ShowRecord {
  id: string;
}

/** Lower case, without accents or punctuation: "earths" finds "Earth’s Untouched". */
function normalize(text: string) {
  return text
    .normalize('NFD')
    .replace(/[^\p{Letter}\p{Number}\s]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

/** The data has no ids. Titles are unique, so the id is the title as a slug. */
function withId(record: ShowRecord): Show {
  return { ...record, id: normalize(record.title).replaceAll(' ', '-') };
}

// TypeScript reads "category" in a JSON file as string, not as one of the two values.
export const shows = (data as ShowRecord[]).map(withId);

export function searchShows(list: Show[], query: string) {
  const wanted = normalize(query);
  // A query of only punctuation has nothing to look for; it must not match every show.
  return wanted ? list.filter((show) => normalize(show.title).includes(wanted)) : [];
}
