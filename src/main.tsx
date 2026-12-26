import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { AboutPage } from './features/about/about-page';
import { PreviewPage } from './features/preview/preview-page';
import { QrPage } from './features/qr/qr-page';
import { ShortenPage } from './features/shorten/shorten-page';
import { Layout } from './shared/layout';
import './styles/theme.css';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <ShortenPage /> },
      { path: '/qr', element: <QrPage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '*', element: <PreviewPage /> },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
