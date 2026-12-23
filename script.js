const movies = [
  {
    id: 1,
    title: "Inception",
    genre: "Action",
    year: 2010,
    rating: 8.4,
    poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
  },

  {
    id: 2,
    title: "the Dark knight",
    genre: "Sci-Fi",
    year: 2010,
    rating: 8.4,
    poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
  },
  {
    id: 3,
    title: "Inception",
    genre: "Animation",
    year: 2010,
    rating: 8.4,
    poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
  },
  {
    id: 4,
    title: "Inception",
    genre: "Drama",
    year: 2010,
    rating: 8.4,
    poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
  },
  {
    id: 5,
    title: "Inception",
    genre: "Action",
    year: 2010,
    rating: 8.4,
    poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
  },
  {
    id: 6,
    title: "Inception",
    genre: "Drama",
    year: 2010,
    rating: 8.4,
    poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
  },
];

const movieContainer = document.getElementById("movieContainer");
const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");

function displayMovies(movieList) {
  movieContainer.innerHTML = "";
  if (movieList.length === 0) {
    movieContainer.innerHTML = `  <p class="no-movies">No Movies Found</p>`;
    return;
  }

  movieList.forEach(function (movie) {
    const moviCard = `
        <div class="movie-card">
            <img src="${movie.poster}">
        </div>

        <div class="movie-info">
        <h3>${movie.title}</h3>
        <p>Genre: ${movie.genre}</p>
        <p>Year: ${movie.year}</p>
        <p>Rating🌟: ${movie.rating}</p>


        </div>
        
        `;
console.log(movieContainer);
    movieContainer.innerHTML += moviCard;
  });
}

function filterMovies() {
  const searchValue = searchInput.value.toLowerCase();
  const selectdGenre = genreFilter.value;
  const filterMovies = movies.filter(function (movie) {
    const matchesSearch = movie.title.toLowerCase().includes(searchValue);
    const matchesGenre = selectdGenre === "All" || movie.genre === selectdGenre;
    return matchesSearch && matchesGenre;
  });
  displayMovies(filterMovies);
}
searchInput.addEventListener("input", filterMovies);

displayMovies(movies);
