import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { AboutPage } from './features/about/about-page';
import { CookiesPage } from './features/legal/cookies-page';
import { PrivacyPage } from './features/legal/privacy-page';
import { TermsPage } from './features/legal/terms-page';
import { PreviewPage } from './features/preview/preview-page';
import { HomePage } from './features/home/home-page';
import { Layout } from './shared/layout';
import './styles/theme.css';
import './shared/skeleton/skeleton.css';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      // one page with two tabs, kept as a parent so moving between them doesn't start it over
      { element: <HomePage />, children: [{ path: '/', element: null }, { path: '/qr', element: null }] },
      { path: '/about', element: <AboutPage /> },
      { path: '/terms', element: <TermsPage /> },
      { path: '/privacy', element: <PrivacyPage /> },
      { path: '/cookies', element: <CookiesPage /> },
      { path: '*', element: <PreviewPage /> },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
