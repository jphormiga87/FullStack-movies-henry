const moviesData = require("../tempdata");

module.exports = {
  getMovies: async () => {
    try {
      return moviesData;
    } catch (err) {
      console.log("could not fetch movies data:", err);
    }
  },
};
