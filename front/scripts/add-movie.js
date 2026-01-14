const btn_submit = document.getElementById("btn-submit");
const btn_reset = document.getElementById("btn-reset");
const form = document.getElementById("form-add-movie");

//const axios = require("axios");
const getMovieData = () => {
  const movieData = {
    title: document.getElementById("title").value,
    year: document.getElementById("year").value,
    director: document.getElementById("director").value,
    duration: document.getElementById("duration").value,
    genre: [...document.querySelectorAll('input[name="genre"]:checked')].map(
      (i) => i.value
    ),
    rate: document.getElementById("rating").value,
    poster: document.getElementById("poster").value,
  };
  return movieData;
};

const addMovie = async (newMovie) => {
  try {
    await axios.post("http://localhost:3000/movies", newMovie);
    alert("Movie added successfully!");
    form.reset();
  } catch (error) {
    console.error("There was an error adding the movie:", error);
  }
};

const isValidUrl = (value) => {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
};

const validateForm = (movieData) => {
  const { title, year, director, duration, genre, rate, poster } = movieData;

  if (
    title === "" ||
    year.toString() === "" ||
    director === "" ||
    duration === "" ||
    rate.toString() === "" ||
    poster === ""
  ) {
    alert("All fields are required");
  } else if (isNaN(year) || year < 1800 || year > new Date().getFullYear()) {
    alert("Please enter a valid year");
  } else if (!/^\d+h \d+min$/.test(duration)) {
    alert("Please enter a valid duration in the format 'Xh Ymin'");
  } else if (isNaN(rate) || rate < 0 || rate > 10) {
    alert("Please enter a valid rating between 0 and 10");
  } else if (!/^\d+(.\d)?$/.test(rate.toString())) {
    alert("please use only one decimal place");
  } else if (genre.length === 0) {
    alert("Please select at least one genre");
  } else if (!isValidUrl(poster)) {
    alert("Please enter a valid URL for the poster");
  } else {
    //addMovie(movieData);
    console.log(movieData);
  }
};

btn_submit.addEventListener("click", (e) => {
  e.preventDefault();
  validateForm(getMovieData());
});
btn_reset.addEventListener("click", () => {
  form.reset();
});
