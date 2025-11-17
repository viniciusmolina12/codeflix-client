import Header from './components/Header';
import { MovieRow } from './components/MovieRow';
import { Banner } from './components/Banner';
import { getFeaturedMovies, getMoviesByGenre } from './service/MovieService';


export default async function Home() {

  const featuredMovies = await getFeaturedMovies('101');
  const genres = ['Drama', 'Action', 'Comedy', 'Animation'];
  const movies = await Promise.all(genres.map(async (genre) => {
    const movies = await getMoviesByGenre(genre);
    return {sectionTitle: genre, movies: movies};
  }));

  return (
   <div className='relative h-screen lg:h-[140vh] '>
    <Header />
    <Banner movie={featuredMovies} />
     <main className='relative pb-24 pl-4 lg:pl-16  '>
       {movies.map((movie, index) => (
        <MovieRow key={index} sectionTitle={movie.sectionTitle} movies={movie.movies} />
       ))}
     </main>
   </div>
  );
}

