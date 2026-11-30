import { useEffect } from 'react';
import { useLocation } from 'react-router';

/** Scrolls to #section on navigation, or to the top for a new page. */
export function useScrollToHash() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const id = hash.slice(1);
    // Wait a frame so the target section exists after a route change.
    const raf = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
    return () => cancelAnimationFrame(raf);
  }, [pathname, hash]);
}
