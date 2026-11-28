import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { AdminAuthProvider } from './auth/AdminAuthContext.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { StoreProvider } from './context/StoreContext.tsx';
import { I18nProvider } from './i18n/I18nContext.tsx';
import { RouterProvider } from './router.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <RouterProvider>
      <I18nProvider>
        <AdminAuthProvider>
          <StoreProvider>
            <App />
          </StoreProvider>
        </AdminAuthProvider>
      </I18nProvider>
    </RouterProvider>
  </ErrorBoundary>
);
