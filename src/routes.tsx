import type { RouteObject } from 'react-router';
import Layout from './components/Layout/Layout';
import BookmarksPage from './pages/BookmarksPage/BookmarksPage';
import CategoryPage from './pages/CategoryPage/CategoryPage';
import HomePage from './pages/HomePage/HomePage';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      // The keys make React start a fresh page: the two routes render the same component.
      { path: 'movies', element: <CategoryPage key="movies" category="Movie" /> },
      { path: 'tv-series', element: <CategoryPage key="tv-series" category="TV Series" /> },
      { path: 'bookmarks', element: <BookmarksPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
