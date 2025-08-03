// Starter data
const movies = [
  { title: "Inception", genre: "Sci-Fi", rating: 8.8 },
  { title: "Frozen", genre: "Animation", rating: 7.5 },
  { title: "The Godfather", genre: "Crime", rating: 9.2 },
  { title: "Interstellar", genre: "Sci-Fi", rating: 8.6 }
];

// Start coding here...

// 3. Create a function `recommend(movie, minRating = 8)` that returns `true` if rating ≥ minRating.d
const recommend = (movie, minRating = 8) => movie.rating >= minRating;

// 1. Filter movies with rating ≥ 8.
const recommendedMovies = movies.filter(movie => recommend(movie));

// 2. Create a list of movie titles in this format: `"Inception (Sci-Fi) - 8.8 ⭐"`.
const formattedMovies = recommendedMovies.map(
  movie => `${movie.title} (${movie.genre}) - ${movie.rating} ⭐`
);

const movieList = document.getElementById("movieList");
formattedMovies.forEach(text => {
  const li = document.createElement("li");
  li.textContent = text;
  movieList.appendChild(li);
});
