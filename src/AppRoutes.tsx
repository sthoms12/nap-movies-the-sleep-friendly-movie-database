import type { ComponentType } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Shell } from '@/components/layout/Shell';

export type AppPages = {
  Home: ComponentType;
  Criteria: ComponentType;
  Guide: ComponentType;
  Movie: ComponentType;
  NotFound: ComponentType;
};

const guidePaths = [
  'movies-to-fall-asleep-to',
  'quiet-movies-for-bedtime',
  'comfort-movies-for-sleep',
  'visually-dark-movies-to-fall-asleep-to',
  'low-stimulation-movies',
  'cozy-movies',
  'relaxing-movies',
];

export function AppRoutes({ pages }: { pages: AppPages }) {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<pages.Home />} />
        <Route path="criteria" element={<pages.Criteria />} />
        <Route path="criteria/" element={<pages.Criteria />} />
        {guidePaths.flatMap((path) => [
          <Route key={path} path={path} element={<pages.Guide />} />,
          <Route key={`${path}-slash`} path={`${path}/`} element={<pages.Guide />} />,
        ])}
        <Route path="movies/:slug" element={<pages.Movie />} />
        <Route path="movies/:slug/" element={<pages.Movie />} />
        <Route path="*" element={<pages.NotFound />} />
      </Route>
    </Routes>
  );
}
