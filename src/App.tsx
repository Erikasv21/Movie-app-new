import "./App.css";
import Header from "./components/Header";
import MovieCard from "./components/MovieCard";

const movies = [
  {
    title: "The Grand Budapest Hotel",
    rating: 88,
    genre: "Drama",
    director: "Osama",
    releaseYear: 2012,
  },
  {
    title: "The Omen",
    rating: 63,
    genre: "Horror",
    director: "Adolf",
    releaseYear: 2016,
  },
  {
    title: "Million Dollar Baby",
    rating: 86,
    genre: "Drama",
    director: "Adele",
    releaseYear: 2005,
  },
  {
    title: "The Bourne Identity",
    rating: 68,
    genre: "Action",
    director: "Martynas",
    releaseYear: 2019,
  },
  {
    title: "True Romance",
    rating: 59,
    genre: "Crime",
    director: "Rimas",
    releaseYear: 2011,
  },
];

function App() {
  return (
    <>
      <Header />
      <div>
        {movies.map((movie) => (
          <MovieCard key={movie.title} movie={movie} />
        ))}
      </div>
    </>
  );
}

export default App;
