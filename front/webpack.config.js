module.exports = {
  entry: {
    home: "./scripts/index.js",
    addMovie: "./scripts/add-movie.js",
  },
  output: {
    path: __dirname + "/public",
    filename: "[name].bundle.js",
  },
};
