import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import { FEATURE_FLAGS } from '../config/featureFlags.js';
import { MainLayout } from '../components/layout/MainLayout.jsx';
import { Home } from '../pages/Home.jsx';
import { About } from '../pages/About.jsx';
import { Membership } from '../pages/Membership.jsx';
import { Insights } from '../pages/Insights.jsx';
import { Events } from '../pages/Events.jsx';
import { Contact } from '../pages/Contact.jsx';
import { FocusAreas } from '../pages/FocusAreas.jsx';

const router = createBrowserRouter(
  [
  {
    element: <MainLayout />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/about',
        element: <About />,
      },
      {
        path: '/membership',
        element: <Membership />,
      },
      {
        path: '/insights',
        element: <Insights />,
      },
      {
        path: '/events',
        element: <Events />,
      },
      {
        path: '/contact',
        element: <Contact />,
      },
      ...(FEATURE_FLAGS.showFocusAreasPage
        ? [
            {
              path: '/focus-areas',
              element: <FocusAreas />,
            },
            {
              path: '/ecosystem',
              element: <Navigate to="/focus-areas" replace />,
            },
          ]
        : [
            {
              path: '/ecosystem',
              element: <Navigate to="/about#ecosystem" replace />,
            },
          ]),
      {
        path: '*',
        element: <Navigate to="/" replace />,
      },
    ],
  },
],
{
  basename: import.meta.env.BASE_URL,
}
);

export function AppRouter() {
  return <RouterProvider router={router} />;
}

export default AppRouter;
