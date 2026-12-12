import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';

/**
 * A client-side page change says nothing to a screen reader.
 * Focus on the new page's heading makes it read the page name, and Tab continues from there.
 */
export function useFocusOnNavigation() {
  const { pathname } = useLocation();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (previousPathname.current === pathname) return; // first load, or only the search changed
    previousPathname.current = pathname;
    // ScrollRestoration decides the scroll position
    document.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
  }, [pathname]);
}
