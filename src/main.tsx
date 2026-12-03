import { lazy } from 'react';
import { mount } from '@/bootstrap';
import { HomePage } from '@/pages/HomePage';

const CriteriaPage = lazy(() => import('@/pages/CriteriaPage').then((module) => ({ default: module.CriteriaPage })));
const GuideRoute = lazy(() => import('@/pages/GuideRoute').then((module) => ({ default: module.GuideRoute })));
const MovieRoute = lazy(() => import('@/pages/MovieRoute').then((module) => ({ default: module.MovieRoute })));

mount({
  Home: HomePage,
  Criteria: CriteriaPage,
  Guide: GuideRoute,
  Movie: MovieRoute,
});
