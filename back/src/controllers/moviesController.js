const moviesServices = require("../services/moviesServices");

module.exports = {
  getAllMovies: async (req, res) => {
    try {
      const moviesData = await moviesServices.getMovies();
      res.status(200).json(moviesData);
    } catch (err) {
      res
        .status(500)
        .json({ error: "Failed to fetch movies data", details: err.message });
    }
  },
  addMovie: async (req, res) => {
    try {
      const { title, year, director, duration, genre, rate, poster } = req.body;
      const newMovie = await moviesServices.addMovie({
        title,
        year,
        director,
        duration,
        genre,
        rate,
        poster,
      });
      res.status(201).send("Movie added successfully");
    } catch (err) {
      res
        .status(500)
        .json({ error: "Failed to add movie:", details: err.message });
    }
  },
};
