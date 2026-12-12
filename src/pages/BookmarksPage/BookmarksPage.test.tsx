import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { shows } from '../../shows';
import { renderApp } from '../../test/renderApp';

const toggle = (title: string) => screen.getByRole('button', { name: `Bookmark ${title}` });
const titlesIn = (region: string) =>
  within(screen.getByRole('region', { name: region }))
    .getAllByRole('heading', { level: 3 })
    .map((heading) => heading.textContent);

/** Starts the app with only these shows bookmarked. */
function bookmarkOnly(...titles: string[]) {
  const changes = shows.map((show) => [show.id, titles.includes(show.title)]);
  localStorage.setItem('bookmarks', JSON.stringify(Object.fromEntries(changes)));
}

test('groups the bookmarked shows by category', () => {
  bookmarkOnly('Beyond Earth', 'Dogs', 'Darker');
  renderApp('/bookmarks');
  expect(titlesIn('Bookmarked Movies')).toEqual(['Beyond Earth', 'Darker']);
  expect(titlesIn('Bookmarked TV Series')).toEqual(['Dogs']);
});

test('a show bookmarked on another page appears here', async () => {
  bookmarkOnly('Dogs');
  renderApp('/');
  expect(toggle('Beyond Earth')).toHaveAttribute('aria-pressed', 'false');
  await userEvent.click(toggle('Beyond Earth'));
  expect(toggle('Beyond Earth')).toHaveAttribute('aria-pressed', 'true');

  await userEvent.click(screen.getByRole('link', { name: 'Bookmarked shows' }));
  expect(titlesIn('Bookmarked Movies')).toEqual(['Beyond Earth']);
});

test('searches the bookmarked shows only', async () => {
  bookmarkOnly('Beyond Earth', 'Dogs');
  renderApp('/bookmarks');
  await userEvent.type(
    screen.getByRole('searchbox', { name: 'Search for bookmarked shows' }),
    'earth',
  );
  await screen.findByRole('heading', { name: 'Found 1 result for ‘earth’' });
  expect(screen.getAllByRole('article')).toHaveLength(1);
});

test('an empty group leaves no heading behind', async () => {
  bookmarkOnly('Beyond Earth', 'Dogs');
  renderApp('/bookmarks');
  await userEvent.click(toggle('Dogs'));
  expect(screen.queryByText('Bookmarked TV Series')).not.toBeInTheDocument();
});

test('says which show was removed', async () => {
  bookmarkOnly('Beyond Earth', 'Dogs');
  renderApp('/bookmarks');
  expect(screen.queryByText(/removed from bookmarks/)).not.toBeInTheDocument();

  await userEvent.click(toggle('Dogs'));
  const message = screen.getByText('Dogs removed from bookmarks');
  expect(message.closest('[aria-live]')).toHaveAttribute('aria-live', 'polite');

  await userEvent.click(toggle('Beyond Earth'));
  expect(screen.getByText('Beyond Earth removed from bookmarks')).toBeInTheDocument();
});

test('focus goes to the next show, then the previous one, then the page heading', async () => {
  bookmarkOnly('Beyond Earth', 'Darker', 'Dogs');
  renderApp('/bookmarks');

  await userEvent.click(toggle('Darker'));
  expect(toggle('Dogs')).toHaveFocus();
  await userEvent.keyboard('{Enter}');
  expect(toggle('Beyond Earth')).toHaveFocus();
  await userEvent.keyboard('{Enter}');
  expect(screen.getByRole('heading', { level: 1 })).toHaveFocus();
  expect(screen.getByText('No bookmarked shows yet.')).toBeInTheDocument();
});
