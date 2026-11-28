import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

interface RouterContextValue {
  pathname: string;
  search: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [locationState, setLocationState] = useState(() => ({
    pathname: typeof window !== 'undefined' ? window.location.pathname : '/',
    search: typeof window !== 'undefined' ? window.location.search : '',
  }));

  useEffect(() => {
    const onPopState = () => {
      setLocationState({
        pathname: window.location.pathname,
        search: window.location.search,
      });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (to: string) => {
    const currentUrl = new URL(window.location.href);
    const targetUrl = new URL(to, window.location.origin);

    // Preserve active language query param if present and target does not override it
    const activeLang = currentUrl.searchParams.get('lang');
    if (activeLang && !targetUrl.searchParams.has('lang')) {
      targetUrl.searchParams.set('lang', activeLang);
    }

    const nextFull = `${targetUrl.pathname}${targetUrl.search}${targetUrl.hash}`;
    window.history.pushState({}, '', nextFull);
    setLocationState({
      pathname: targetUrl.pathname,
      search: targetUrl.search,
    });

    if (!targetUrl.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <RouterContext.Provider value={{ ...locationState, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used within RouterProvider');
  }
  return ctx;
}
