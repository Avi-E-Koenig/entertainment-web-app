import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vitest';
import { shows } from '../shows';
import BookmarksProvider from './BookmarksProvider';
import { useBookmarks } from './bookmarks';

// The shared setup clears the storage too. It's repeated here because these tests write to it directly.
afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

/** Lists the bookmarked titles and toggles one show per button. */
function Probe() {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  return (
    <>
      <output>{shows.filter(isBookmarked).length}</output>
      {shows.map((show) => (
        <button key={show.id} onClick={() => toggleBookmark(show)}>
          {show.title}
        </button>
      ))}
    </>
  );
}

const renderProbe = () =>
  render(
    <BookmarksProvider>
      <Probe />
    </BookmarksProvider>,
  );
const toggle = (title: string) => userEvent.click(screen.getByRole('button', { name: title }));
const count = () => Number(screen.getByRole('status').textContent);

test('starts with the bookmarks of the data', () => {
  renderProbe();
  expect(count()).toBe(shows.filter((show) => show.isBookmarked).length);
});

test('adds, removes and adds again', async () => {
  renderProbe();
  const before = count();
  await toggle('Beyond Earth');
  expect(count()).toBe(before + 1);
  await toggle('Beyond Earth');
  expect(count()).toBe(before);
  await toggle('Dogs'); // bookmarked in the data
  expect(count()).toBe(before - 1);
});

test('a reload keeps both added and removed bookmarks', async () => {
  const { unmount } = renderProbe();
  await toggle('Beyond Earth');
  await toggle('Dogs');
  unmount();

  renderProbe();
  expect(JSON.parse(localStorage.getItem('bookmarks')!)).toEqual({
    'beyond-earth': true,
    dogs: false,
  });
  expect(count()).toBe(shows.filter((show) => show.isBookmarked).length);
});

test.each(['not json', 'null', '[1]', '{"dogs":"no"}'])('ignores broken storage: %s', (stored) => {
  localStorage.setItem('bookmarks', stored);
  renderProbe();
  expect(count()).toBe(shows.filter((show) => show.isBookmarked).length);
});

test('still works when the browser blocks storage', async () => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw new DOMException('Blocked', 'SecurityError');
  });
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new DOMException('Blocked', 'SecurityError');
  });
  renderProbe();
  const before = count();
  await toggle('Beyond Earth');
  expect(count()).toBe(before + 1);
});
