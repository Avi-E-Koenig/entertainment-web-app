import { Link, NavLink } from 'react-router';
import { BookmarksIcon, HomeIcon, LogoIcon, MoviesIcon, TvSeriesIcon } from '../icons/icons';
import './Header.css';

const pages = [
  { to: '/', name: 'Home', Icon: HomeIcon },
  { to: '/movies', name: 'Movies', Icon: MoviesIcon },
  { to: '/tv-series', name: 'TV series', Icon: TvSeriesIcon },
  { to: '/bookmarks', name: 'Bookmarked shows', Icon: BookmarksIcon },
];

/** A bar on phones and tablets, a fixed column on larger screens. */
export default function Header() {
  return (
    <header className="header">
      <Link className="header__logo" to="/" aria-label="Entertainment web app" viewTransition>
        <LogoIcon />
      </Link>
      <nav aria-label="Main">
        <ul className="header__pages">
          {pages.map(({ to, name, Icon }) => (
            <li key={to}>
              {/* NavLink adds aria-current="page", which the styles use too */}
              <NavLink
                className="header__link"
                to={to}
                aria-label={name}
                title={name}
                viewTransition
              >
                <Icon />
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <img
        className="header__avatar"
        src="/assets/image-avatar.png"
        alt=""
        width="80"
        height="80"
      />
    </header>
  );
}
