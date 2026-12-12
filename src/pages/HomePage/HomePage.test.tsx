import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { shows } from '../../shows';
import { renderApp } from '../../test/renderApp';

const titlesIn = (region: HTMLElement) =>
  within(region)
    .getAllByRole('heading', { level: 3 })
    .map((heading) => heading.textContent);
const searchbox = () => screen.getByRole('searchbox', { name: 'Search for movies or TV series' });

test('splits the shows into trending and recommended', () => {
  renderApp();
  const trending = shows.filter((show) => show.isTrending).map((show) => show.title);
  const others = shows.filter((show) => !show.isTrending).map((show) => show.title);

  expect(titlesIn(screen.getByRole('region', { name: 'Trending' }))).toEqual(trending);
  expect(titlesIn(screen.getByRole('region', { name: 'Recommended for you' }))).toEqual(others);
});

test('a card shows the year, category and rating', () => {
  renderApp();
  const card = screen.getByRole('heading', { name: 'The Diary' }).closest('article')!;
  expect(card).toHaveTextContent('2019 TV Series Rated PG');
});

test('trending shows use their wide photo, the others the regular one', () => {
  renderApp();
  const photoOf = (title: string) =>
    screen.getByRole('heading', { name: title }).closest('article')!.querySelector('img');

  expect(photoOf('Beyond Earth')).toHaveAttribute(
    'src',
    '/assets/thumbnails/beyond-earth/trending/small.jpg',
  );
  expect(photoOf('The Diary')).toHaveAttribute(
    'src',
    '/assets/thumbnails/the-diary/regular/small.jpg',
  );
});

test('the Play effect is not offered to assistive technology', () => {
  renderApp();
  expect(screen.queryByRole('button', { name: /play/i })).not.toBeInTheDocument();
});

test('searching replaces the sections with the results, trending shows included', async () => {
  const router = renderApp();
  await userEvent.type(searchbox(), 'Earth');

  const heading = await screen.findByRole('heading', { name: 'Found 2 results for ‘Earth’' });
  expect(heading.parentElement).toHaveAttribute('aria-live', 'polite');
  expect(titlesIn(screen.getByRole('main'))).toEqual(['Beyond Earth', 'Earth’s Untouched']);
  expect(screen.queryByRole('region', { name: 'Trending' })).not.toBeInTheDocument();
  expect(router.state.location.search).toBe('?search=Earth');
});

test('one result is singular', () => {
  renderApp('/?search=relentless');
  expect(
    screen.getByRole('heading', { name: 'Found 1 result for ‘relentless’' }),
  ).toBeInTheDocument();
});

test('says so when nothing matches', () => {
  renderApp('/?search=zzz');
  expect(screen.getByRole('heading', { name: 'Found 0 results for ‘zzz’' })).toBeInTheDocument();
  expect(screen.queryByRole('article')).not.toBeInTheDocument();
});

test('clearing the search brings the sections and a clean address back', async () => {
  const router = renderApp('/?search=earth');
  await userEvent.clear(searchbox());

  expect(await screen.findByRole('region', { name: 'Trending' })).toBeInTheDocument();
  expect(router.state.location.search).toBe('');
});

test('spaces alone are not a search', () => {
  renderApp('/?search=%20%20');
  expect(screen.getByRole('region', { name: 'Trending' })).toBeInTheDocument();
});

test('a search adds no steps to the history', async () => {
  const router = renderApp('/movies');
  await userEvent.click(screen.getByRole('link', { name: 'Home' }));
  await userEvent.type(searchbox(), 'dogs');
  await screen.findByRole('heading', { name: /Found 1 result/ });

  await router.navigate(-1);
  await waitFor(() => expect(router.state.location.pathname).toBe('/movies'));
});
