import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import { MOVIE_LISTS, TOP_LISTS } from '../constants.ts';
import { ActorDetail } from './pages/ActorDetail/ActorDetail.tsx';
import { MovieDetail } from './pages/MovieDetail/MovieDetail.tsx';
import { Movies } from './pages/Movies/Movies.tsx';
import { MoviesListMain } from './pages/MoviesListMain/MoviesListMain.tsx';
import { MoviesListTop } from './pages/MoviesListTop/MoviesListTop.tsx';
import { Layout } from './ui/Layout.tsx';

function App() {
  let router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          path: '/',
          element: <Movies />,
        },
        ...TOP_LISTS.map(el => ({
          path: el.url,
          element: <MoviesListTop />,
        })),
        ...MOVIE_LISTS.map(el => ({
          path: el.url,
          element: <MoviesListMain />,
        })),
        {
          path: '/movie/:id',
          element: <MovieDetail />,
        },
        {
          path: '/actor/:id',
          element: <ActorDetail />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
