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
};
