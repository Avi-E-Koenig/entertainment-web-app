import { Link } from 'react-router';
import { usePageTitle } from '../../hooks/usePageTitle';
import './NotFoundPage.css';

export default function NotFoundPage() {
  usePageTitle('Page not found');

  return (
    <div className="not-found">
      <h1 className="heading" tabIndex={-1}>
        Page not found
      </h1>
      <p>
        Nothing lives at this address. <Link to="/">Go to the home page</Link>
      </p>
    </div>
  );
}
