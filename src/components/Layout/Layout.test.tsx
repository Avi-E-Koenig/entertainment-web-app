import { act, fireEvent, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vitest';
import { renderApp } from '../../test/renderApp';

afterEach(() => {
  vi.useRealTimers();
});

const follow = (name: string) => userEvent.click(screen.getByRole('link', { name }));

test.each([
  ['Home', '/', 'Home', 'Entertainment web app'],
  ['Movies', '/movies', 'Movies', 'Movies | Entertainment web app'],
  ['TV series', '/tv-series', 'TV Series', 'TV Series | Entertainment web app'],
  [
    'Bookmarked shows',
    '/bookmarks',
    'Bookmarked shows',
    'Bookmarked shows | Entertainment web app',
  ],
])('the %s link opens its page and is marked as current', async (link, url, heading, tab) => {
  const router = renderApp('/nowhere');
  await follow(link);

  expect(router.state.location.pathname).toBe(url);
  // The heading takes focus, so a screen reader reads the name of the new page
  expect(screen.getByRole('heading', { level: 1, name: heading })).toHaveFocus();
  expect(screen.getByRole('link', { current: 'page' })).toHaveAccessibleName(link);
  await waitFor(() => expect(document.title).toBe(tab));
});

test('the first page leaves focus where the browser put it', () => {
  renderApp('/movies');
  expect(document.body).toHaveFocus();
});

test('a search stays behind when the page changes', async () => {
  const router = renderApp('/movies?search=earth');
  await follow('TV series');

  expect(router.state.location.search).toBe('');
  expect(screen.getByRole('searchbox')).toHaveValue('');
});

test('a search still being typed does not follow to the next page', () => {
  vi.useFakeTimers();
  const router = renderApp('/movies');
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'earth' } });
  fireEvent.click(screen.getByRole('link', { name: 'TV series' }));
  expect(router.state.location.pathname).toBe('/tv-series');

  act(() => vi.advanceTimersByTime(1000)); // well past the typing pause
  expect(router.state.location.search).toBe('');
});

test('an unknown address says so and links home', async () => {
  renderApp('/nowhere');
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  await follow('Go to the home page');
  expect(screen.getByRole('region', { name: 'Trending' })).toBeInTheDocument();
});

test('offers to skip the navigation', () => {
  renderApp();
  expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main');
  expect(screen.getByRole('main')).toHaveAttribute('id', 'main');
});
