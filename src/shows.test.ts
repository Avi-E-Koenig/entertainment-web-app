import { expect, test } from 'vitest';
import { searchShows, shows } from './shows';

const titles = (query: string) => searchShows(shows, query).map((show) => show.title);

test('every show has its own id', () => {
  expect(new Set(shows.map((show) => show.id)).size).toBe(shows.length);
  expect(shows.find((show) => show.title === 'Mission: Saturn')?.id).toBe('mission-saturn');
});

test('finds shows by any part of the title', () => {
  expect(titles('earth')).toEqual(['Beyond Earth', 'Earth’s Untouched']);
  expect(titles('11')).toEqual(['112']);
});

test.each([
  ['upper case', 'EARTHS UNT', 'Earth’s Untouched'],
  ['a straight apostrophe', "earth's", 'Earth’s Untouched'],
  ['a missing colon', 'mission saturn', 'Mission: Saturn'],
  ['extra spaces', '  the   great ', 'The Great Lands'],
])('forgives %s', (_case, query, title) => {
  expect(titles(query)).toEqual([title]);
});

test.each(['zzz', '?!'])('finds nothing for "%s"', (query) => {
  expect(titles(query)).toEqual([]);
});
