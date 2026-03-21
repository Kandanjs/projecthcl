import { useState } from "react";
import "./App.css";

function App() {
  const [movieName, setMovieName] = useState("");
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const searchMovies = async () => {
    if (!movieName) return;

    const response = await fetch(
      `http://localhost:8080/movies?name=${movieName}`
    );

    const data = await response.json();
    setMovies(data);
  };

  const getMovieDetails = async (id) => {
    const response = await fetch(
      `http://www.omdbapi.com/?i=${id}&apikey=45187a62`
    );

    const data = await response.json();
    setSelectedMovie(data);
  };

  return (
    <div className="container">
      <h1 style={{ color: "white" }}> @ Movie Search</h1>
      <div className="search-box">
        <input
          type="text"
          placeholder="Search movie..."
          value={movieName}
          onChange={(e) => setMovieName(e.target.value)}
        />
        <button onClick={searchMovies}>Search</button>
      </div>
      {/* Movie List */}
      <div className="movie-grid">
        {movies.map((movie) => (
          <div
            className="card"
            key={movie.imdbID}
            onClick={() => getMovieDetails(movie.imdbID)}
          >
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/300"
              }
              alt={movie.Title}
            />
            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>
          </div>
        ))}
      </div>
{selectedMovie && (
  <div className="modal-overlay" onClick={() => setSelectedMovie(null)}>
    <div className="modal" onClick={(e) => e.stopPropagation()}>
      
      <button className="close-btn" onClick={() => setSelectedMovie(null)}>
        ✖
      </button>

      <h2>{selectedMovie.Title}</h2>

      <img src={selectedMovie.Poster} alt={selectedMovie.Title} />

      <p><b>Year:</b> {selectedMovie.Year}</p>
      <p><b>Genre:</b> {selectedMovie.Genre}</p>
      <p><b>Plot:</b> {selectedMovie.Plot}</p>
      <p><b>IMDB:</b> {selectedMovie.imdbRating}</p>

    </div>
  </div>
)}
    </div>
  );
}

export default App;