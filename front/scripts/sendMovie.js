const axios = require("axios");
const form = document.getElementById("form-add-movie");

const sendMovie = async (movieData) => {
  try {
    await axios.post("http://localhost:3000/movies", movieData);
    alert("Movie added successfully");
    form.reset();
  } catch (err) {
    console.error("Error adding movie", err);
    alert("There was an error adding the movie. Please try again.");
  }
};

module.exports = sendMovie;
