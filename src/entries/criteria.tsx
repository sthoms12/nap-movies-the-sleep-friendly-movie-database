import { lazy } from 'react';
import { mount } from '@/bootstrap';
import { CriteriaPage } from '@/pages/CriteriaPage';

const HomePage = lazy(() => import('@/pages/HomePage').then((module) => ({ default: module.HomePage })));
const GuideRoute = lazy(() => import('@/pages/GuideRoute').then((module) => ({ default: module.GuideRoute })));
const MovieRoute = lazy(() => import('@/pages/MovieRoute').then((module) => ({ default: module.MovieRoute })));

mount({
  Home: HomePage,
  Criteria: CriteriaPage,
  Guide: GuideRoute,
  Movie: MovieRoute,
});
