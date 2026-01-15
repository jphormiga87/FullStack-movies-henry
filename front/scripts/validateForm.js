const sendMovie = require("./sendMovie");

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
    sendMovie(movieData);
  }
};

module.exports = validateForm;
