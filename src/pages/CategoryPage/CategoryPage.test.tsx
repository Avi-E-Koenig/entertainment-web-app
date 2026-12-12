import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { shows } from '../../shows';
import { renderApp } from '../../test/renderApp';

const pages = [
  { url: '/movies', title: 'Movies', category: 'Movie', label: 'Search for movies' },
  { url: '/tv-series', title: 'TV Series', category: 'TV Series', label: 'Search for TV series' },
];

test.each(pages)('$url lists every show of its category', ({ url, title, category }) => {
  renderApp(url);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(title);
  expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual(
    shows.filter((show) => show.category === category).map((show) => show.title),
  );
});

// "the" is in titles of both categories
test.each(pages)('$url searches its own category only', async ({ url, category, label }) => {
  renderApp(url);
  await userEvent.type(screen.getByRole('searchbox', { name: label }), 'the');

  await screen.findByRole('heading', { name: /^Found/ });
  expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(
    shows
      .filter((show) => show.category === category && /the/i.test(show.title))
      .map((show) => show.title),
  );
});
