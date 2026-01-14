const Movie = require("../Models/Movie");

module.exports = {
  getMovies: async () => {
    try {
      const moviesData = await Movie.find({});
      return moviesData;
    } catch (err) {
      console.log("could not fetch movies data", err);
    }
  },
  addMovie: async (movieData) => {
    const newMovie = await Movie.create(movieData);
    return newMovie;
  },
};
