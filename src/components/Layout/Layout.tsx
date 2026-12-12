import { Outlet, ScrollRestoration } from 'react-router';
import BookmarksProvider from '../../bookmarks/BookmarksProvider';
import { useFocusOnNavigation } from '../../hooks/useFocusOnNavigation';
import Header from '../Header/Header';
import './Layout.css';

/** The frame around every page. The bookmarks live here, so they outlast a page change. */
export default function Layout() {
  useFocusOnNavigation();

  return (
    <BookmarksProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main className="layout__main" id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <ScrollRestoration />
    </BookmarksProvider>
  );
}
