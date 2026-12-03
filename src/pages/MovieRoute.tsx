import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { readBundledMovies } from '@/lib/movie-data';
import { movieSlug } from '@/lib/movie-slug';
import { MoviePage } from '@/pages/MoviePage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function MovieRoute() {
  const { slug } = useParams<{ slug: string }>();
  const movies = useMemo(() => readBundledMovies(), []);
  const movie = useMemo(
    () => (slug ? movies.find((item) => movieSlug(item) === slug) : undefined),
    [movies, slug],
  );
  if (!movie) return <NotFoundPage />;
  return <MoviePage movie={movie} />;
}
